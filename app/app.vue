<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Global Navigation -->
    <AppNav />
    
    <!-- 
      NuxtPage renders the matched page component
      Similar to <Outlet /> in React Router or {children} in Next.js layouts
      
      When you have a pages/ directory, Nuxt automatically:
      1. Creates routes based on file structure
      2. Renders the matched page component here
      
      app.vue is like _app.tsx in Next.js - it wraps all pages
    -->
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
/**
 * Root App Component
 * 
 * This is the entry point of your Nuxt application.
 * Similar to _app.tsx in Next.js.
 * 
 * With pages/ directory:
 * - app.vue becomes a layout wrapper
 * - <NuxtPage /> renders the current route's page component
 * - You can add global logic, meta tags, providers here
 * 
 * Without pages/ directory:
 * - app.vue acts as the single page component
 */

// Set global meta tags (applies to all pages unless overridden)
useHead({
  titleTemplate: '%s - Nuxt Todo App',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'description', content: 'A full-stack todo application built with Nuxt 3' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})
</script>



