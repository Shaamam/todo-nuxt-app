<template>
  <form @submit.prevent="handleSubmit" class="mb-8 bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-4">Add New Todo</h2>
    
    <div class="mb-4">
      <label for="title" class="block text-gray-700 text-sm font-bold mb-2">
        Title *
      </label>
      <input
        id="title"
        v-model="form.title"
        type="text"
        placeholder="Enter todo title"
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
    </div>

    <div class="mb-4">
      <label for="description" class="block text-gray-700 text-sm font-bold mb-2">
        Description
      </label>
      <textarea
        id="description"
        v-model="form.description"
        placeholder="Enter todo description (optional)"
        rows="3"
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      ></textarea>
    </div>

    <button
      type="submit"
      :disabled="isSubmitting || !form.title.trim()"
      class="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
    >
      {{ isSubmitting ? 'Adding...' : 'Add Todo' }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Define emits (similar to props callback in React)
const emit = defineEmits<{
  submit: [todo: { title: string; description: string }]
}>()

// Reactive state (like useState in React)
const form = ref({
  title: '',
  description: ''
})

const isSubmitting = ref(false)

// Event handler
const handleSubmit = async () => {
  if (!form.value.title.trim()) return

  isSubmitting.value = true
  
  try {
    // Emit event to parent component
    emit('submit', {
      title: form.value.title,
      description: form.value.description
    })

    // Reset form
    form.value = {
      title: '',
      description: ''
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>
