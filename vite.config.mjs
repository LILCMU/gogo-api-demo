import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/gogo-api-demo/' : '/',
  //? WebHID starts at Chromium 89; Vite's default target needs a newer browser
  build: { target: 'chrome89' },
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      //? highcharts-vue loads Vue through require(), which would bundle the template compiler
      { find: /^vue$/, replacement: 'vue/dist/vue.runtime.esm-bundler.js' },
    ],
  },
}))
