# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## NELA web – aktualizácia dizajnu 2027

- Zdrojové kódy sú vo vetve main; produkčná statická verzia je vo vetve gh-pages.
- npm ci, npm run dev: vývoj. npm run build obnoví verejný obsah z existujúcej databázy a vytvorí dist vrátane SEO stránok príbehov, sitemap.xml a robots.txt.
- npm run deploy: zostavenie a nasadenie do gh-pages (vyžaduje oprávnenie na zápis).
- Administrácia a databáza sú zachované. Nové príbehy sa zobrazia okamžite po publikovaní; pre aktualizáciu samostatných indexovateľných HTML adries a sitemapy je potrebné zopakovať build/deploy. Pri odstraňovaní príbehov treba zároveň obnoviť produkčnú verziu, aby zmizla ich statická stránka.
- Doména nebudlahostajny.sk zostáva v public/CNAME.
