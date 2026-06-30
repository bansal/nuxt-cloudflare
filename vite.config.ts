import { fileURLToPath, URL } from 'node:url'
import { cloudflare } from '@cloudflare/vite-plugin'
import ui from '@nuxt/ui/vite'
import vue from '@vitejs/plugin-vue'
import VueRouter from 'unplugin-vue-router/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    VueRouter({
      routesFolder: 'src/app/pages',
      layoutsDirs: 'src/app/layouts',
      dts: 'src/app/typed-router.d.ts',
    }),
    vue(),
    ui({
      ui: {
        colors: {
          primary: 'orange',
          neutral: 'slate',
        },
      },
    }),
    cloudflare(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src/app', import.meta.url)),
    },
  },
})
