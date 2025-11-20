<template>
  <div class="py-8 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Loading State -->
      <div v-if="todoStore.loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <p class="mt-4 text-gray-600">Loading todos...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="todoStore.error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        <strong class="font-bold">Error: </strong>
        <span>{{ todoStore.error }}</span>
      </div>

      <!-- Main Content -->
      <div v-else>
        <!-- Add Todo Form -->
        <TodoForm @submit="handleAddTodo" />

        <!-- Todo List -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Your Todos</h2>
          <TodoList
            :todos="todoStore.todos"
            @toggle="handleToggleTodo"
            @delete="handleDeleteTodo"
          />
        </div>
      </div>

      <!-- Footer -->
      <footer class="text-center mt-8 text-gray-600 text-sm">
        <p>
          Made with ❤️ using 
          <a href="https://nuxt.com" target="_blank" class="text-blue-500 hover:underline">Nuxt 3</a>
        </p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTodoStore } from '~/stores/todoStore'

/**
 * Home Page - Todo Application
 * 
 * This is the root page (/) of the application.
 * When you create a pages/ directory in Nuxt, it automatically
 * enables file-based routing.
 * 
 * pages/index.vue → /
 * pages/about.vue → /about
 * pages/todos/[id].vue → /todos/:id
 */

// Set page metadata (similar to Next.js Head)
useHead({
  title: 'Todo App',
  meta: [
    { name: 'description', content: 'A full-stack todo application built with Nuxt 3, Vue 3, and Prisma' }
  ]
})

// Access the store (auto-imported in Nuxt)
const todoStore = useTodoStore()

// Fetch todos when component mounts (like useEffect with [] deps in React)
onMounted(async () => {
  await todoStore.fetchTodos()
})

// Event handlers
const handleAddTodo = async (todoData: { title: string; description: string }) => {
  try {
    await todoStore.addTodo(todoData)
  } catch (error) {
    console.error('Failed to add todo:', error)
  }
}

const handleToggleTodo = async (id: number) => {
  try {
    await todoStore.toggleTodo(id)
  } catch (error) {
    console.error('Failed to toggle todo:', error)
  }
}

const handleDeleteTodo = async (id: number) => {
  try {
    await todoStore.deleteTodo(id)
  } catch (error) {
    console.error('Failed to delete todo:', error)
  }
}
</script>

