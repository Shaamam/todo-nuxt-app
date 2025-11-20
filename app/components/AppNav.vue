<template>
  <nav class="bg-white shadow-md mb-8">
    <div class="max-w-4xl mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <!-- Logo/Brand -->
        <NuxtLink 
          to="/"
          class="flex items-center space-x-2 text-xl font-bold text-gray-800 hover:text-blue-500 transition-colors"
        >
          <span>📝</span>
          <span>Todo App</span>
        </NuxtLink>

        <!-- Navigation Links -->
        <div class="flex space-x-4">
          <NuxtLink
            to="/"
            class="px-4 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            active-class="bg-blue-500 text-white hover:bg-blue-600"
          >
            Todos
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="px-4 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            active-class="bg-blue-500 text-white hover:bg-blue-600"
          >
            About
          </NuxtLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
/**
 * Navigation Component
 * 
 * This component demonstrates:
 * - <NuxtLink> for client-side navigation (like Next.js <Link>)
 * - active-class for styling active routes
 * - Auto-imported (no need to import in other components!)
 * 
 * Compare to React:
 * - NuxtLink = Next.js Link or React Router's Link
 * - active-class = activeClassName in React Router
 * - Prefetches routes on hover for instant navigation
 */
</script>
