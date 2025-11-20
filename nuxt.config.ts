// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
    devtools: {enabled: true},
    serverDir: 'app/server',
    nitro: {
        routeRules: {
            '/api/**': { cors: true, headers: { 'content-type': 'application/json' } }
        }
    }
})
