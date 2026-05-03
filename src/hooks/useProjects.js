import { useState, useCallback } from 'react'

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: 'Horizon Brand Identity',
    category: 'Branding',
    description: 'Complete visual identity system for a sustainable architecture firm, including logo, typography, and brand guidelines.',
    tags: ['Branding', 'Logo', 'Print'],
    year: '2024',
    featured: true,
  },
  {
    id: 2,
    title: 'Lumina E-Commerce',
    category: 'Web Design',
    description: 'A luxury skincare e-commerce platform with a bespoke checkout experience and AR product preview feature.',
    tags: ['UI/UX', 'E-Commerce', 'React'],
    year: '2024',
    featured: true,
  },
  {
    id: 3,
    title: 'Pulse Music App',
    category: 'Mobile',
    description: 'Cross-platform music streaming app with AI-powered playlist curation and social listening rooms.',
    tags: ['Mobile', 'UI/UX', 'iOS'],
    year: '2023',
    featured: false,
  },
  {
    id: 4,
    title: 'Atlas Data Dashboard',
    category: 'Web Design',
    description: 'Real-time analytics dashboard for a fintech startup, visualising millions of transactions with clarity.',
    tags: ['Dashboard', 'Data Viz', 'React'],
    year: '2023',
    featured: false,
  },
  {
    id: 5,
    title: 'Verde Campaign',
    category: 'Campaign',
    description: 'Multi-channel digital campaign for an eco-fashion label, spanning social, web, and OOH advertising.',
    tags: ['Campaign', 'Social', 'Art Direction'],
    year: '2023',
    featured: false,
  },
  {
    id: 6,
    title: 'Fractal Motion Reel',
    category: 'Motion',
    description: 'Award-winning motion graphics reel combining generative art and kinetic typography for a tech conference.',
    tags: ['Motion', 'Animation', 'After Effects'],
    year: '2022',
    featured: false,
  },
]

let nextId = INITIAL_PROJECTS.length + 1

export function useProjects() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const addProject = useCallback((projectData) => {
    const newProject = {
      id: nextId++,
      ...projectData,
      featured: false,
    }
    setProjects(prev => [newProject, ...prev])
  }, [])

  const deleteProject = useCallback((id) => {
    setProjects(prev => prev.filter(p => p.id !== id))
  }, [])

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]

  const filteredProjects = projects.filter(p => {
    const q = searchQuery.toLowerCase()
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q)
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return {
    projects,
    filteredProjects,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    categories,
    addProject,
    deleteProject,
  }
}