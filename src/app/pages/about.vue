<template>
  <UContainer class="py-12">
    <div class="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-highlighted">About</h1>
        <p class="mt-1 text-muted">
          File-based routing powered by
          <code class="px-1 py-0.5 rounded bg-muted text-sm font-mono">unplugin-vue-router</code>,
          similar to Nuxt pages.
        </p>
      </div>

      <UCard>
        <ul class="space-y-2 text-sm font-mono text-muted">
          <li><code class="text-highlighted">src/app/pages/index.vue</code> → <code>/</code></li>
          <li><code class="text-highlighted">src/app/pages/about.vue</code> → <code>/about</code></li>
          <li><code class="text-highlighted">src/app/layouts/default.vue</code> → shared layout</li>
          <li><code class="text-highlighted">src/server/index.ts</code> → Hono API on Cloudflare Workers</li>
        </ul>
      </UCard>
    </div>
  </UContainer>
</template>
