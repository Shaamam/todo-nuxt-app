# Nuxt 3 for React/Next.js Developers

## Table of Contents
1. [Overview](#overview)
2. [Key Differences](#key-differences)
3. [Framework Architecture](#framework-architecture)
4. [Component Model](#component-model)
5. [Routing](#routing)
6. [State Management](#state-management)
7. [API Routes](#api-routes)
8. [Data Fetching](#data-fetching)

---

## Overview

This guide is designed for developers familiar with React and Next.js who want to understand Nuxt 3 (Vue framework).

### Quick Comparison

| Feature | React/Next.js | Vue/Nuxt |
|---------|--------------|----------|
| **Syntax** | JSX | Template-based (HTML-like) |
| **State** | `useState()` | `ref()`, `reactive()` |
| **Effects** | `useEffect()` | `watch()`, `watchEffect()` |
| **Memo** | `useMemo()` | `computed()` |
| **Routing** | `pages/` folder | `pages/` folder |
| **State Mgmt** | Redux/Zustand | Pinia |
| **API Routes** | `pages/api/` | `server/api/` |
| **Styling** | CSS Modules/Styled | Scoped CSS/Tailwind |

---

## Key Differences

### 1. **Template vs JSX**

**React (JSX):**
```jsx
function TodoItem({ todo, onToggle }) {
  return (
    <div className="todo-item">
      <h3>{todo.title}</h3>
      {todo.description && <p>{todo.description}</p>}
      <button onClick={() => onToggle(todo.id)}>Toggle</button>
    </div>
  )
}
```

**Vue (Template):**
```vue
<template>
  <div class="todo-item">
    <h3>{{ todo.title }}</h3>
    <p v-if="todo.description">{{ todo.description }}</p>
    <button @click="emit('toggle', todo.id)">Toggle</button>
  </div>
</template>

<script setup>
const props = defineProps(['todo'])
const emit = defineEmits(['toggle'])
</script>
```

**Key Points:**
- Vue uses `{{ }}` for interpolation instead of `{}`
- `v-if` directive instead of `&&` operator
- `@click` instead of `onClick`
- `class` instead of `className`

### 2. **Component Definition**

**React:**
```jsx
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  )
}
```

**Vue (Composition API):**
```vue
<template>
  <button @click="count++">
    Count: {{ count }}
  </button>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>
```

**Key Points:**
- No need for setter functions in Vue
- Direct mutation of `.value` property
- `<script setup>` is syntactic sugar (similar to React function components)

### 3. **Reactivity Model**

**React:**
```jsx
const [user, setUser] = useState({ name: 'John', age: 30 })

// Must create new object
setUser({ ...user, age: 31 })
```

**Vue:**
```vue
<script setup>
import { ref, reactive } from 'vue'

// Option 1: ref (for primitives and objects)
const user = ref({ name: 'John', age: 30 })
user.value.age = 31 // Direct mutation works!

// Option 2: reactive (for objects only)
const user2 = reactive({ name: 'John', age: 30 })
user2.age = 31 // No .value needed
</script>
```

**Key Points:**
- Vue has mutable reactivity (no need for immutability)
- `ref()` for everything, `reactive()` for objects
- Must use `.value` with `ref()` in script (not in template)

---

## Framework Architecture

### Next.js Structure
```
my-next-app/
├── pages/
│   ├── index.tsx          # Home page
│   ├── about.tsx          # /about route
│   └── api/
│       └── todos.ts       # API endpoint
├── components/
├── styles/
└── public/
```

### Nuxt 3 Structure
```
my-nuxt-app/
├── app/
│   ├── app.vue           # Root component (like _app.tsx)
│   ├── pages/
│   │   ├── index.vue     # Home page
│   │   └── about.vue     # /about route
│   ├── components/       # Auto-imported!
│   ├── composables/      # Custom hooks (auto-imported!)
│   ├── server/
│   │   └── api/
│   │       └── todos.ts  # API endpoint
│   └── stores/           # Pinia stores
├── public/
└── nuxt.config.ts
```

**Key Differences:**
- Everything is in `app/` folder in Nuxt 4
- Components are **auto-imported** (no import statements needed!)
- Composables (custom hooks) are auto-imported
- Server code is in `server/` directory

---

## Component Model

### Props

**React:**
```jsx
interface TodoProps {
  todo: Todo
  onDelete: (id: number) => void
}

export default function TodoItem({ todo, onDelete }: TodoProps) {
  return <button onClick={() => onDelete(todo.id)}>Delete</button>
}
```

**Vue:**
```vue
<template>
  <button @click="emit('delete', todo.id)">Delete</button>
</template>

<script setup lang="ts">
interface Todo {
  id: number
  title: string
}

const props = defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  delete: [id: number]
}>()
</script>
```

**Key Points:**
- Vue uses `defineProps()` (compiler macro)
- Events are emitted, not passed as props
- Type-safe with TypeScript generics

### Conditional Rendering

**React:**
```jsx
{isLoading && <Spinner />}
{error && <Error message={error} />}
{todos.length === 0 ? <Empty /> : <TodoList todos={todos} />}
```

**Vue:**
```vue
<Spinner v-if="isLoading" />
<Error v-else-if="error" :message="error" />
<TodoList v-else-if="todos.length > 0" :todos="todos" />
<Empty v-else />
```

**Key Points:**
- `v-if`, `v-else-if`, `v-else` directives
- More declarative than JavaScript expressions
- `:prop` is shorthand for `v-bind:prop`

### List Rendering

**React:**
```jsx
{todos.map(todo => (
  <TodoItem key={todo.id} todo={todo} />
))}
```

**Vue:**
```vue
<TodoItem
  v-for="todo in todos"
  :key="todo.id"
  :todo="todo"
/>
```

**Key Points:**
- `v-for` directive
- `:key` is required (like React)
- No need for `.map()`

---

## Routing

### File-Based Routing

Both Next.js and Nuxt use file-based routing, but with slight differences:

**Next.js:**
```
pages/
├── index.tsx              # /
├── about.tsx              # /about
├── todos/
│   ├── index.tsx          # /todos
│   └── [id].tsx           # /todos/:id
└── blog/
    └── [...slug].tsx      # /blog/* (catch-all)
```

**Nuxt:**
```
pages/
├── index.vue              # /
├── about.vue              # /about
├── todos/
│   ├── index.vue          # /todos
│   └── [id].vue           # /todos/:id
└── blog/
    └── [...slug].vue      # /blog/* (catch-all)
```

### Navigation

**React (Next.js):**
```jsx
import Link from 'next/link'
import { useRouter } from 'next/router'

function Nav() {
  const router = useRouter()
  
  return (
    <>
      <Link href="/about">About</Link>
      <button onClick={() => router.push('/todos')}>
        Go to Todos
      </button>
    </>
  )
}
```

**Vue (Nuxt):**
```vue
<template>
  <NuxtLink to="/about">About</NuxtLink>
  <button @click="navigateTo('/todos')">Go to Todos</button>
</template>

<script setup>
// navigateTo is auto-imported in Nuxt!
</script>
```

**Key Points:**
- `<NuxtLink>` instead of `<Link>`
- `navigateTo()` is auto-imported (no need to import `useRouter`)
- Similar programmatic navigation

---

## State Management

### Local State

**React:**
```jsx
const [count, setCount] = useState(0)
const [user, setUser] = useState(null)

useEffect(() => {
  fetchUser().then(setUser)
}, [])
```

**Vue:**
```vue
<script setup>
import { ref, onMounted } from 'vue'

const count = ref(0)
const user = ref(null)

onMounted(async () => {
  user.value = await fetchUser()
})
</script>
```

### Global State (Store)

**React (Zustand):**
```ts
import create from 'zustand'

export const useTodoStore = create((set) => ({
  todos: [],
  addTodo: (todo) => set((state) => ({ 
    todos: [...state.todos, todo] 
  })),
  fetchTodos: async () => {
    const todos = await fetch('/api/todos').then(r => r.json())
    set({ todos })
  }
}))

// Usage
const { todos, addTodo } = useTodoStore()
```

**Vue (Pinia):**
```ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref([])
  
  const addTodo = (todo) => {
    todos.value.push(todo) // Direct mutation!
  }
  
  const fetchTodos = async () => {
    const data = await $fetch('/api/todos')
    todos.value = data
  }
  
  return { todos, addTodo, fetchTodos }
})

// Usage (auto-imported in Nuxt!)
const todoStore = useTodoStore()
```

**Key Points:**
- Pinia stores are auto-imported in Nuxt
- Similar hook-based API
- Pinia supports direct mutation (no immutability needed)
- DevTools integration out of the box

---

## API Routes

### Creating API Endpoints

**Next.js:**
```ts
// pages/api/todos.ts
import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'GET') {
    const todos = await prisma.todo.findMany()
    res.status(200).json(todos)
  }
  else if (req.method === 'POST') {
    const todo = await prisma.todo.create({
      data: req.body
    })
    res.status(201).json(todo)
  }
}
```

**Nuxt:**
```ts
// server/api/todos/index.get.ts
export default defineEventHandler(async () => {
  return await prisma.todo.findMany()
})

// server/api/todos/index.post.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return await prisma.todo.create({ data: body })
})
```

**Key Points:**
- Nuxt separates HTTP methods into different files
- File naming: `[name].[method].ts`
- `defineEventHandler` instead of explicit request/response
- Auto-serializes JSON (no need for `res.json()`)
- Dynamic routes: `[id].get.ts` instead of `[id].ts`

### API File Structure

**Next.js:**
```
pages/api/
└── todos/
    ├── index.ts           # GET, POST /api/todos
    └── [id].ts            # GET, PUT, DELETE /api/todos/:id
```

**Nuxt:**
```
server/api/
└── todos/
    ├── index.get.ts       # GET /api/todos
    ├── index.post.ts      # POST /api/todos
    ├── [id].get.ts        # GET /api/todos/:id
    ├── [id].put.ts        # PUT /api/todos/:id
    └── [id].delete.ts     # DELETE /api/todos/:id
```

---

## Data Fetching

### Client-Side Fetching

**React (Next.js):**
```jsx
import { useEffect, useState } from 'react'

function Todos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetch('/api/todos')
      .then(r => r.json())
      .then(data => {
        setTodos(data)
        setLoading(false)
      })
  }, [])
  
  if (loading) return <div>Loading...</div>
  return <TodoList todos={todos} />
}
```

**Vue (Nuxt):**
```vue
<template>
  <div v-if="pending">Loading...</div>
  <TodoList v-else :todos="data" />
</template>

<script setup>
// useFetch is auto-imported and handles everything!
const { data, pending } = await useFetch('/api/todos')
</script>
```

**Or with manual fetch:**
```vue
<script setup>
import { ref, onMounted } from 'vue'

const todos = ref([])
const loading = ref(true)

onMounted(async () => {
  // $fetch is auto-imported (like fetch but better)
  todos.value = await $fetch('/api/todos')
  loading.value = false
})
</script>
```

### Server-Side Fetching

**Next.js (getServerSideProps):**
```tsx
export async function getServerSideProps() {
  const todos = await prisma.todo.findMany()
  return { props: { todos } }
}

export default function Todos({ todos }) {
  return <TodoList todos={todos} />
}
```

**Nuxt:**
```vue
<template>
  <TodoList :todos="data" />
</template>

<script setup>
// Automatically runs on server during SSR!
const { data } = await useFetch('/api/todos')
</script>
```

**Key Points:**
- `useFetch` is SSR-friendly by default
- No separate `getServerSideProps` needed
- Auto-handles loading states
- Includes error handling

---

## Summary

### What's Better in Nuxt?
1. **Auto-imports** - No import statements for components/composables
2. **File-based APIs** - One file per HTTP method
3. **Built-in data fetching** - `useFetch`, `useAsyncData`, `$fetch`
4. **Simplified routing** - No need for `getStaticPaths`
5. **Better TypeScript** - Auto-generated types

### What's Different?
1. **Template syntax** - HTML-like instead of JSX
2. **Mutable reactivity** - Direct mutations instead of immutability
3. **Directives** - `v-if`, `v-for`, `v-model` instead of JavaScript
4. **Events** - Emit events instead of callback props
5. **Server directory** - Separate `server/` folder

### Learning Curve
- If you know React: ~1 week to be productive
- Template syntax is easier than JSX for beginners
- Composition API is very similar to React Hooks
- Nuxt's conventions reduce boilerplate significantly

---

**Next:** Check out the other documentation files for specific implementations!
