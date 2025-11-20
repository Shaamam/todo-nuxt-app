<template>
  <div class="space-y-4">
    <!-- Filter Tabs -->
    <div class="flex gap-2 mb-6">
      <button
        v-for="filterOption in filters"
        :key="filterOption"
        @click="currentFilter = filterOption"
        class="px-4 py-2 rounded-md font-medium transition-colors"
        :class="
          currentFilter === filterOption
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        "
      >
        {{ filterOption }}
      </button>
    </div>

    <!-- Todo Count -->
    <div class="text-sm text-gray-600 mb-4">
      <span class="font-semibold">{{ filteredTodos.length }}</span>
      {{ filteredTodos.length === 1 ? 'todo' : 'todos' }}
      <span v-if="currentFilter !== 'All'">
        ({{ currentFilter.toLowerCase() }})
      </span>
    </div>

    <!-- Empty State -->
    <div
      v-if="filteredTodos.length === 0"
      class="text-center py-12 bg-gray-50 rounded-lg"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-16 w-16 mx-auto text-gray-400 mb-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
      <p class="text-gray-600 text-lg font-medium">No todos found</p>
      <p class="text-gray-500 text-sm mt-2">
        {{ currentFilter === 'All' ? 'Add your first todo above!' : `No ${currentFilter.toLowerCase()} todos` }}
      </p>
    </div>

    <!-- Todo Items -->
    <TodoItem
      v-for="todo in filteredTodos"
      :key="todo.id"
      :todo="todo"
      @toggle="$emit('toggle', $event)"
      @delete="$emit('delete', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Todo {
  id: number
  title: string
  description: string | null
  completed: boolean
  createdAt: string
  updatedAt: string
}

// Props
const props = defineProps<{
  todos: Todo[]
}>()

// Emits
defineEmits<{
  toggle: [id: number]
  delete: [id: number]
}>()

// Local state
const filters = ['All', 'Active', 'Completed'] as const
const currentFilter = ref<typeof filters[number]>('All')

// Computed property (like useMemo in React)
const filteredTodos = computed(() => {
  switch (currentFilter.value) {
    case 'Active':
      return props.todos.filter(todo => !todo.completed)
    case 'Completed':
      return props.todos.filter(todo => todo.completed)
    default:
      return props.todos
  }
})
</script>
