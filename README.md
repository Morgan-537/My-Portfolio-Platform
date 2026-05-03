# Portfolio Platform

A modern, responsive Single Page Application (SPA) built with React and Vite for a creative agency to showcase their work.

## Features

- **Landing Page** — Displays a curated grid of projects with animated cards
- **Add Projects** — Modal form to dynamically add new projects with validation
- **Search & Filter** — Real-time search across titles, descriptions, tags, and categories
- **Category Filters** — Tab-based filtering by project category
- **Delete Projects** — Two-step confirmation delete flow
- **Responsive Design** — Fully responsive across mobile, tablet, and desktop
- **Dark Editorial Aesthetic** — Distinctive Bebas Neue + DM Sans typography system

## Tech Stack

- React 18
- Vite
- CSS Modules
- Jest + React Testing Library

## Project Structure

```
src/
├── components/
│   ├── Header.jsx / Header.module.css
│   ├── Hero.jsx / Hero.module.css
│   ├── SearchBar.jsx / SearchBar.module.css
│   ├── ProjectGrid.jsx / ProjectGrid.module.css
│   ├── ProjectCard.jsx / ProjectCard.module.css
│   ├── AddProjectModal.jsx / AddProjectModal.module.css
│   └── Footer.jsx / Footer.module.css
├── hooks/
│   └── useProjects.js       # Central state management
├── styles/
│   └── global.css
└── tests/
    ├── useProjects.test.js
    ├── SearchBar.test.js
    ├── ProjectCard.test.js
    └── AddProjectModal.test.js
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

### 3. Run tests
```bash
npm test
```

### 4. Build for production
```bash
npm run build
```

## State Management

All state is managed in the `useProjects` custom hook and lifted to `App.jsx` — the nearest common parent of all components that consume it. Props are passed down precisely to only the components that need them.

- `projects` — full list (source of truth)
- `filteredProjects` — derived from search + category filter
- `searchQuery` / `setSearchQuery` — live search
- `activeCategory` / `setActiveCategory` — category tab filter
- `addProject(data)` — prepends a new project
- `deleteProject(id)` — removes by ID