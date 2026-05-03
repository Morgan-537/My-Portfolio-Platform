import React from 'react'
import styles from './Header.module.css'

export default function Header({ onAddClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>◈</span>
          <span className={styles.name}>FOLIO</span>
        </div>
        <nav className={styles.nav}>
          <a href="#projects" className={styles.navLink}>Work</a>
          <a href="#about" className={styles.navLink}>About</a>
          <button className={styles.addBtn} onClick={onAddClick}>
            <span>+</span> Add Project
          </button>
        </nav>
      </div>
    </header>
  )
}