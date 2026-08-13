# SvelteKit Vite root reproduction

Reproduction for a SvelteKit 3 issue where generated client-manifest imports
are resolved against `process.cwd()` instead of Vite's configured `root`.

## Run

```sh
pnpm install
pnpm dev
```

Open the URL printed by Vite to trigger lazy manifest generation.

Then inspect:

```sh
sed -n '1p' apps/web/.svelte-kit/generated/client/nodes/0.js
```

## Actual

```js
export { default as component } from "../../../../../../launcher/src/routes/+layout.svelte";
```

## Expected

```js
export { default as component } from "../../../../src/routes/+layout.svelte";
```

The Vite application root is `apps/web`, while the launcher runs from
`launcher`.
