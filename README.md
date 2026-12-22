# [jonaskordt.com](https://jonaskordt.com)

This repository contains the code for my personal website.

It shows some of my projects and my CV.

The code for my projects (and this webiste) does not reflect any best practices. The projects are mainly demo-ready prototypes, but nowhere near production-ready. The website is built in React, but as the free hosting on GitHub pages is not that flexible, I had to break with some best practices to keep the effort low.

## Getting Started

This project uses [pnpm](https://pnpm.io) and [Vite](https://vite.dev). Install the dependencies with:

### `pnpm install`

The supported Node.js versions are listed under `engines` in the `package.json`. With [nvm](https://github.com/nvm-sh/nvm), `nvm install` selects the recommended one.

## Available Scripts

In the project directory, you can run:

### `pnpm start`

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.

### `pnpm test`

Launches the [Vitest](https://vitest.dev) test runner in the interactive watch mode.

### `pnpm lint`

Lints the code with ESLint. This also runs for all staged files before each commit.

### `pnpm build`

Checks the types and builds the app for production to the `build` folder.<br />
The build is minified and the filenames include the hashes.

## Deployment

Every push to `master` that passes all checks is published to GitHub Pages by the [CI workflow](.github/workflows/ci.yml). It can also be started manually in the Actions tab.
