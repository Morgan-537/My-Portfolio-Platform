import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import SearchBar from './components/SearchBar'
import ProjectGrid from './components/ProjectGrid'
import AddProjectModal from './components/AddProjectModal'
import Footer from './components/Footer'
import { useProjects } from './hooks/useProjects'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const {
    projects,
    filteredProjects,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    categories,
    addProject,
    deleteProject,
  } = useProjects()

  return (
    <>
      <Header onAddClick={() => setModalOpen(true)} />
      <main>
        <Hero projectCount={projects.length} />
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          resultCount={filteredProjects.length}
        />
        <ProjectGrid
          projects={filteredProjects}
          onDelete={deleteProject}
          searchQuery={searchQuery}
        />
      </main>
      <Footer />
      <AddProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addProject}
      />
    </>
  )
}