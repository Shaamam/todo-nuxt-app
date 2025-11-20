import { defineStore } from 'pinia'
import { ref } from 'vue'

// Define the Todo interface
interface Todo {
  id: number
  title: string
  description: string | null
  completed: boolean
  createdAt: string
  updatedAt: string
}

/**
 * Todo Store using Pinia
 * 
 * This is similar to Zustand or Redux in React.
 * Pinia is the official state management library for Vue/Nuxt.
 * 
 * Key differences from React state management:
 * - No need for Context API
 * - Auto-imported across the app (Nuxt magic!)
 * - Supports both Options API and Composition API
 */
export const useTodoStore = defineStore('todos', () => {
  // State (like useState in React)
  const todos = ref<Todo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * Fetch all todos from the API
   * Similar to useEffect + fetch in React
   */
  const fetchTodos = async () => {
    loading.value = true
    error.value = null
    
    try {
      const data = await $fetch<Todo[]>('/api/todos')
      todos.value = data
    } catch (err) {
      error.value = 'Failed to fetch todos'
      console.error('Error fetching todos:', err)
    } finally {
      loading.value = false
    }
  }

  /**
   * Add a new todo
   * @param todoData - The todo data to create
   */
  const addTodo = async (todoData: { title: string; description: string }) => {
    try {
      const newTodo = await $fetch<Todo>('/api/todos', {
        method: 'POST',
        body: todoData
      })
      
      // Add to the beginning of the array (newest first)
      todos.value.unshift(newTodo)
      
      return newTodo
    } catch (err) {
      error.value = 'Failed to add todo'
      console.error('Error adding todo:', err)
      throw err
    }
  }

  /**
   * Toggle todo completion status
   * @param id - The todo ID to toggle
   */
  const toggleTodo = async (id: number) => {
    const todo = todos.value.find(t => t.id === id)
    if (!todo) return

    try {
      const updatedTodo = await $fetch<Todo>(`/api/todos/${id}`, {
        method: 'PUT',
        body: { completed: !todo.completed }
      })
      
      // Update the todo in the array
      const index = todos.value.findIndex(t => t.id === id)
      if (index !== -1) {
        todos.value[index] = updatedTodo
      }
    } catch (err) {
      error.value = 'Failed to update todo'
      console.error('Error updating todo:', err)
      throw err
    }
  }

  /**
   * Delete a todo
   * @param id - The todo ID to delete
   */
  const deleteTodo = async (id: number) => {
    try {
      await $fetch(`/api/todos/${id}`, {
        method: 'DELETE'
      })
      
      // Remove from the array
      todos.value = todos.value.filter(t => t.id !== id)
    } catch (err) {
      error.value = 'Failed to delete todo'
      console.error('Error deleting todo:', err)
      throw err
    }
  }

  /**
   * Update a todo
   * @param id - The todo ID to update
   * @param updates - The fields to update
   */
  const updateTodo = async (id: number, updates: Partial<Todo>) => {
    try {
      const updatedTodo = await $fetch<Todo>(`/api/todos/${id}`, {
        method: 'PUT',
        body: updates
      })
      
      // Update the todo in the array
      const index = todos.value.findIndex(t => t.id === id)
      if (index !== -1) {
        todos.value[index] = updatedTodo
      }
      
      return updatedTodo
    } catch (err) {
      error.value = 'Failed to update todo'
      console.error('Error updating todo:', err)
      throw err
    }
  }

  // Return state and actions (similar to returning from a custom hook in React)
  return {
    // State
    todos,
    loading,
    error,
    
    // Actions
    fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo
  }
})
