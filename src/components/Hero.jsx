import React from 'react'
import styles from './Hero.module.css'

export default function Hero({ projectCount }) {
  return (
    <section className={styles.hero} id="about">
      <div className={styles.inner}>
        <div className={styles.eyebrow}>Creative Agency — Est. 2018</div>
        <h1 className={styles.headline}>
          <span className={styles.line1}>WE BUILD</span>
          <span className={styles.line2}>
            DIGITAL <span className={styles.accent}>EXPERIENCES</span>
          </span>
          <span className={styles.line3}>THAT LAST</span>
        </h1>
        <p className={styles.sub}>
          A curated showcase of our finest work — from brand identities to interactive platforms.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{projectCount}</span>
            <span className={styles.statLabel}>Projects</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>6+</span>
            <span className={styles.statLabel}>Years</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>40+</span>
            <span className={styles.statLabel}>Clients</span>
          </div>
        </div>
      </div>
      <div className={styles.grid} aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={styles.gridCell} />
        ))}
      </div>
    </section>
  )
}