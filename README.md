# Architecture in the AI Age

React 19 + Tailwind CSS v4 + shadcn/ui (Vite). Searchable (Ctrl+K), with glossary. UI parts are shadcn/ui source in `src/components/ui`.

```bash
npm install
npm run dev      # local
npm run build    # outputs dist/
```

## Push to GitHub
```bash
git init && git add . && git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:<you>/ai-architecture-site.git
git push -u origin main
```
Enable Settings > Pages > Source: GitHub Actions to auto-deploy.

## Adding shadcn components
`npx shadcn@latest add <component>` (config in `components.json`). Content lives in `src/data.js`.
