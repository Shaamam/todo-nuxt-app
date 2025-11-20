<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-8 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Back Button -->
      <NuxtLink 
        to="/"
        class="inline-flex items-center text-gray-600 hover:text-gray-800 mb-6 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Back to Todos
      </NuxtLink>

      <!-- Content Card -->
      <div class="bg-white rounded-lg shadow-xl p-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-6">
          About This Project
        </h1>

        <div class="prose prose-lg max-w-none">
          <p class="text-gray-600 leading-relaxed mb-6">
            This is a full-stack todo application built as a comprehensive learning resource 
            for developers transitioning from <strong>React/Next.js</strong> to <strong>Vue/Nuxt</strong>.
          </p>

          <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">🚀 Technology Stack</h2>
          <ul class="space-y-2 text-gray-600">
            <li><strong>Frontend:</strong> Nuxt 3 + Vue 3 + TypeScript</li>
            <li><strong>Styling:</strong> Tailwind CSS</li>
            <li><strong>Backend:</strong> Nitro Server (built into Nuxt)</li>
            <li><strong>Database:</strong> SQLite with Prisma ORM</li>
            <li><strong>State:</strong> Pinia (official Vue state management)</li>
          </ul>

          <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">✨ Features</h2>
          <ul class="space-y-2 text-gray-600">
            <li>✅ Full CRUD operations</li>
            <li>✅ Server-side rendering (SSR)</li>
            <li>✅ Type-safe API with Prisma</li>
            <li>✅ Auto-imported components and composables</li>
            <li>✅ File-based routing (like Next.js)</li>
            <li>✅ Responsive design</li>
          </ul>

          <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">📚 Learning Resources</h2>
          <p class="text-gray-600 mb-4">
            Check out the <code class="bg-gray-100 px-2 py-1 rounded text-sm">docs/</code> folder for comprehensive guides:
          </p>
          <ul class="space-y-2 text-gray-600">
            <li><strong>01-nuxt-for-react-developers.md</strong> - Side-by-side comparisons</li>
            <li><strong>02-how-nuxt-works.md</strong> - Architecture deep dive</li>
            <li><strong>03-implementation-guide.md</strong> - Implementation details</li>
          </ul>

          <h2 class="text-2xl font-bold text-gray-800 mt-8 mb-4">🔗 File-Based Routing</h2>
          <p class="text-gray-600 mb-4">
            This page demonstrates Nuxt's file-based routing system:
          </p>
          <div class="bg-gray-50 rounded-lg p-4 font-mono text-sm">
            <div class="text-gray-700">pages/</div>
            <div class="text-gray-700 ml-4">├── index.vue <span class="text-gray-400">→ /</span></div>
            <div class="text-blue-600 ml-4">└── about.vue <span class="text-gray-400">→ /about (you are here!)</span></div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="mt-8 flex gap-4">
          <NuxtLink
            to="/"
            class="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
          >
            Go to Todos
          </NuxtLink>
          <a
            href="https://github.com/Shaamam/todo-nuxt-app"
            target="_blank"
            class="px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-lg transition-colors inline-flex items-center"
          >
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View on GitHub
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * About Page
 * 
 * Route: /about
 * File: pages/about.vue
 * 
 * This demonstrates:
 * - File-based routing
 * - Navigation with <NuxtLink>
 * - Page-specific meta tags
 * - Different layout/styling from home page
 */

// Set page-specific meta tags
useHead({
  title: 'About',
  meta: [
    { name: 'description', content: 'Learn about this Nuxt 3 todo application and its features' }
  ]
})
</script>
