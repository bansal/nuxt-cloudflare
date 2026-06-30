# Vue SPA + Hono Worker (Cloudflare Sandbox)

Full-stack app using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/): Vue SPA with Nuxt-like file routing and a Hono Worker backend with Sandbox SDK bindings.

## Setup

```bash
pnpm install
```

Docker must be running for local Sandbox development.

## Development

```bash
pnpm dev
```

## Build & deploy

```bash
pnpm build
pnpm preview
pnpm deploy
```

## Project structure

```
src/
  app/
    pages/          # file-based routes (like Nuxt pages/)
      index.vue     # /
      about.vue     # /about
    layouts/
      default.vue   # shared layout
    App.vue
    main.ts
  server/
    index.ts        # Hono API + Sandbox export
```

Routes are auto-generated from `src/app/pages/` via [unplugin-vue-router](https://github.com/posva/unplugin-vue-router).
