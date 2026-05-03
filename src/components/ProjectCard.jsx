import React, { useState } from 'react'
import styles from './ProjectCard.module.css'

const CATEGORY_COLORS = {
  'Branding': '#ff6b6b',
  'Web Design': '#4ecdc4',
  'Mobile': '#45b7d1',
  'Campaign': '#f7dc6f',
  'Motion': '#bb8fce',
  'default': '#888',
}

export default function ProjectCard({ project, onDelete, index }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const color = CATEGORY_COLORS[project.category] || CATEGORY_COLORS.default

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(project.id)
    } else {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 2500)
    }
  }

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {project.featured && <span className={styles.featured}>Featured</span>}

      <div className={styles.colorBar} style={{ background: color }} />

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.category} style={{ color }}>
            {project.category}
          </span>
          <span className={styles.year}>{project.year}</span>
        </div>

        <h2 className={styles.title}>{project.title}</h2>
        <p className={styles.description}>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        <button className={styles.viewBtn}>View Case Study →</button>
        <button
          className={`${styles.deleteBtn} ${confirmDelete ? styles.confirm : ''}`}
          onClick={handleDelete}
          aria-label={confirmDelete ? 'Click again to confirm delete' : 'Delete project'}
        >
          {confirmDelete ? 'Sure?' : '✕'}
        </button>
      </div>
    </article>
  )
}