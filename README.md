# Typescript web project template

Personal project template for a Typescript single-page browser project, using Vite & pnpm. Rolldown is configured to drop any statements labelled with the special label `DEBUG`, and two assertion functions are provided to aid in development.

```ts
// example usage:
function divide(a: number, b: number): number {
    DEBUG: ASSERT(b !== 0);
    //     ^^^^^^ dropped in production builds
    return a / b;
}
```

## Project structure

```
├─ node_modules/     < Dependencies
├─ src/
│  ├─ scripts/       < Typescript code
│  └─ style.css      < Stylesheet
├─ tests/            < Vitest tests
├─ dist/             < Vite output
├─ index.html        < Main HTML file
├─ .gitignore
├─ tsconfig.json     < Typescript config
├─ vite.config.ts    < Vite config
├─ .oxlintrc.json    < Oxlint config
├─ dprint.json       < dprint config
├─ package.json      < Project info
├─ pnpm-lock.yaml    < Lockfile
└─ README.md
```

## Dependencies

From `package.json`:

- Oxlint: 1.82.0
- dprint: 0.57.4
- Typescript: 7.0.2
- Vite: 8.3.0
- Vitest: 5.0.0

## package.json scripts

- `dev`: Start a vite dev server on localhost (port 5173). [More info](https://vite.dev/guide/cli#dev-server)
- `test`: Run the test suite with Vitest
- `build`: Build the app using Vite. [More info](https://vite.dev/guide/cli#build)
- `preview`: Use `vite preview` to preview the production build. [More info](https://vite.dev/guide/cli#vite-preview).
- `lint`: Run Oxlint and dprint, but don't apply any fixes
- `lint:fix`: Run Oxlint and dprint, and apply any fixes
- `lint:ci`: For CI jobs, run Oxlint and dprint with no tolerance for warnings
