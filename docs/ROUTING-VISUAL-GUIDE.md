# Nuxt Routing Visual Guide

## Current Route Structure

```
┌─────────────────────────────────────────┐
│         Browser URL Bar                 │
├─────────────────────────────────────────┤
│  http://localhost:3000/                 │  ← Home
│  http://localhost:3000/about            │  ← About
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│           app.vue (Root Layout)         │
│  ┌───────────────────────────────────┐  │
│  │      <AppNav />                   │  │ ← Global Navigation
│  │  ┌─────────┐  ┌──────────┐       │  │
│  │  │ Todos   │  │  About   │       │  │
│  │  └─────────┘  └──────────┘       │  │
│  └───────────────────────────────────┘  │
│                                          │
│  ┌───────────────────────────────────┐  │
│  │      <NuxtPage />                 │  │ ← Page Content
│  │                                   │  │
│  │  Renders:                         │  │
│  │  - pages/index.vue   (/)          │  │
│  │  - pages/about.vue   (/about)     │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

## Page Component Flow

### When visiting `/` (Home Page)

```
User visits "/"
    ↓
Nuxt Router matches route
    ↓
Loads app.vue (root layout)
    ↓
Renders AppNav component
    ↓
<NuxtPage /> loads pages/index.vue
    ↓
index.vue renders:
├── TodoForm component
└── TodoList component
    └── TodoItem components (one per todo)
```

### When visiting `/about`

```
User visits "/about"
    ↓
Nuxt Router matches route
    ↓
Loads app.vue (root layout)
    ↓
Renders AppNav component
    ↓
<NuxtPage /> loads pages/about.vue
    ↓
about.vue renders:
├── Project information
├── Technology stack
└── Navigation links
```

## Component Hierarchy

```
app.vue (Root)
└── AppNav (Navigation)
    └── NuxtPage (Router Outlet)
        ├── pages/index.vue (/)
        │   ├── TodoForm
        │   └── TodoList
        │       └── TodoItem (repeated for each todo)
        │
        └── pages/about.vue (/about)
            ├── Back button (NuxtLink)
            ├── Project info
            └── Action buttons
```

## Navigation Flow

### Client-Side Navigation (Fast!)

```
User clicks NuxtLink
    ↓
Nuxt intercepts click
    ↓
No page reload! ✓
    ↓
Update browser URL
    ↓
Mount new page component
    ↓
Unmount old page component
    ↓
Page transition (instant!)
```

### First Page Load (SSR)

```
Browser requests URL
    ↓
Nitro Server receives request
    ↓
Server executes Vue components
    ↓
Fetch data (if needed)
    ↓
Render HTML
    ↓
Send HTML + JavaScript to browser
    ↓
Browser displays HTML (visible immediately!)
    ↓
JavaScript loads and hydrates
    ↓
App becomes interactive ✓
```

## File → Route Mapping

```
📁 File Structure          →    🌐 URL Routes

pages/
├── index.vue             →    /
├── about.vue             →    /about
├── contact.vue           →    /contact
├── blog/
│   ├── index.vue         →    /blog
│   └── [slug].vue        →    /blog/:slug
└── users/
    ├── index.vue         →    /users
    ├── [id].vue          →    /users/:id
    └── [id]/
        └── edit.vue      →    /users/:id/edit
```

## Auto-Import Flow

```
Component is used in template
    ↓
Nuxt scans components/ folder
    ↓
Finds matching .vue file
    ↓
Auto-imports the component
    ↓
No manual import needed! ✓

Example:
<TodoForm />  ←  Auto-imported from components/TodoForm.vue
<AppNav />    ←  Auto-imported from components/AppNav.vue
```

## NuxtLink Behavior

```
<NuxtLink to="/about">
    ↓
On hover → Prefetch page
    ↓
On click → Client-side navigation
    ↓
Update URL
    ↓
Render new page
    ↓
No reload! ✓
```

## Route State Flow

```
User State (Pinia Store)
    ↓
Persists across route changes
    ↓
todos state available on all pages
    ↓
No need to refetch data
    ↓
Instant page transitions ✓
```

## Comparison: React vs Nuxt

### React Router / Next.js

```jsx
// Manual routing setup
import { BrowserRouter, Routes, Route } from 'react-router-dom'

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</BrowserRouter>
```

### Nuxt (This Project)

```
// No configuration needed!
// Just create files in pages/

pages/
├── index.vue   → /
└── about.vue   → /about

Done! ✓
```

## Layout Nesting

```
app.vue
├── Global styles
├── Global meta tags
├── AppNav (visible on all pages)
└── <NuxtPage>
    ├── pages/index.vue
    │   └── Page-specific content
    └── pages/about.vue
        └── Page-specific content
```

## Data Fetching Per Route

### Home Page (/)
```vue
<script setup>
const todoStore = useTodoStore()

onMounted(async () => {
  await todoStore.fetchTodos()  // Fetch on page load
})
</script>
```

### About Page (/about)
```vue
<script setup>
// No data fetching needed
// Just displays static content
</script>
```

## Summary Diagram

```
┌──────────────────────────────────────────┐
│  User Types URL or Clicks Link          │
└───────────────┬──────────────────────────┘
                ↓
┌───────────────────────────────────────────┐
│  Nuxt Router (Built-in)                   │
│  - Matches URL to file in pages/          │
│  - Loads corresponding .vue component     │
└───────────────┬───────────────────────────┘
                ↓
┌───────────────────────────────────────────┐
│  app.vue (Root Layout)                    │
│  ┌─────────────────────────────────────┐  │
│  │  AppNav - Global Navigation         │  │
│  └─────────────────────────────────────┘  │
│  ┌─────────────────────────────────────┐  │
│  │  <NuxtPage /> - Page Content        │  │
│  │  - pages/index.vue (/)              │  │
│  │  - pages/about.vue (/about)         │  │
│  └─────────────────────────────────────┘  │
└───────────────┬───────────────────────────┘
                ↓
┌───────────────────────────────────────────┐
│  Page Component Renders                   │
│  - Uses auto-imported components          │
│  - Accesses global stores                 │
│  - Fetches data if needed                 │
└───────────────┬───────────────────────────┘
                ↓
┌───────────────────────────────────────────┐
│  User Sees Fully Rendered Page            │
└───────────────────────────────────────────┘
```

## Key Takeaways

1. **File-based routing** - Pages created automatically from files
2. **app.vue** - Root layout that wraps all pages
3. **<NuxtPage />** - Renders the current route's page
4. **<NuxtLink>** - Client-side navigation (no page reloads)
5. **Auto-imports** - Components and composables work automatically
6. **Global state** - Pinia store persists across routes
7. **SSR by default** - Fast initial page loads

---

**This visual guide helps you understand how routing works in this Nuxt project!**
