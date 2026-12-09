# First-Commit

- This is The Clique's portfolio website, built with React, TypeScript, and Vite.
- Keep page composition in `src/pages/` and feature-specific code in `src/features/<feature>/`.
- Put reusable layout components in `src/components/layout/` and shared UI in `src/components/`.
- Routes are declared in `src/App.tsx`; `src/main.tsx` provides `BrowserRouter` from `react-router-dom`.
- Keep feature components, hooks, services, and types with their feature when practical.
- Use PascalCase for React components and exported types; use camelCase for React hooks.
- Keep API requests in the relevant feature's `api/` or `services/` module, not in presentation components.
- Local JSON endpoints are served from `public/api/` and are requested from `/api/...`.
- Check HTTP responses and validate API data before using it in the UI.
- Pass an `AbortSignal` to requests when the caller manages the request lifecycle.
- Import source images and icons from `src/assets/` so Vite includes them in production builds.
- The global stylesheet entry is `src/styles/style.css`; shared theme variables are in `src/styles/theme.css`.
- Reuse existing theme variables and styles instead of copying color values into feature stylesheets.
- Keep changes focused on the requested feature and follow the existing code patterns.
- Do not commit `node_modules/`, `dist/`, `.env*`, or local deployment credentials.
- Use `npm run dev` to start the local development server.
- Available checks are `npm run check`, `npm run lint`, and `npm run build`.
- `npm run ci` is not currently defined in `package.json`; do not assume it is available.
