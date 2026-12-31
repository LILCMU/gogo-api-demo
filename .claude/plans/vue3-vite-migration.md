# Vue 3 and Vite migration

Status: approved 2026-12-31. The boxes track each step.

## Goal

Clear the last 9 Dependabot alerts (`html-minifier-terser` ×8, `vue` ×1). Neither has a
patched release on Vue CLI 5 and Vue 2, so both have to be replaced.

## What changes

| Now | After | Why |
|---|---|---|
| Vue CLI 5, webpack, Babel | Vite 8, `@vitejs/plugin-vue` | removes `html-minifier-terser` and every npm override |
| `vue` 2.7 | `vue` 3.5 | the only fix for alert 130 |
| `vue-router` 3 | `vue-router` 4.6 | Vue 3 |
| `vuex` 3 | `vuex` 4.1 | Vue 3, same API |
| `highcharts-vue` 1 | `highcharts-vue` 2 | Vue 3; Highcharts stays on 11.4 |
| `vue-codemirror` 4 | CodeMirror 5 directly | the Vue 3 version needs CodeMirror 6, which would mean rewriting `logoMode.js` |
| `vue-resource` | `fetch` | one call site |
| `vue2-datepicker` | native `datetime-local` input | one call site |
| `vue-simple-progress` | native `<progress>` | one call site |
| `core-js` | removed | WebHID already limits the app to recent Chromium |

Components keep the Options API. `src/gogo/` does not change.

## Tradeoff

GoGoCode is still on Vue 2.7. `src/gogo/` copies across as before. View code needs small
edits: Vue 2 rejects a `:key` on `<template v-for>`, and Vue 3 requires it there.

## Proven by a throwaway port (2026-12-31)

- `npm audit` reports 0, no alert range matches the lockfile, and 1002 packages become 176.
- Lint, build and all 49 tests pass.
- Old and new builds were driven in Chromium with a simulated board. Page text, sent
  frames, the datalog sync and a real compile-and-download matched on every page.
- Vite's dev server renders every page and hot reloads.

It also found two regressions that a passing build does not show:

1. **The Reference nav item loses its highlight.** Router 4 matches active links by route
   record, and `/reference` is only a redirect. Link to `/reference/protocol` and keep the
   item active for all three documents.
2. **Two elements get `id="app"`.** Vue 3 mounts inside the container instead of replacing
   it. Remove the id from the root of `App.vue`.

## Order

PR 1 branches from `develop`. PR 2 needs PR 1.

### PR 1: replace the Vue 2-only wrappers, still on Vue 2

- [x] Files: `package.json`, lockfile, `src/main.js`, `src/components/CodeEditor.vue`,
      `src/views/Datalog.vue`, `src/views/Logo.vue`, docs that name the packages
- [x] Replace `vue-codemirror`, `vue-resource`, `vue2-datepicker` and `vue-simple-progress`
- [x] Style the date input and progress bar with the existing tokens
- [x] A failed compile request, including an HTTP error, still shows "Cloud compiler unavailable."
- [x] Unit: lint, tests, build
- [x] Live: edit and compile a program, a syntax error, a full datalog sync, and a date
      offset picked twice without compounding
- [x] Size: total gzipped JavaScript is no larger than on `develop`
- [x] Owner reviews the new date input before merge

### PR 2: move to Vue 3 and Vite

- [x] Files: `package.json`, lockfile, `vite.config.mjs`, `index.html` (moved from
      `public/`), `.eslintrc.js`, `src/main.js`, `src/router/index.js`, `src/store/index.js`,
      `App.vue`, `AppHeader.vue`, `ByteMap.vue`, `CodeEditor.vue`, `Control.vue`,
      `Reference.vue`, the comment in `deploy.yml`
- [x] Delete `vue.config.js`, `babel.config.js`, `.browserslistrc` and every override
- [x] Keep `npm run serve` and `npm run build`, output in `dist/`, base path `/gogo-api-demo/`
- [x] Fix the two regressions above
- [x] Router 4 names: `el`, `top` and `left` in `scrollBehavior`, or guide links stop
      scrolling without an error; `/:pathMatch(.*)*` for the catch-all
- [x] Set Vite's `base` for builds only, so the dev server stays at `/`
- [x] Update `README.md`, `CLAUDE.md` and the architecture knowledge file
- [x] Unit: lint, tests, build on Node 24
- [x] Live: compare every page with `develop` using the simulated board, including a deep
      link through `404.html`, a `#section` link and an unknown URL
- [x] Alerts: `npm audit` reports 0 and none of the 88 alert ranges match the lockfile
- [x] Size: total gzipped JavaScript is at most 315 KB. Before PR 1 it was 285 KB, after
      PR 1 260 KB, and the throwaway port was 307 KB.

### Before the release to `master`

- [x] On a physical board: connect, live sensors, one motor, one servo, one relay, a datalog
      read, and a Logo download. A simulated board does not cover WebHID itself.
- [ ] Retake `docs/screenshots/datalog.png` with real records. It shows the old date picker.
- [ ] After the deploy: open a deep link on the live site. Alerts close at this point.

## Not included

- Pinia, the Composition API, TypeScript and CodeMirror 6. None is needed to clear an alert.
- ESLint 8 to 10. ESLint 8 is out of support but has no open alert.
