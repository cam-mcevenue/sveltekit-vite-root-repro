# SvelteKit Vite root reproduction

This reproduces incorrect generated route imports when a SvelteKit Vite
server is started programmatically from a working directory outside the
SvelteKit application.

## Repository layout

- `apps/web` is the SvelteKit application and the configured Vite `root`.
- `launcher` contains a Node script that calls Vite's `createServer()`.
- The root `dev` script changes the current working directory to `launcher`
  before starting Vite.

As a result, the process has deliberately different directories:

```text
process.cwd() = <repository>/launcher
Vite root     = <repository>/apps/web
```

SvelteKit should resolve application paths using the Vite root, regardless of
the launcher's current working directory.

## Run

```sh
pnpm install
pnpm dev
```
Open the URL printed by Vite. SvelteKit generates the client manifest lazily
on the first request.

Then inspect:

```sh
sed -n '1p' apps/web/.svelte-kit/generated/client/nodes/0.js
```

## Actual
The generated import resolves against `process.cwd()`:
```js
export { default as component } from "../../../../../../launcher/src/routes/+layout.svelte";
```

## Expected
The generated import should resolve against the configured Vite root:
```js
export { default as component } from "../../../../src/routes/+layout.svelte";
```
