import React from 'react'
import ProjectCard from './ProjectCard'
import styles from './ProjectGrid.module.css'

export default function ProjectGrid({ projects, onDelete, searchQuery }) {
  if (projects.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>◎</span>
        <p className={styles.emptyTitle}>No projects found</p>
        <p className={styles.emptySub}>
          {searchQuery
            ? `No results for "${searchQuery}". Try a different search.`
            : 'No projects in this category yet.'}
        </p>
      </div>
    )
  }

  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDelete={onDelete}
            index={i}
          />
        ))}
      </div>
    </section>
  )
}