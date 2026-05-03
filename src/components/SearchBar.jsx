import React from 'react'
import styles from './SearchBar.module.css'

export default function SearchBar({ searchQuery, onSearchChange, categories, activeCategory, onCategoryChange, resultCount }) {
  return (
    <div className={styles.container} id="projects">
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon} aria-hidden="true">⌕</span>
            <input
              className={styles.input}
              type="text"
              placeholder="Search projects, tags, categories…"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              aria-label="Search projects"
            />
            {searchQuery && (
              <button className={styles.clear} onClick={() => onSearchChange('')} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
          <span className={styles.count}>
            {resultCount} project{resultCount !== 1 ? 's' : ''}
          </span>
        </div>
        <div className={styles.filters} role="group" aria-label="Filter by category">
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filter} ${activeCategory === cat ? styles.active : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}