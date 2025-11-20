# 📝 Nuxt 3 Todo Application

A full-stack todo application built with **Nuxt 3**, **Vue 3**, **Prisma**, and **SQLite**. This project is designed as a comprehensive learning resource for developers transitioning from **React/Next.js** to **Vue/Nuxt**.

![Nuxt Version](https://img.shields.io/badge/Nuxt-4.2.1-00DC82?logo=nuxt.js)
![Vue Version](https://img.shields.io/badge/Vue-3.5.24-4FC08D?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5.22.0-2D3748?logo=prisma)

## ✨ Features

- ✅ **Full CRUD Operations** - Create, read, update, and delete todos
- ✅ **Server-Side Rendering (SSR)** - Fast initial page loads
- ✅ **Type-Safe API** - End-to-end TypeScript with Prisma
- ✅ **State Management** - Pinia for global state
- ✅ **Beautiful UI** - Tailwind CSS with responsive design
- ✅ **Filter Todos** - View all, active, or completed todos
- ✅ **Auto-imports** - Components and composables automatically imported
- ✅ **SQLite Database** - Zero-config local database

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd todo-nuxt-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
todo-nuxt-app/
├── app/
│   ├── app.vue                 # Root layout component
│   ├── components/             # Vue components (auto-imported)
│   │   ├── AppNav.vue          # Global navigation
│   │   ├── TodoForm.vue        # Form to add new todos
│   │   ├── TodoItem.vue        # Individual todo item
│   │   └── TodoList.vue        # List of todos with filters
│   ├── composables/            # Custom hooks (auto-imported)
│   ├── pages/                  # File-based routing
│   │   ├── index.vue           # Home page (/)
│   │   └── about.vue           # About page (/about)
│   ├── server/
│   │   ├── api/                # API endpoints
│   │   │   └── todos/
│   │   │       ├── index.get.ts      # GET all todos
│   │   │       ├── index.post.ts     # POST new todo
│   │   │       ├── [id].put.ts       # PUT update todo
│   │   │       └── [id].delete.ts    # DELETE todo
│   │   └── utils/
│   │       └── prisma.ts       # Prisma client singleton
│   └── stores/
│       └── todoStore.ts        # Pinia store for todo state
├── docs/                       # 📚 Comprehensive documentation
│   ├── 01-nuxt-for-react-developers.md
│   ├── 02-how-nuxt-works.md
│   ├── 03-implementation-guide.md
│   ├── 04-routing.md
│   └── ROUTING-SUMMARY.md
├── prisma/
│   └── schema.prisma           # Database schema
├── public/                     # Static files
├── nuxt.config.ts              # Nuxt configuration
└── package.json
```

## 📚 Documentation

This project includes extensive documentation for developers coming from React/Next.js:

### [01. Nuxt for React Developers](./docs/01-nuxt-for-react-developers.md)
- Side-by-side comparisons of React vs Vue
- JSX vs Template syntax
- Hooks vs Composition API
- State management (Redux/Zustand vs Pinia)
- Routing differences
- Data fetching patterns

### [02. How Nuxt Works](./docs/02-how-nuxt-works.md)
- Complete architecture overview
- Build process and lifecycle
- Server-side rendering explained
- Auto-imports and file structure
- Nitro server engine
- Request processing flow

### [03. Implementation Guide](./docs/03-implementation-guide.md)
- Technology stack deep dive
- Database layer with Prisma
- API route implementation
- State management with Pinia
- Component architecture
- Why we chose each technology

### [04. Routing Guide](./docs/04-routing.md)
- File-based routing explained
- Navigation with NuxtLink
- Dynamic routes and parameters
- Route middleware
- Comparison with Next.js routing

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Framework** | Nuxt 3 | Meta-framework for Vue with SSR |
| **UI Library** | Vue 3 | Progressive JavaScript framework |
| **Language** | TypeScript | Type-safe development |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Database** | SQLite | Lightweight file-based database |
| **ORM** | Prisma | Type-safe database client |
| **State** | Pinia | Official Vue state management |
| **Server** | Nitro | Universal server engine |
| **Build Tool** | Vite | Fast build tool with HMR |

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server at http://localhost:3000

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Database
npx prisma generate  # Generate Prisma client
npx prisma db push   # Push schema to database
npx prisma studio    # Open Prisma Studio GUI

# Code Quality
npm run typecheck    # Run TypeScript type checking
```

## 🎯 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Fetch all todos |
| POST | `/api/todos` | Create a new todo |
| GET | `/api/todos/:id` | Get a specific todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

### Example API Usage

```bash
# Get all todos
curl http://localhost:3000/api/todos

# Create a todo
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Nuxt", "description": "Build awesome apps"}'

# Update a todo
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a todo
curl -X DELETE http://localhost:3000/api/todos/1
```

## 🔑 Key Concepts

### Auto-imports
Components, composables, and utilities are automatically imported:

```vue
<script setup>
// No imports needed! 🎉
const todoStore = useTodoStore()  // Auto-imported
const count = ref(0)              // Auto-imported from Vue
</script>

<template>
  <!-- Components are auto-imported -->
  <TodoForm @submit="handleSubmit" />
</template>
```

### File-Based Routing
Create pages by adding `.vue` files to `app/pages/`:

```
pages/
├── index.vue       → /
├── about.vue       → /about
└── todos/
    ├── index.vue   → /todos
    └── [id].vue    → /todos/:id
```

### Server Routes
Create API endpoints with file naming convention:

```
server/api/
└── todos/
    ├── index.get.ts    → GET /api/todos
    ├── index.post.ts   → POST /api/todos
    └── [id].put.ts     → PUT /api/todos/:id
```

## 🎓 Learning Path

1. **Start with the docs** - Read through the documentation in order
2. **Explore components** - Check out how components are structured
3. **Review the store** - Understand state management with Pinia
4. **Study API routes** - See how server endpoints are created
5. **Modify the app** - Try adding new features!

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build command
npm run build

# Publish directory
.output/public
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["node", ".output/server/index.mjs"]
```

## 🤝 Contributing

Contributions are welcome! This is a learning project, so feel free to:

- Add new features
- Improve documentation
- Fix bugs
- Suggest improvements

## 📖 Additional Resources

- [Nuxt Documentation](https://nuxt.com/docs)
- [Vue 3 Documentation](https://vuejs.org/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📝 License

MIT License - feel free to use this project for learning and development.

## 💡 Tips for React Developers

- **JSX → Templates**: Vue uses HTML-like templates instead of JSX
- **useState → ref**: `const [x, setX] = useState()` becomes `const x = ref()`
- **useEffect → watch**: `useEffect(() => {}, [dep])` becomes `watch(dep, () => {})`
- **Props are immutable**: Don't try to modify props directly
- **Events not callbacks**: Use `emit('eventName')` instead of `onEvent` props
- **v-for needs :key**: Always provide a unique key like React

## 🎉 What's Next?

Try adding these features to practice:

- [ ] Search/filter todos by title
- [ ] Add due dates
- [ ] Sort by different criteria
- [ ] Add categories/tags
- [ ] Export/import todos
- [ ] Dark mode toggle
- [ ] Authentication with user accounts

---

**Built with ❤️ for learning Nuxt 3**
