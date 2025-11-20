# How Nuxt Works: Complete Architecture Guide

## Table of Contents
1. [What is Nuxt?](#what-is-nuxt)
2. [The Nuxt Lifecycle](#the-nuxt-lifecycle)
3. [File Structure & Auto-imports](#file-structure--auto-imports)
4. [How Nuxt Processes a Request](#how-nuxt-processes-a-request)
5. [Server vs Client](#server-vs-client)
6. [Nitro Server Engine](#nitro-server-engine)

---

## What is Nuxt?

Nuxt is a **meta-framework** built on top of Vue.js, similar to how Next.js is built on React.

### The Stack

```
┌─────────────────────────────┐
│      Your Application       │
├─────────────────────────────┤
│         Nuxt 3              │  ← Framework Layer
├─────────────────────────────┤
│    Vue 3 + Nitro + Vite     │  ← Core Technologies
├─────────────────────────────┤
│         Node.js             │  ← Runtime
└─────────────────────────────┘
```

**Components:**
- **Vue 3** - UI framework (like React)
- **Nitro** - Server engine (like Next.js API routes on steroids)
- **Vite** - Build tool (fast HMR, bundling)
- **UnJS** - Universal JavaScript utilities

### Why Nuxt Exists

**Without Nuxt (Plain Vue):**
```javascript
// You need to manually:
- Set up routing (Vue Router)
- Configure SSR (complex!)
- Create API endpoints (separate server)
- Set up build tools (Webpack/Vite)
- Handle state management
- Configure TypeScript
```

**With Nuxt:**
```javascript
// Nuxt handles all of this automatically!
- File-based routing ✓
- SSR out of the box ✓
- Built-in API routes ✓
- Optimized build ✓
- Pinia integration ✓
- Full TypeScript support ✓
```

---

## The Nuxt Lifecycle

### 1. Application Startup

```
npm run dev
     ↓
Nuxt reads nuxt.config.ts
     ↓
Scans directories (pages, components, server, etc.)
     ↓
Generates TypeScript types
     ↓
Starts Nitro server (port 3000)
     ↓
Starts Vite dev server
     ↓
Ready! 🎉
```

### 2. Build Process

When you run `npm run dev` or `npm run build`:

```typescript
// Nuxt does this behind the scenes:

1. Scan app/ directory
   ├── components/ → Auto-import registry
   ├── composables/ → Auto-import registry  
   ├── pages/ → Generate routes
   ├── server/api/ → Create API endpoints
   └── stores/ → Register Pinia stores

2. Generate .nuxt/ directory
   ├── types/ → TypeScript definitions
   ├── routes.mjs → Router configuration
   ├── imports.d.ts → Auto-import types
   └── components.d.ts → Component types

3. Start servers
   ├── Nitro (server) → Handles SSR + API
   └── Vite (client) → Handles bundling + HMR
```

### 3. Request Lifecycle

When a user visits your page:

```
User visits /
     ↓
Nitro receives request
     ↓
[SERVER] Execute page component's <script setup>
     ↓
[SERVER] Run composables (useFetch, useAsyncData)
     ↓
[SERVER] Fetch data from API
     ↓
[SERVER] Render Vue component to HTML
     ↓
[SERVER] Serialize state to __NUXT__
     ↓
Send HTML + hydration data to client
     ↓
[CLIENT] Load JavaScript
     ↓
[CLIENT] Hydrate (attach event listeners)
     ↓
[CLIENT] App is interactive! ✓
```

---

## File Structure & Auto-imports

### The Magic of Auto-imports

**React/Next.js:**
```jsx
import { useState } from 'react'
import Button from '../components/Button'
import { fetchData } from '../utils/api'

export default function Page() {
  const [count, setCount] = useState(0)
  // ...
}
```

**Nuxt:**
```vue
<script setup>
// NO IMPORTS NEEDED! 🎉
const count = ref(0)  // Auto-imported from Vue
// Button component is auto-imported
// fetchData is auto-imported from composables/
</script>
```

### How Auto-imports Work

When Nuxt starts, it scans specific directories:

```typescript
// Internally, Nuxt creates an import map:

{
  // From node_modules
  'ref': 'vue',
  'computed': 'vue',
  'useFetch': '#app',
  
  // From your app/components/
  'TodoItem': './components/TodoItem.vue',
  'TodoList': './components/TodoList.vue',
  
  // From your app/composables/
  'useTodos': './composables/useTodos.ts',
  
  // From your app/stores/
  'useTodoStore': './stores/todoStore.ts'
}
```

### Directory Structure Deep Dive

```
app/
├── app.vue                    # Root component (always present)
│
├── components/                # 🔸 Auto-imported components
│   ├── TodoForm.vue          → <TodoForm />
│   ├── TodoList.vue          → <TodoList />
│   └── base/
│       └── Button.vue        → <BaseButton />
│
├── composables/               # 🔸 Auto-imported functions
│   ├── useTodos.ts           → useTodos()
│   └── useAuth.ts            → useAuth()
│
├── pages/                     # 🔸 File-based routing
│   ├── index.vue             → /
│   ├── about.vue             → /about
│   └── todos/
│       ├── index.vue         → /todos
│       └── [id].vue          → /todos/:id
│
├── server/                    # 🔸 Server-side code
│   ├── api/                  # API endpoints
│   │   └── todos/
│   │       ├── index.get.ts  → GET /api/todos
│   │       └── [id].put.ts   → PUT /api/todos/:id
│   │
│   ├── middleware/           # Server middleware
│   └── utils/                # Server utilities
│       └── prisma.ts         → Shared Prisma instance
│
├── stores/                    # 🔸 Pinia stores
│   └── todoStore.ts          → useTodoStore()
│
├── middleware/                # Route middleware
│   └── auth.ts               → Navigation guards
│
└── public/                    # Static files
    └── favicon.ico           → /favicon.ico
```

---

## How Nuxt Processes a Request

### Scenario: User visits `/todos`

#### Step 1: Routing

```typescript
// Nuxt auto-generates this router config:
const routes = [
  {
    path: '/',
    component: () => import('./pages/index.vue')
  },
  {
    path: '/todos',
    component: () => import('./pages/todos/index.vue')
  }
]
```

#### Step 2: Server-Side Rendering (SSR)

```vue
<!-- pages/todos/index.vue -->
<script setup>
// This runs on the SERVER first!
const { data: todos } = await useFetch('/api/todos')
console.log('Running on:', process.server ? 'SERVER' : 'CLIENT')
</script>
```

**Server execution:**
```typescript
1. Nitro receives GET /todos
2. Load todos/index.vue component
3. Execute <script setup>
4. Call useFetch('/api/todos')
   ├── Makes internal API call to /api/todos
   ├── Prisma fetches from SQLite
   └── Returns data
5. Render component with data
6. Serialize state: window.__NUXT__ = { data: { ... } }
7. Send HTML response
```

#### Step 3: Client-Side Hydration

```typescript
1. Browser receives HTML (already rendered!)
2. Download JavaScript bundle
3. Vue attaches event listeners (hydration)
4. Read serialized state from window.__NUXT__
5. Reuse server data (no duplicate API call!)
6. App is now interactive ✓
```

### SSR vs Client-Side Rendering

**SSR (Server-Side Rendering):**
```
User Request → Server renders HTML → Send HTML → Hydrate
             [Content visible immediately]
```

**CSR (Client-Side Rendering):**
```
User Request → Send blank HTML + JS → Download JS → Fetch data → Render
             [White screen while loading]
```

**Nuxt does both!** (Universal Rendering)
- First load: SSR for fast initial render
- Navigation: CSR for smooth transitions

---

## Server vs Client

### Detecting Environment

```vue
<script setup>
// process.server is true during SSR
// process.client is true in browser

if (process.server) {
  console.log('This runs on the server')
  // Can access: Node.js APIs, file system, databases
}

if (process.client) {
  console.log('This runs in the browser')
  // Can access: window, document, localStorage
}

// onMounted only runs on client
onMounted(() => {
  console.log('Browser only!')
  window.addEventListener('scroll', handleScroll)
})
</script>
```

### Code Splitting

**Nuxt automatically splits:**

```
Client Bundle:
├── app.js              # Core app
├── pages/index.js      # Home page
├── pages/todos.js      # Todos page (lazy loaded!)
└── components/         # Components (lazy loaded!)

Server Bundle:
├── entry-server.js     # SSR entry
└── api/                # API routes
```

### API Route Isolation

```typescript
// server/api/todos/index.get.ts

// This ONLY runs on the server!
// Never sent to client ✓
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async () => {
  // Database secrets are safe here
  return await prisma.todo.findMany()
})
```

**Security benefits:**
- Database credentials never exposed to client
- API keys stay on server
- Business logic protected

---

## Nitro Server Engine

### What is Nitro?

Nitro is Nuxt's server engine - think of it as Express on steroids.

**Features:**
- Universal deployment (Node, Serverless, Edge, etc.)
- Auto-import server utilities
- Type-safe API routes
- File-based routing for APIs
- Built-in caching
- Hot module replacement (HMR)

### Nitro Architecture

```
                    ┌─────────────────┐
                    │   Your App      │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │     Nitro       │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
   ┌────▼────┐         ┌─────▼─────┐       ┌─────▼─────┐
   │   SSR   │         │    API    │       │  Static   │
   │ Handler │         │  Routes   │       │   Files   │
   └─────────┘         └───────────┘       └───────────┘
```

### API Route Processing

**File:** `server/api/todos/[id].get.ts`

```typescript
export default defineEventHandler(async (event) => {
  // Nitro provides 'event' object
  
  // 1. Parse route params
  const id = event.context.params.id
  
  // 2. Read request body (if POST/PUT)
  const body = await readBody(event)
  
  // 3. Access query params
  const query = getQuery(event)
  
  // 4. Set response headers
  setResponseHeader(event, 'X-Custom', 'value')
  
  // 5. Return data (auto-serialized to JSON!)
  return { id, data: 'something' }
})
```

**What Nitro does automatically:**
1. Route matching: `/api/todos/123` → `[id].get.ts`
2. HTTP method filtering: `.get.ts` only handles GET
3. JSON serialization: Return objects, get JSON
4. Error handling: Throws become HTTP errors
5. CORS headers: Configured via `nuxt.config.ts`

### Deployment Targets

Nitro compiles to different targets:

```bash
# Node.js server
nuxt build

# Serverless (AWS Lambda, Vercel, Netlify)
nuxt build --preset vercel

# Static (SSG)
nuxt generate

# Edge (Cloudflare Workers)
nuxt build --preset cloudflare
```

---

## Configuration

### nuxt.config.ts

```typescript
export default defineNuxtConfig({
  // App settings
  app: {
    head: {
      title: 'My App',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  },
  
  // Server directory location
  serverDir: 'app/server',
  
  // Nitro configuration
  nitro: {
    routeRules: {
      '/api/**': { cors: true },
      '/admin/**': { ssr: false } // Client-side only
    }
  },
  
  // Modules (plugins/extensions)
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],
  
  // Runtime config (environment variables)
  runtimeConfig: {
    // Server-only (never exposed to client)
    apiSecret: process.env.API_SECRET,
    
    // Public (exposed to client)
    public: {
      apiBase: '/api'
    }
  }
})
```

---

## Summary

### How Nuxt Works (TL;DR)

1. **Build Time:**
   - Scans `app/` directory
   - Generates routes from `pages/`
   - Creates auto-import registry
   - Compiles TypeScript
   - Bundles with Vite

2. **Request Time:**
   - Nitro receives HTTP request
   - Matches route to page component
   - Executes component on server (SSR)
   - Fetches data with composables
   - Renders HTML with data
   - Sends HTML + hydration payload
   - Client hydrates and becomes interactive

3. **Runtime:**
   - Client-side navigation is instant (SPA mode)
   - API routes handled by Nitro
   - Components/composables auto-imported
   - State managed by Pinia
   - HMR for instant updates during dev

### Key Concepts

- **Universal Rendering:** Server + Client
- **Auto-imports:** No import statements needed
- **File-based:** Routes, APIs, everything
- **Nitro:** Powerful server engine
- **Type-safe:** Full TypeScript support
- **Optimized:** Automatic code splitting & tree-shaking

**Next:** See how we implement this in our Todo app!
