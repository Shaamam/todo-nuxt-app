# File-Based Routing in Nuxt

## Overview

Nuxt uses **file-based routing** similar to Next.js. When you create a `pages/` directory, Nuxt automatically generates routes based on your file structure.

## Current Routes

```
pages/
├── index.vue          → / (home page)
└── about.vue          → /about
```

## How It Works

### 1. **Basic Pages**

```
pages/index.vue       → /
pages/about.vue       → /about
pages/contact.vue     → /contact
```

### 2. **Nested Routes**

```
pages/
├── blog/
│   ├── index.vue     → /blog
│   └── post.vue      → /blog/post
```

### 3. **Dynamic Routes**

```
pages/
├── todos/
│   ├── index.vue     → /todos
│   └── [id].vue      → /todos/:id (dynamic)
```

**Accessing params:**
```vue
<script setup>
const route = useRoute()
const id = route.params.id  // Get the dynamic id
</script>
```

### 4. **Catch-All Routes**

```
pages/
└── [...slug].vue     → /anything/matches/here
```

## Navigation

### Using NuxtLink (Client-Side Navigation)

```vue
<template>
  <!-- Basic link -->
  <NuxtLink to="/">Home</NuxtLink>
  
  <!-- With styling -->
  <NuxtLink 
    to="/about"
    class="text-blue-500"
    active-class="font-bold"
  >
    About
  </NuxtLink>
  
  <!-- Dynamic route -->
  <NuxtLink :to="`/todos/${todo.id}`">
    View Todo
  </NuxtLink>
</template>
```

**Key Features:**
- ✅ Prefetches on hover (faster navigation)
- ✅ Client-side navigation (no full page reload)
- ✅ Automatic active class detection
- ✅ Works with external URLs too

### Programmatic Navigation

```vue
<script setup>
// Navigate to a route
navigateTo('/about')

// With parameters
navigateTo(`/todos/${id}`)

// With options
navigateTo('/login', { replace: true })

// External URL
navigateTo('https://nuxt.com', { external: true })
</script>
```

## Route Metadata

Set page-specific metadata:

```vue
<script setup>
useHead({
  title: 'My Page Title',
  meta: [
    { name: 'description', content: 'Page description' }
  ]
})
</script>
```

## Layouts

Create custom layouts for different pages:

```
app/
├── layouts/
│   ├── default.vue    # Default layout
│   └── admin.vue      # Admin layout
└── pages/
    └── admin/
        └── index.vue  # Uses admin layout
```

**Using layouts:**
```vue
<script setup>
definePageMeta({
  layout: 'admin'
})
</script>
```

## Route Middleware

Protect routes with middleware:

```typescript
// middleware/auth.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const isAuthenticated = false
  
  if (!isAuthenticated) {
    return navigateTo('/login')
  }
})
```

**Apply to page:**
```vue
<script setup>
definePageMeta({
  middleware: 'auth'
})
</script>
```

## Compare to React/Next.js

| Feature | Next.js | Nuxt |
|---------|---------|------|
| Basic Page | `pages/index.tsx` | `pages/index.vue` |
| Dynamic Route | `pages/[id].tsx` | `pages/[id].vue` |
| Catch-all | `pages/[...slug].tsx` | `pages/[...slug].vue` |
| Link Component | `<Link href="/">` | `<NuxtLink to="/">` |
| Programmatic | `router.push('/')` | `navigateTo('/')` |
| Get Params | `useRouter().query` | `useRoute().params` |
| Middleware | `middleware.ts` | `middleware/auth.ts` |

## Examples in This Project

### Home Page (/)
```vue
<!-- pages/index.vue -->
<template>
  <div>
    <TodoForm />
    <TodoList />
  </div>
</template>
```

### About Page (/about)
```vue
<!-- pages/about.vue -->
<template>
  <div>
    <h1>About This Project</h1>
    <NuxtLink to="/">Back to Home</NuxtLink>
  </div>
</template>
```

### Navigation Component
```vue
<!-- components/AppNav.vue -->
<template>
  <nav>
    <NuxtLink to="/" active-class="active">
      Todos
    </NuxtLink>
    <NuxtLink to="/about" active-class="active">
      About
    </NuxtLink>
  </nav>
</template>
```

## Root Layout (app.vue)

The `app.vue` file wraps all pages:

```vue
<template>
  <div>
    <AppNav />      <!-- Global navigation -->
    <NuxtPage />    <!-- Page content rendered here -->
  </div>
</template>
```

This is similar to `_app.tsx` in Next.js.

## Tips

1. **File naming**: Use kebab-case or camelCase
2. **Nested routes**: Create folders for organization
3. **Prefetching**: NuxtLink prefetches routes on hover
4. **Active state**: Use `active-class` for active links
5. **SEO**: Set page titles with `useHead()`

## Next Steps

- Add more pages (e.g., `/todos/[id]` for individual todos)
- Create a custom layout
- Add route middleware for authentication
- Implement 404 page (`pages/[...slug].vue`)

For more details, see the [Nuxt Routing Documentation](https://nuxt.com/docs/getting-started/routing).
