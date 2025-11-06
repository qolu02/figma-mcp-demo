# Deploying to GitHub Pages

This project is configured to be deployed to GitHub Pages as a static site.

## Build Output

The `dist` folder contains your production-ready static files:
- `index.html` - Main HTML file
- `assets/` - CSS and JavaScript bundles

## Deployment Steps

### Option 1: Using Git (Recommended)

1. **Initialize and push your repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/Figma_MCP_Demo.git
   git push -u origin main
   ```

2. **Push the dist folder to gh-pages branch:**
   ```bash
   git subtree push --prefix dist origin gh-pages
   ```

3. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `root`
   - Save

4. **Visit your site:**
   - URL: `https://YOUR_USERNAME.github.io/Figma_MCP_Demo/`

### Option 2: Using GitHub Actions (Automated)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

Then enable GitHub Pages in Settings → Pages → Source: GitHub Actions

## Rebuilding

When you make changes:
```bash
npm run build
git add dist -f
git commit -m "Update build"
git subtree push --prefix dist origin gh-pages
```

## Local Preview

To preview the production build locally:
```bash
npm run preview
```

## Important Notes

- The `base` path in `vite.config.ts` is set to `/Figma_MCP_Demo/`
- If your repo name is different, update this value
- For a user/org site (username.github.io), set `base: '/'`
- Figma image assets are hosted remotely and expire after 7 days
