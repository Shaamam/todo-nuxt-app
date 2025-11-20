# Project Implementation Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Database Layer (Prisma)](#database-layer-prisma)
4. [API Layer](#api-layer)
5. [State Management (Pinia)](#state-management-pinia)
6. [UI Components](#ui-components)
7. [Why These Choices?](#why-these-choices)

---

## Project Overview

This is a full-stack Todo application built with:
- **Frontend:** Nuxt 3 + Vue 3 + Tailwind CSS
- **Backend:** Nitro (Nuxt's server)
- **Database:** SQLite + Prisma ORM
- **State:** Pinia (official Vue state management)

### Architecture Diagram

```
┌─────────────────────────────────────────────┐
│              Browser (Client)                │
│  ┌──────────────────────────────────────┐  │
│  │      Vue Components (UI)             │  │
│  │  ┌────────────┐  ┌─────────────┐    │  │
│  │  │ TodoForm   │  │  TodoList   │    │  │
│  │  └────────────┘  └─────────────┘    │  │
│  └──────────────┬───────────────────────┘  │
│                 │                            │
│  ┌──────────────▼───────────────────────┐  │
│  │      Pinia Store (State)             │  │
│  │    - todos: []                       │  │
│  │    - fetchTodos()                    │  │
│  │    - addTodo()                       │  │
│  └──────────────┬───────────────────────┘  │
└─────────────────┼───────────────────────────┘
                  │ HTTP Requests ($fetch)
                  │
┌─────────────────▼───────────────────────────┐
│           Nitro Server (Backend)            │
│  ┌───────────────────────────────────────┐ │
│  │       API Routes                      │ │
│  │  /api/todos (GET, POST)               │ │
│  │  /api/todos/:id (PUT, DELETE)         │ │
│  └──────────────┬────────────────────────┘ │
│                 │                            │
│  ┌──────────────▼────────────────────────┐ │
│  │       Prisma ORM                      │ │
│  │    - Todo model                       │ │
│  │    - CRUD operations                  │ │
│  └──────────────┬────────────────────────┘ │
└─────────────────┼───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│          SQLite Database                    │
│         (dev.db file)                       │
└─────────────────────────────────────────────┘
```

---

## Technology Stack

### Why These Technologies?

#### 1. **Nuxt 3**
**What:** Meta-framework for Vue.js (like Next.js for React)

**Why:**
- ✅ Server-side rendering out of the box
- ✅ File-based routing (no React Router setup)
- ✅ Built-in API routes (no separate Express server)
- ✅ Auto-imports (less boilerplate)
- ✅ Excellent TypeScript support
- ✅ Production-ready optimizations

**Compare to React:**
```jsx
// React: Manual setup needed
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
```

```vue
<!-- Nuxt: Everything configured automatically -->
<!-- pages/index.vue just works! -->
```

#### 2. **Vue 3 Composition API**
**What:** Modern way to write Vue components (similar to React Hooks)

**Why:**
- ✅ Logic reusability (like custom hooks)
- ✅ Better TypeScript inference
- ✅ More intuitive than Options API
- ✅ Familiar to React developers

**Example:**
```vue
<script setup>
// Like React hooks!
const count = ref(0)           // useState(0)
const double = computed(() =>  // useMemo
  count.value * 2
)
watch(count, (newVal) => {     // useEffect
  console.log('Count changed:', newVal)
})
</script>
```

#### 3. **Prisma ORM**
**What:** Next-generation TypeScript ORM

**Why:**
- ✅ Type-safe database queries
- ✅ Schema-first approach
- ✅ Auto-generated TypeScript types
- ✅ Great developer experience
- ✅ Works with SQLite, PostgreSQL, MySQL, etc.

**Compare to raw SQL:**
```typescript
// Without Prisma
const todos = await db.query('SELECT * FROM todos WHERE completed = ?', [false])
// Type: any[] (no type safety!)

// With Prisma
const todos = await prisma.todo.findMany({
  where: { completed: false }
})
// Type: Todo[] (fully typed!)
```

#### 4. **SQLite**
**What:** Lightweight file-based database

**Why for this project:**
- ✅ Zero configuration
- ✅ No server needed (just a file)
- ✅ Perfect for learning/prototyping
- ✅ Easy to switch to PostgreSQL later
- ✅ Single `dev.db` file

**Production note:** In production, use PostgreSQL/MySQL. Prisma makes switching easy:
```prisma
// Just change this line:
datasource db {
  provider = "postgresql"  // was "sqlite"
  url      = env("DATABASE_URL")
}
```

#### 5. **Pinia**
**What:** Official state management for Vue (like Redux/Zustand)

**Why:**
- ✅ Simpler than Vuex (old Vue state library)
- ✅ TypeScript-first
- ✅ DevTools integration
- ✅ Auto-imported in Nuxt
- ✅ Composition API style

---

## Database Layer (Prisma)

### Schema Definition

**File:** `prisma/schema.prisma`

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Todo {
  id          Int      @id @default(autoincrement())
  title       String
  description String?
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

**Breaking it down:**

1. **datasource:** Database connection
   - `provider`: Which database (sqlite, postgresql, mysql)
   - `url`: Connection string from `.env`

2. **generator:** Code generation
   - Generates TypeScript client code
   - Creates types for our models

3. **model Todo:** Database table definition
   - `id`: Primary key, auto-increments
   - `title`: Required string
   - `description`: Optional string (`?`)
   - `completed`: Boolean with default `false`
   - `createdAt`: Auto-set on creation
   - `updatedAt`: Auto-updated on changes

### Prisma Client

**File:** `app/server/utils/prisma.ts`

```typescript
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default prisma
```

**Why separate file?**
- ✅ Single Prisma instance (singleton pattern)
- ✅ Reusable across all API routes
- ✅ Auto-imported in server code (Nuxt magic!)

**Usage in API routes:**
```typescript
// server/api/todos/index.get.ts
import prisma from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  return await prisma.todo.findMany()
})
```

### Prisma Commands

```bash
# Generate TypeScript client
npx prisma generate

# Create/update database
npx prisma db push

# Open GUI to view/edit data
npx prisma studio

# Create migration (for production)
npx prisma migrate dev --name init
```

---

## API Layer

### File-Based API Routes

Nuxt creates API endpoints from files in `server/api/`:

```
server/api/
└── todos/
    ├── index.get.ts       → GET /api/todos
    ├── index.post.ts      → POST /api/todos
    ├── [id].get.ts        → GET /api/todos/:id
    ├── [id].put.ts        → PUT /api/todos/:id
    └── [id].delete.ts     → DELETE /api/todos/:id
```

### Implementation

#### GET /api/todos (Fetch all)

**File:** `server/api/todos/index.get.ts`

```typescript
import prisma from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  return await prisma.todo.findMany({
    orderBy: { createdAt: 'desc' }
  })
})
```

**What happens:**
1. Client requests `/api/todos`
2. Nitro matches to `index.get.ts`
3. Handler executes
4. Prisma queries SQLite
5. Returns data (auto-converted to JSON)

#### POST /api/todos (Create)

**File:** `server/api/todos/index.post.ts`

```typescript
import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  // Read request body
  const body = await readBody(event)
  
  // Validate (basic)
  if (!body.title) {
    throw createError({
      statusCode: 400,
      message: 'Title is required'
    })
  }
  
  // Create in database
  return await prisma.todo.create({
    data: {
      title: body.title,
      description: body.description || null
    }
  })
})
```

**Flow:**
```
Client → POST /api/todos { title: "Learn Vue" }
         ↓
Server → Read body
         ↓
Server → Validate
         ↓
Server → prisma.todo.create({ data: {...} })
         ↓
SQLite → INSERT INTO todos...
         ↓
Server ← Return new todo
         ↓
Client ← { id: 1, title: "Learn Vue", ... }
```

#### PUT /api/todos/:id (Update)

**File:** `server/api/todos/[id].put.ts`

```typescript
import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  // Extract ID from URL params
  const id = parseInt(event.context.params!.id)
  
  // Read update data
  const body = await readBody(event)
  
  // Update in database
  return await prisma.todo.update({
    where: { id },
    data: body
  })
})
```

**Dynamic route matching:**
- `[id]` creates a dynamic segment
- Accessible via `event.context.params.id`
- Similar to `[slug].tsx` in Next.js

#### DELETE /api/todos/:id

**File:** `server/api/todos/[id].delete.ts`

```typescript
import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const id = parseInt(event.context.params!.id)
  
  return await prisma.todo.delete({
    where: { id }
  })
})
```

### Error Handling

```typescript
export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(event.context.params!.id)
    
    const todo = await prisma.todo.findUnique({
      where: { id }
    })
    
    if (!todo) {
      throw createError({
        statusCode: 404,
        message: 'Todo not found'
      })
    }
    
    return todo
  } catch (error) {
    // Prisma errors are automatically converted to HTTP errors
    throw error
  }
})
```

---

## State Management (Pinia)

### Store Definition

**File:** `app/stores/todoStore.ts`

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  // State
  const todos = ref<Todo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  
  // Actions
  const fetchTodos = async () => {
    loading.value = true
    try {
      todos.value = await $fetch('/api/todos')
    } catch (err) {
      error.value = 'Failed to fetch todos'
    } finally {
      loading.value = false
    }
  }
  
  const addTodo = async (data: { title: string; description: string }) => {
    const newTodo = await $fetch('/api/todos', {
      method: 'POST',
      body: data
    })
    todos.value.unshift(newTodo)
  }
  
  // Return public API
  return { todos, loading, error, fetchTodos, addTodo }
})
```

**Compare to React (Zustand):**

```typescript
// React/Zustand
const useStore = create((set) => ({
  todos: [],
  fetchTodos: async () => {
    const data = await fetch('/api/todos').then(r => r.json())
    set({ todos: data })
  }
}))

// Vue/Pinia
const useTodoStore = defineStore('todos', () => {
  const todos = ref([])
  const fetchTodos = async () => {
    todos.value = await $fetch('/api/todos')
  }
  return { todos, fetchTodos }
})
```

**Key differences:**
- Pinia allows direct mutation: `todos.value.push()`
- No need for immutability patterns
- Better TypeScript inference
- DevTools integration by default

### Using the Store

```vue
<script setup>
const todoStore = useTodoStore()

// Access state
console.log(todoStore.todos)

// Call actions
await todoStore.fetchTodos()
await todoStore.addTodo({ title: 'Learn Nuxt' })
</script>

<template>
  <div v-for="todo in todoStore.todos">
    {{ todo.title }}
  </div>
</template>
```

---

## UI Components

### Component Structure

All components follow this pattern:

```vue
<template>
  <!-- HTML markup with Vue directives -->
</template>

<script setup lang="ts">
  // Component logic (Composition API)
</script>

<style scoped>
  /* Component-specific styles (optional) */
</style>
```

### TodoForm Component

**File:** `app/components/TodoForm.vue`

```vue
<template>
  <form @submit.prevent="handleSubmit">
    <input v-model="form.title" required />
    <textarea v-model="form.description"></textarea>
    <button type="submit">Add Todo</button>
  </form>
</template>

<script setup>
const emit = defineEmits(['submit'])

const form = ref({
  title: '',
  description: ''
})

const handleSubmit = () => {
  emit('submit', form.value)
  form.value = { title: '', description: '' }
}
</script>
```

**Key concepts:**

1. **v-model:** Two-way data binding
   ```vue
   <input v-model="form.title" />
   <!-- Equivalent to: -->
   <input 
     :value="form.title"
     @input="form.title = $event.target.value"
   />
   ```

2. **@submit.prevent:** Event handling with modifier
   ```vue
   @submit.prevent="handleSubmit"
   <!-- Equivalent to: -->
   <form @submit="(e) => { e.preventDefault(); handleSubmit() }">
   ```

3. **defineEmits:** Type-safe event emission
   ```typescript
   const emit = defineEmits<{
     submit: [data: { title: string; description: string }]
   }>()
   
   emit('submit', formData)  // Type-checked!
   ```

### TodoItem Component

**File:** `app/components/TodoItem.vue`

```vue
<template>
  <div :class="{ 'completed': todo.completed }">
    <input 
      type="checkbox"
      :checked="todo.completed"
      @change="emit('toggle', todo.id)"
    />
    <h3>{{ todo.title }}</h3>
    <p v-if="todo.description">{{ todo.description }}</p>
    <button @click="emit('delete', todo.id)">Delete</button>
  </div>
</template>

<script setup>
const props = defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  toggle: [id: number]
  delete: [id: number]
}>()
</script>
```

**Key concepts:**

1. **defineProps:** Type-safe props
   ```typescript
   const props = defineProps<{
     todo: Todo
   }>()
   
   // Access: props.todo.title
   ```

2. **Dynamic class binding:**
   ```vue
   :class="{ 'completed': todo.completed }"
   <!-- Adds 'completed' class when todo.completed is true -->
   ```

3. **Conditional rendering:**
   ```vue
   <p v-if="todo.description">{{ todo.description }}</p>
   <!-- Only renders if description exists -->
   ```

### TodoList Component

**File:** `app/components/TodoList.vue`

```vue
<template>
  <!-- Filter buttons -->
  <button 
    v-for="filter in filters"
    :key="filter"
    @click="currentFilter = filter"
  >
    {{ filter }}
  </button>
  
  <!-- Empty state -->
  <div v-if="filteredTodos.length === 0">
    No todos found
  </div>
  
  <!-- Todo items -->
  <TodoItem
    v-for="todo in filteredTodos"
    :key="todo.id"
    :todo="todo"
    @toggle="$emit('toggle', $event)"
    @delete="$emit('delete', $event)"
  />
</template>

<script setup>
const props = defineProps<{
  todos: Todo[]
}>()

const emit = defineEmits<{
  toggle: [id: number]
  delete: [id: number]
}>()

const filters = ['All', 'Active', 'Completed']
const currentFilter = ref('All')

const filteredTodos = computed(() => {
  if (currentFilter.value === 'Active') {
    return props.todos.filter(t => !t.completed)
  }
  if (currentFilter.value === 'Completed') {
    return props.todos.filter(t => t.completed)
  }
  return props.todos
})
</script>
```

**Key concepts:**

1. **v-for:** List rendering
   ```vue
   <div v-for="item in items" :key="item.id">
     {{ item.name }}
   </div>
   ```

2. **computed:** Derived state (like useMemo)
   ```typescript
   const filteredTodos = computed(() => {
     return props.todos.filter(/* ... */)
   })
   // Auto-updates when props.todos changes
   ```

3. **Event forwarding:**
   ```vue
   @toggle="$emit('toggle', $event)"
   <!-- Receives event from child, re-emits to parent -->
   ```

---

## Why These Choices?

### Comparison with React Stack

| Feature | This Project | React Alternative |
|---------|-------------|-------------------|
| Framework | Nuxt 3 | Next.js |
| UI Library | Vue 3 | React |
| State | Pinia | Zustand/Redux |
| API | Nitro (built-in) | Express/tRPC |
| ORM | Prisma | Prisma (same!) |
| Styling | Tailwind | Tailwind (same!) |
| Database | SQLite | SQLite/PostgreSQL |

### Advantages of This Stack

1. **Less Boilerplate**
   - Auto-imports reduce import statements
   - File-based routing (no manual setup)
   - Built-in API routes (no Express)

2. **Better DX (Developer Experience)**
   - Excellent TypeScript support
   - Fast HMR with Vite
   - Integrated DevTools
   - Clear error messages

3. **Performance**
   - SSR out of the box
   - Automatic code splitting
   - Optimized production builds
   - Small bundle sizes

4. **Type Safety**
   - Prisma generates types from schema
   - Nuxt generates types from files
   - Full end-to-end type safety

### When to Use This Stack

**Good for:**
- ✅ Full-stack applications
- ✅ SEO-important websites
- ✅ Content-heavy sites
- ✅ Rapid prototyping
- ✅ Learning full-stack development

**Not ideal for:**
- ❌ Large React teams (stick with React)
- ❌ React Native apps (no Vue Native)
- ❌ Heavy client-side only apps

---

## Next Steps

Now that you understand the implementation:

1. Run the app and explore the code
2. Check the browser DevTools
3. Use Prisma Studio to view data
4. Try modifying components
5. Add new features (search, categories, etc.)

**Happy coding!** 🚀
