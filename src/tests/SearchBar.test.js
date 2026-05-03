import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import SearchBar from '../components/SearchBar'

const defaultProps = {
  searchQuery: '',
  onSearchChange: jest.fn(),
  categories: ['All', 'Branding', 'Web Design'],
  activeCategory: 'All',
  onCategoryChange: jest.fn(),
  resultCount: 6,
}

describe('SearchBar component', () => {
  beforeEach(() => jest.clearAllMocks())

  test('renders search input', () => {
    render(<SearchBar {...defaultProps} />)
    expect(screen.getByPlaceholderText(/search projects/i)).toBeInTheDocument()
  })

  test('calls onSearchChange when typing', () => {
    render(<SearchBar {...defaultProps} />)
    const input = screen.getByPlaceholderText(/search projects/i)
    fireEvent.change(input, { target: { value: 'React' } })
    expect(defaultProps.onSearchChange).toHaveBeenCalledWith('React')
  })

  test('renders all category buttons', () => {
    render(<SearchBar {...defaultProps} />)
    expect(screen.getByText('All')).toBeInTheDocument()
    expect(screen.getByText('Branding')).toBeInTheDocument()
    expect(screen.getByText('Web Design')).toBeInTheDocument()
  })

  test('calls onCategoryChange when filter clicked', () => {
    render(<SearchBar {...defaultProps} />)
    fireEvent.click(screen.getByText('Branding'))
    expect(defaultProps.onCategoryChange).toHaveBeenCalledWith('Branding')
  })

  test('shows result count', () => {
    render(<SearchBar {...defaultProps} />)
    expect(screen.getByText(/6 projects/i)).toBeInTheDocument()
  })

  test('shows clear button when query is set', () => {
    render(<SearchBar {...defaultProps} searchQuery="React" />)
    expect(screen.getByLabelText(/clear search/i)).toBeInTheDocument()
  })

  test('does not show clear button when query is empty', () => {
    render(<SearchBar {...defaultProps} searchQuery="" />)
    expect(screen.queryByLabelText(/clear search/i)).not.toBeInTheDocument()
  })

  test('clear button calls onSearchChange with empty string', () => {
    render(<SearchBar {...defaultProps} searchQuery="React" />)
    fireEvent.click(screen.getByLabelText(/clear search/i))
    expect(defaultProps.onSearchChange).toHaveBeenCalledWith('')
  })
})