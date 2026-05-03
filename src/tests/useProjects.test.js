import { renderHook, act } from '@testing-library/react'
import { useProjects } from '../hooks/useProjects'

describe('useProjects hook', () => {
  test('returns initial projects', () => {
    const { result } = renderHook(() => useProjects())
    expect(result.current.projects.length).toBeGreaterThan(0)
  })

  test('adds a new project', () => {
    const { result } = renderHook(() => useProjects())
    const initialCount = result.current.projects.length

    act(() => {
      result.current.addProject({
        title: 'Test Project',
        category: 'Web Design',
        description: 'A test project description',
        tags: ['React', 'Testing'],
        year: '2024',
      })
    })

    expect(result.current.projects.length).toBe(initialCount + 1)
    expect(result.current.projects[0].title).toBe('Test Project')
  })

  test('deletes a project by id', () => {
    const { result } = renderHook(() => useProjects())
    const idToDelete = result.current.projects[0].id
    const initialCount = result.current.projects.length

    act(() => {
      result.current.deleteProject(idToDelete)
    })

    expect(result.current.projects.length).toBe(initialCount - 1)
    expect(result.current.projects.find(p => p.id === idToDelete)).toBeUndefined()
  })

  test('filters projects by search query', () => {
    const { result } = renderHook(() => useProjects())

    act(() => {
      result.current.setSearchQuery('Horizon')
    })

    expect(result.current.filteredProjects.length).toBeGreaterThan(0)
    expect(result.current.filteredProjects[0].title).toContain('Horizon')
  })

  test('returns empty array when no search matches', () => {
    const { result } = renderHook(() => useProjects())

    act(() => {
      result.current.setSearchQuery('xxxxxxxxxnonexistent')
    })

    expect(result.current.filteredProjects.length).toBe(0)
  })

  test('filters by category', () => {
    const { result } = renderHook(() => useProjects())

    act(() => {
      result.current.setActiveCategory('Branding')
    })

    result.current.filteredProjects.forEach(p => {
      expect(p.category).toBe('Branding')
    })
  })

  test('All category returns all projects', () => {
    const { result } = renderHook(() => useProjects())

    act(() => {
      result.current.setActiveCategory('All')
    })

    expect(result.current.filteredProjects.length).toBe(result.current.projects.length)
  })

  test('categories list includes All', () => {
    const { result } = renderHook(() => useProjects())
    expect(result.current.categories[0]).toBe('All')
  })
})