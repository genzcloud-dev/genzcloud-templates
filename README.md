# GENZCLOUD Templates

Start from a small, complete project and ship your own site to [GENZCLOUD](https://genzcloud.site/).

These standalone examples use only public client-side code. They don't contain platform internals, credentials, backend services or real customer data.

## Pick a template

| Template | Stack | Run locally | Deployment |
| --- | --- | --- | --- |
| [Static starter](templates/static-starter/) | HTML, CSS, vanilla JS | Open index.html or use a local static server | Static website |
| [React / Vite starter](templates/react-vite-starter/) | React, Vite | npm ci && npm run dev | React / Vite source or prebuilt static |
| [Portfolio starter](templates/portfolio-starter/) | HTML, CSS, vanilla JS | Open index.html or use a local static server | Static website |

All three include original responsive styling, accessible markup, a theme switch, and sample content intended to be customized. Each folder can be copied into its own repository without depending on this monorepo.

## Deploy to GENZCLOUD

GENZCLOUD is currently in Developer Beta. Deployments require an approved account and are limited to static sites and eligible React/Vite source. General backend runtimes and payments are not enabled.

### Static ZIP

1. Enter the desired static template folder.
2. Edit the sample text and links.
3. ZIP the **contents** of that folder, making sure index.html is in the archive.
4. Sign in to [GENZCLOUD](https://genzcloud.site/), click Deploy, upload the archive, and choose Static site.
5. Review the project settings and deployment logs; open the assigned live URL when ready.

### React / Vite ZIP

Requires Node.js 22.12+ (Node.js 24 recommended).

```sh
cd templates/react-vite-starter
npm ci
npm run dev
npm run build
```

For the React/Vite source workflow, ZIP package.json, package-lock.json, index.html, src/ and vite.config.js. Do not include node_modules, .git or generated caches.

Alternatively, ZIP the **contents of dist/** and deploy as a Static site. This is the simplest choice if you have already built locally.

### GitHub deployment

Create your own repository containing the **contents of one template folder** at its root. In GENZCLOUD, choose Deploy → Import from GitHub, connect your account, select the repository and branch, and review the detected framework. Do not import this entire multi-template repository as one website.

### CLI deployment

The terminal client is distributed from [genzcloud-dev/genzcloud-cli](https://github.com/genzcloud-dev/genzcloud-cli). Install it using its GitHub source archive:

```sh
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
genzcloud health
genzcloud --help
```

Browser device login requires a supporting CLI release and server enablement. Sign in normally, including required verification. Use a project ID from your own account and provide a prepared ZIP to the deploy command:

```sh
genzcloud projects list
genzcloud deploy --project PROJECT_UUID --zip my-site.zip --wait
```

Replace PROJECT_UUID and archive name with your own values. Do not expose tokens, commit secrets, or include dependency directories in ZIPs. The project wizard and live API enforce the current account limits.

## Test this repository

```sh
npm test
cd templates/react-vite-starter
npm ci
npm run build
```

Root tests validate the independent static templates, their local files, and sample functionality. Vite has its own production build.

[GENZCLOUD](https://genzcloud.site/) · [GitHub](https://github.com/genzcloud-dev) · [System status](https://genzcloud.site/status)
