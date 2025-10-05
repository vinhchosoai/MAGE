# Space Law Worldwide

## Overview

Access international and national space legislation, stay updated with latest news, and connect with the global space law community.

## Features

* Modular source layout: `assets`, `components`, `guidelines`, `styles`.
* Global styling via `src/styles/globals.css`.
* Type-safe React components (TS).
* Fast local dev and production builds with Vite.

## Usage

```bash
# Start dev server
npm run dev       # http://localhost:5173

# Build for production (outputs to dist/)
npm run build

# Preview the production build
npm run preview   # http://localhost:4173
```

## Technical Stack

* **Frontend:** React 18, TypeScript
* **Build Tool:** Vite
* **Styles:** CSS (global in `src/styles/globals.css`)
* **Tooling:** NPM scripts

## Installation

```bash
# Clone and install
git clone https://github.com/vinhchosoai/MAGE.git
cd MAGE
npm install
```


```ts
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true }
})
```
