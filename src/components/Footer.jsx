import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.brand}>◈ FOLIO</span>
        <span className={styles.copy}>© {new Date().getFullYear()} Creative Agency. All rights reserved.</span>
      </div>
    </footer>
  )
}