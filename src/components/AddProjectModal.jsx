import React, { useState, useEffect, useRef } from 'react'
import styles from './AddProjectModal.module.css'

const CATEGORIES = ['Branding', 'Web Design', 'Mobile', 'Campaign', 'Motion', 'Other']

const EMPTY_FORM = {
  title: '',
  category: '',
  description: '',
  tags: '',
  year: new Date().getFullYear().toString(),
}

export default function AddProjectModal({ isOpen, onClose, onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const firstInputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY_FORM)
      setErrors({})
      setSubmitted(false)
      setTimeout(() => firstInputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.category) e.category = 'Pick a category'
    if (!form.description.trim()) e.description = 'Description is required'
    if (form.description.trim().length < 20) e.description = 'Description must be at least 20 characters'
    return e
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    const tagsArray = form.tags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)

    onAdd({
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      tags: tagsArray.length ? tagsArray : [form.category],
      year: form.year,
    })
    setSubmitted(true)
    setTimeout(() => onClose(), 1200)
  }

  if (!isOpen) return null

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Add new project">
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>New Project</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">✕</button>
        </div>

        {submitted ? (
          <div className={styles.success}>
            <span className={styles.successIcon}>✓</span>
            <p>Project added!</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="proj-title">Project Title *</label>
              <input
                ref={firstInputRef}
                id="proj-title"
                className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
                type="text"
                value={form.title}
                onChange={e => handleChange('title', e.target.value)}
                placeholder="e.g. Horizon Brand Identity"
              />
              {errors.title && <span className={styles.error}>{errors.title}</span>}
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="proj-category">Category *</label>
                <select
                  id="proj-category"
                  className={`${styles.input} ${errors.category ? styles.inputError : ''}`}
                  value={form.category}
                  onChange={e => handleChange('category', e.target.value)}
                >
                  <option value="">Select…</option>
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.category && <span className={styles.error}>{errors.category}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="proj-year">Year</label>
                <input
                  id="proj-year"
                  className={styles.input}
                  type="number"
                  min="2000"
                  max="2099"
                  value={form.year}
                  onChange={e => handleChange('year', e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="proj-desc">Description *</label>
              <textarea
                id="proj-desc"
                className={`${styles.input} ${styles.textarea} ${errors.description ? styles.inputError : ''}`}
                value={form.description}
                onChange={e => handleChange('description', e.target.value)}
                placeholder="Describe the project, goals, and outcomes…"
                rows={4}
              />
              {errors.description && <span className={styles.error}>{errors.description}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="proj-tags">
                Tags <span className={styles.optional}>(comma separated)</span>
              </label>
              <input
                id="proj-tags"
                className={styles.input}
                type="text"
                value={form.tags}
                onChange={e => handleChange('tags', e.target.value)}
                placeholder="e.g. React, UI/UX, Mobile"
              />
            </div>

            <div className={styles.actions}>
              <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
              <button type="submit" className={styles.submitBtn}>Add Project</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}