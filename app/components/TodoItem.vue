<template>
  <div
    class="bg-white rounded-lg shadow-md p-4 mb-3 hover:shadow-lg transition-shadow"
    :class="{ 'opacity-60': todo.completed }"
  >
    <div class="flex items-start justify-between gap-4">
      <div class="flex items-start gap-3 flex-1">
        <!-- Checkbox -->
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="handleToggle"
          class="mt-1 w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />

        <!-- Todo Content -->
        <div class="flex-1">
          <h3
            class="text-lg font-semibold text-gray-800"
            :class="{ 'line-through text-gray-500': todo.completed }"
          >
            {{ todo.title }}
          </h3>
          <p
            v-if="todo.description"
            class="text-gray-600 text-sm mt-1"
            :class="{ 'line-through': todo.completed }"
          >
            {{ todo.description }}
          </p>
          <p class="text-xs text-gray-400 mt-2">
            Created: {{ formatDate(todo.createdAt) }}
          </p>
        </div>
      </div>

      <!-- Delete Button -->
      <button
        @click="handleDelete"
        :disabled="isDeleting"
        class="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-md transition-colors disabled:opacity-50"
        title="Delete todo"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Define props (similar to props in React)
interface Todo {
  id: number
  title: string
  description: string | null
  completed: boolean
  createdAt: string
  updatedAt: string
}

const props = defineProps<{
  todo: Todo
}>()

// Define emits
const emit = defineEmits<{
  toggle: [id: number]
  delete: [id: number]
}>()

const isDeleting = ref(false)

// Event handlers
const handleToggle = () => {
  emit('toggle', props.todo.id)
}

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this todo?')) {
    isDeleting.value = true
    try {
      emit('delete', props.todo.id)
    } finally {
      isDeleting.value = false
    }
  }
}

// Helper function
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
