#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import fs from 'fs-extra';
import { globby } from 'globby';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TEMPLATE_DIR = join(__dirname, 'react-webview-template');

async function copyTemplate(templateDir, targetDir) {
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
}

function installDependencies(dir, name) {
  if (!existsSync(dir)) return;
  
  console.log(`\nInstalling dependencies for ${name}...`);
  try {
    execSync('npm install', { cwd: dir, stdio: 'inherit' });
  } catch (error) {
    console.error(`Warning: Failed to install ${name} dependencies. Run "npm install" manually.`);
  }
}

async function main() {
  const projectName = process.argv[2] || 'my-react-webview-extension';
  const targetDir = resolve(process.cwd(), projectName);
  
  if (existsSync(targetDir)) {
    console.error(`Error: Directory "${projectName}" already exists.`);
    process.exit(1);
  }
  
  console.log(`Creating a new React webview extension in ${targetDir}...`);
  
  try {
    await copyTemplate(TEMPLATE_DIR, targetDir);
    console.log('Template files copied successfully!');
  } catch (error) {
    console.error('Error copying template:', error);
    process.exit(1);
  }
  
  installDependencies(targetDir, 'the main extension');
  installDependencies(join(targetDir, 'webview'), 'the webview');
  
  console.log(`\n✨ Success! Created ${projectName} at ${targetDir}`);
  console.log('\nNext steps:');
  console.log(`  cd ${projectName}`);
  console.log('  Press F5 to open a new VS Code window with your extension loaded');
  console.log('\nHappy coding! 🚀');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
