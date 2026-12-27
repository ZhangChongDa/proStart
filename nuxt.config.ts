// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    serviceApiKey: '',
    supabaseSecretKey: '',
    public: {
      apiBase: '/api',
      supabaseUrl: '',
      supabasePublishableKey: ''
    }
  },
  modules: ['shadcn-nuxt'],
  // shadcn-nuxt discovers component exports during module setup.
  watch: [/^components\/ui\/[^/]+\/index\.ts$/],
  shadcn: {
    prefix: 'Ui',
    componentDir: '@/components/ui'
  },
  css: ['~/assets/css/main.css'],
  nitro: {
    serverAssets: [{ baseName: 'certs', dir: './prisma/certs' }]
  },
  vite: {
    plugins: [tailwindcss()]
  }
})
