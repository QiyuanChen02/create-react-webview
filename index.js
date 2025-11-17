#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import fs from 'fs-extra';
import { globby } from 'globby';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import prompts from 'prompts';
import ora from 'ora';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TEMPLATE_DIR = join(__dirname, 'react-webview-template');

async function copyTemplate(templateDir, targetDir) {
  const spinner = ora('Copying template files...').start();
  
  try {
    const files = await globby('**/*', {
      cwd: templateDir,
      dot: true,
      gitignore: true,
      ignoreFiles: ['.gitignore', '**/.gitignore']
    });
    
    for (const file of files) {
      const srcPath = join(templateDir, file);
      const destPath = join(targetDir, file);
      await fs.copy(srcPath, destPath);
    }
    
    spinner.succeed('Template files copied successfully!');
  } catch (error) {
    spinner.fail('Failed to copy template files');
    throw error;
  }
}

async function installDependencies(dir, name) {
  if (!existsSync(dir)) return;
  
  const spinner = ora(`Installing dependencies for ${name}...`).start();
  try {
    execSync('npm install', { cwd: dir, stdio: 'ignore' });
    spinner.succeed(`Dependencies installed for ${name}`);
  } catch (error) {
    spinner.warn(`Failed to install ${name} dependencies. Run "npm install" manually.`);
  }
}

async function main() {
  console.log();
  console.log(chalk.bold.cyan('  ╔═══════════════════════════════════╗'));
  console.log(chalk.bold.cyan('  ║                                   ║'));
  console.log(chalk.bold.cyan('  ║  ') + chalk.bold.white('Create React Webview Extension') + chalk.bold.cyan('   ║'));
  console.log(chalk.bold.cyan('  ║                                   ║'));
  console.log(chalk.bold.cyan('  ╚═══════════════════════════════════╝'));
  console.log();

  // Get project name from command line or prompt
  const cliProjectName = process.argv[2];
  
  const response = await prompts([
    {
      type: cliProjectName ? null : 'text',
      name: 'projectName',
      message: 'What is your project named?',
      initial: 'my-react-webview-extension',
      validate: (value) => {
        if (!value) return 'Project name is required';
        if (!/^[a-z0-9-]+$/.test(value)) return 'Project name must contain only lowercase letters, numbers, and hyphens';
        return true;
      }
    },
    {
      type: 'confirm',
      name: 'installDeps',
      message: 'Would you like to install dependencies?',
      initial: true
    }
  ], {
    onCancel: () => {
      console.log(chalk.red('\n✖ Operation cancelled'));
      process.exit(0);
    }
  });

  const projectName = cliProjectName || response.projectName;
  const shouldInstallDeps = response.installDeps;
  const targetDir = resolve(process.cwd(), projectName);
  
  if (existsSync(targetDir)) {
    console.log(chalk.red(`\n✖ Error: Directory "${projectName}" already exists.`));
    process.exit(1);
  }
  
  console.log();
  console.log(chalk.bold(`Scaffolding project in ${chalk.cyan(targetDir)}...`));
  console.log();
  
  try {
    await copyTemplate(TEMPLATE_DIR, targetDir);
  } catch (error) {
    console.log(chalk.red('\n✖ Error copying template:'), error);
    process.exit(1);
  }
  
  if (shouldInstallDeps) {
    console.log();
    await installDependencies(targetDir, 'the main extension');
    await installDependencies(join(targetDir, 'webview'), 'the webview');
  }
  
  console.log();
  console.log(chalk.green.bold('Success!') + chalk.bold(` Created ${projectName} at ${targetDir}`));
  console.log();
  console.log(chalk.bold('Next steps:'));
  console.log(chalk.cyan('  cd ') + chalk.bold(projectName));
  
  if (!shouldInstallDeps) {
    console.log(chalk.cyan('  npm install'));
    console.log(chalk.cyan('  cd webview && npm install && cd ..'));
  }
  
  console.log(chalk.cyan('  code .'));
  console.log(chalk.bold('  Press F5 to open a new VS Code window with your extension loaded'));
  console.log();
  console.log(chalk.bold('Happy coding! 🚀'));
  console.log();
}

main().catch(err => {
  console.log(chalk.red('\n✖ Error:'), err);
  process.exit(1);
});
