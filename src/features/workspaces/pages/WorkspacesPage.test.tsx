import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { WorkspacesPage } from './WorkspacesPage'

describe('WorkspacesPage', () => {
  it('renders the exact default workspace titles', () => {
    render(<MemoryRouter><WorkspacesPage /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Your Workspaces' })).toBeInTheDocument()
    expect(screen.getByText('Product Team')).toBeInTheDocument()
    expect(screen.getByText('Design Team')).toBeInTheDocument()
    expect(screen.getByText('Research')).toBeInTheDocument()
    expect(screen.getByText('Marketing Team')).toBeInTheDocument()
    expect(screen.getByText('meet')).toBeInTheDocument()
  })
})
