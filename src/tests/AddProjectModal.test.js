import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import AddProjectModal from '../components/AddProjectModal'

const defaultProps = {
  isOpen: true,
  onClose: jest.fn(),
  onAdd: jest.fn(),
}

describe('AddProjectModal component', () => {
  beforeEach(() => jest.clearAllMocks())

  test('renders when open', () => {
    render(<AddProjectModal {...defaultProps} />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  test('does not render when closed', () => {
    render(<AddProjectModal {...defaultProps} isOpen={false} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  test('shows validation error when title is empty', async () => {
    render(<AddProjectModal {...defaultProps} />)
    fireEvent.click(screen.getByText('Add Project'))
    expect(await screen.findByText(/title is required/i)).toBeInTheDocument()
  })

  test('shows validation error when category not selected', async () => {
    render(<AddProjectModal {...defaultProps} />)
    fireEvent.change(screen.getByLabelText(/project title/i), { target: { value: 'My Project' } })
    fireEvent.click(screen.getByText('Add Project'))
    expect(await screen.findByText(/pick a category/i)).toBeInTheDocument()
  })

  test('calls onAdd with correct data when form is valid', async () => {
    render(<AddProjectModal {...defaultProps} />)

    fireEvent.change(screen.getByLabelText(/project title/i), { target: { value: 'New Work' } })
    fireEvent.change(screen.getByLabelText(/category/i), { target: { value: 'Branding' } })
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'This is a detailed description of my project.' } })
    fireEvent.change(screen.getByLabelText(/tags/i), { target: { value: 'Logo, Print' } })

    fireEvent.click(screen.getByText('Add Project'))

    await waitFor(() => {
      expect(defaultProps.onAdd).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'New Work',
          category: 'Branding',
          tags: ['Logo', 'Print'],
        })
      )
    })
  })

  test('calls onClose when Cancel is clicked', () => {
    render(<AddProjectModal {...defaultProps} />)
    fireEvent.click(screen.getByText('Cancel'))
    expect(defaultProps.onClose).toHaveBeenCalled()
  })

  test('calls onClose when X button is clicked', () => {
    render(<AddProjectModal {...defaultProps} />)
    fireEvent.click(screen.getByLabelText(/close modal/i))
    expect(defaultProps.onClose).toHaveBeenCalled()
  })
})