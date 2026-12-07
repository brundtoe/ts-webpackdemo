# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project overview

A multi-page Webpack 5 demo app in TypeScript 6.0 (target/lib ES2025 + DOM). It uses Lit 3.3 web components and
Bootstrap 5.3, with no other frontend framework. XML is loaded from a BaseX database through its REST API, then
queried and transformed in the browser.

## Commands

| Command                  | Purpose                                                    |
|--------------------------|------------------------------------------------------------|
| `npm run serve`          | webpack-dev-server on http://localhost:3000 (hot reload)   |
| `npm run watch`          | Build in watch mode to `dist/`                             |
| `npm run build`          | Clean build to `dist/` (served by nginx in Docker)         |
| `npm start`              | Serve `dist/` with http-server on port 3000                |
| `npm run cypress.open`   | Cypress against the dev server (baseUrl localhost:3000)    |
| `npm run cypress.run`    | Headless Cypress run                                       |
| `npm run cypress:docker` | Cypress against the nginx container (baseUrl localhost:80) |
| `docker compose up -d`   | nginx frontend + BaseX (network `humle_net`)               |

There is no unit-test framework. Verify changes with the dev server page and/or the matching Cypress spec in
`cypress/e2e/webpackdemo/page_<name>.spec.js`.

## Structure

- `src/page-<name>/`: one page per folder, containing `main.ts` (entry), `tmpl.ejs` (HtmlWebpackPlugin template),
  `page.css`, and optional helper modules in `moduler/`.
- `src/modules/`: shared helpers (e.g. `renderElement`).
- `src/partials/`, `src/scss/`: shared templates and plain CSS. The folder is still named `scss`, but Sass is no
  longer used.
- `src/assets/data`, `src/assets/images`: copied to `dist/assets/` by CopyWebpackPlugin.
- **Adding a page** takes two edits in `webpack.config.js`: add an `entry` and add the name to the `files` array
  (which generates the HtmlWebPackPlugin instances).

## Backend: BaseX

- BaseX runs in Docker. Its compose file is included from `../vue3-demo/docker-compose-basex.yml`, so it lives in a
  sibling repo.
- The browser never talks to BaseX directly and never sees credentials. Frontend code calls **relative** URLs
  (`/rest/<db>?query=...` or `?run=<script>`), and a reverse proxy adds the Basic auth header:
  - **Docker:** nginx (`nginx/templates/default.conf.template`) forwards `/rest/` to `xmldata:8080`. The token is
    built at container start by `nginx/16-basex-auth.envsh` from `BASEX_USERNAME`/`BASEX_PASSWORD`.
  - **Dev server:** `devServer.proxy` in `webpack.config.js` forwards `/rest` to `localhost:8080` with the same
    header.
- Never add `Authorization` headers, credentials, or absolute `http://localhost:8080` URLs to frontend code.
- Credentials live in the git-ignored `.env` (template: `.env.example`). Docker Compose reads it, and
  `webpack.config.js` loads it with `process.loadEnvFile()`.
- The `xmldemo` page fetches `/rest/xmldata?query=/authors` and runs the stored transform `?run=xmldemoTransform`.
- URL-encode queries sent to the REST API (`encodeURIComponent`).

## XML rules

- Always state where code runs:
  - **Browser:** native `DOMParser`, `XMLSerializer`, `XSLTProcessor`, `document.evaluate`. This means **XPath 1.0
    and XSLT 1.0 only**.
  - **BaseX:** XQuery 3.1 / XPath 3.1 and BaseX modules are available.
- Do not add npm XML libraries (xmldom, xpath, saxon-js, ...) unless asked.
- After `DOMParser.parseFromString`, check for `<parsererror>`.
- Use `XPathResult.ORDERED_NODE_SNAPSHOT_TYPE` (not iterators) when the results are cloned or modified afterwards
  (see `performQuery.ts`).
- Use `Node.ELEMENT_NODE` / `Node.ATTRIBUTE_NODE` / `Node.TEXT_NODE` instead of magic numbers, and real DOM types
  (`Node`, `Attr`, `Element`, `XPathResult`) instead of inline structural types or `any`.

## TypeScript / Lit conventions

- Use explicit types. Avoid `any` and `@ts-ignore` in new code, and narrow `unknown` errors with
  `error instanceof Error`.
- Lit components use `@customElement(...)`, `static properties = {...}`, and `declare` fields. This pattern is
  required by TS 6 + `useDefineForClassFields` (see CHANGELOG, 8 Nov 2026). Do not combine `@property` with
  initialized class fields, because that breaks reactivity.
- Use ES modules only, and no `DOMContentLoaded` listeners in module scripts.
- Use `fetch` with async/await and check `response.ok`. `XMLHttpRequest` is only used in `page-xmlhttp`, which
  demonstrates it on purpose.
- Return typed result objects such as `{ success, error }` rather than throwing across module boundaries. This
  matches the existing style.

## Working conventions

- Code comments and `CHANGELOG.md` entries are written in **Danish**. Keep that language in existing files.
- Add a dated entry to `CHANGELOG.md` (newest first, Danish date format, e.g. `## 7. december 2026`) for notable
  changes such as dependency updates or behaviour changes.
- Make minimal, focused changes and use existing dependencies. Ask before adding packages.
- Call out explicitly any change to `webpack.config.js`, `docker-compose.yml`, `tsconfig.json`, or `package.json`.
- Commit messages are written in Danish.
