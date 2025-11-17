# create-react-webview

**TL;DR:** An interactive CLI to scaffold VS Code extensions with React webviews. Get hot reload in development and a secure production build instantly.

![Hot Reload Showcase](https://dev-to-uploads.s3.amazonaws.com/uploads/articles/d4t5zm13g1n45uzq1cq3.gif)

## Features

✨ **Interactive CLI** - Colorful prompts guide you through setup  
🚀 **Modern Stack** - TypeScript, React 18+, and Vite out of the box  
🔥 **Hot Reload** - HMR with React Fast Refresh in development  
🔒 **Production Ready** - Secure CSP-compliant bundle  
📦 **Pre-configured** - ESLint, TypeScript, and best practices included

## Quick Start

### Using npm (recommended)

```bash
npm create react-webview
```

### With a project name

```bash
npm create react-webview my-extension
```

### Alternative package managers

```bash
# pnpm
pnpm create react-webview

# yarn
yarn create react-webview

# npx
npx create-react-webview
```
### Ready for Development

- **Extension code** in TypeScript ready to customize
- **React webview** with Vite configured for hot reload
- **Pre-built scripts** for dev, build, and test
- **Content Security Policy (CSP)** safe in production

## How It Works

### Development Mode
- **Hot Module Replacement (HMR)** via Vite for instant feedback
- Vite dev server runs on `localhost:5174`
- React Fast Refresh enabled for seamless updates
- Wide-open CORS for local development

### Production Mode
- **Secure bundle** with strict Content Security Policy
- No `unsafe-eval` - production-ready security
- Asset URLs rewritten with `webview.asWebviewUri()`
- Minified and optimized build

## Start Developing

After scaffolding:

```bash
cd my-extension
code .
```

### In one terminal - Start the dev server

```bash
cd webview
npm run dev
```

### In VS Code - Press F5

This launches the Extension Development Host. Run the `Hello World` command from the Command Palette to see your React app in the Webview with Hot Reload enabled!

## Understanding the Template

For a detailed deep-dive into how this template works, including architecture, security considerations, and implementation details, read:

📖 **[How to use React with a VSCode Webview](https://dev.to/failtowinpro/how-to-use-react-with-a-vscode-webview-4o58)**

## Build for Production

```bash
cd webview
npm run build
```

Then publish to the VS Code Marketplace following the [official guide](https://code.visualstudio.com/api/working-with-extensions/publishing-extension).

## Next Steps

1. ✏️ Customize the UI in `webview/src/App.tsx`
2. 🔧 Add extension logic in `src/extension.ts`
3. 💬 Implement webview/extension communication
4. 🚀 Publish to the VS Code Marketplace

## Learn More

- [VS Code Extension API](https://code.visualstudio.com/api)
- [Webview API](https://code.visualstudio.com/api/extension-guides/webview)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

⭐️ If you found this helpful, consider starring the repo!

## License

MIT
