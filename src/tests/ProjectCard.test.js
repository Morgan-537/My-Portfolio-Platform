import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import ProjectCard from '../components/ProjectCard'

const mockProject = {
  id: 1,
  title: 'Test Project',
  category: 'Web Design',
  description: 'A wonderful test project that does amazing things.',
  tags: ['React', 'UI/UX'],
  year: '2024',
  featured: false,
}

describe('ProjectCard component', () => {
  test('renders project title', () => {
    render(<ProjectCard project={mockProject} onDelete={jest.fn()} index={0} />)
    expect(screen.getByText('Test Project')).toBeInTheDocument()
  })

  test('renders project category', () => {
    render(<ProjectCard project={mockProject} onDelete={jest.fn()} index={0} />)
    expect(screen.getByText('Web Design')).toBeInTheDocument()
  })

  test('renders project description', () => {
    render(<ProjectCard project={mockProject} onDelete={jest.fn()} index={0} />)
    expect(screen.getByText(/wonderful test project/i)).toBeInTheDocument()
  })

  test('renders tags', () => {
    render(<ProjectCard project={mockProject} onDelete={jest.fn()} index={0} />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('UI/UX')).toBeInTheDocument()
  })

  test('renders year', () => {
    render(<ProjectCard project={mockProject} onDelete={jest.fn()} index={0} />)
    expect(screen.getByText('2024')).toBeInTheDocument()
  })

  test('does not show Featured badge when not featured', () => {
    render(<ProjectCard project={mockProject} onDelete={jest.fn()} index={0} />)
    expect(screen.queryByText('Featured')).not.toBeInTheDocument()
  })

  test('shows Featured badge when featured', () => {
    render(<ProjectCard project={{ ...mockProject, featured: true }} onDelete={jest.fn()} index={0} />)
    expect(screen.getByText('Featured')).toBeInTheDocument()
  })

  test('requires confirm before deleting', () => {
    const onDelete = jest.fn()
    render(<ProjectCard project={mockProject} onDelete={onDelete} index={0} />)
    const deleteBtn = screen.getByLabelText(/delete project/i)
    fireEvent.click(deleteBtn)
    expect(onDelete).not.toHaveBeenCalled()
    expect(screen.getByText('Sure?')).toBeInTheDocument()
  })

  test('calls onDelete after confirm', () => {
    const onDelete = jest.fn()
    render(<ProjectCard project={mockProject} onDelete={onDelete} index={0} />)
    fireEvent.click(screen.getByLabelText(/delete project/i))
    fireEvent.click(screen.getByText('Sure?'))
    expect(onDelete).toHaveBeenCalledWith(1)
  })
})