import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { ChatSidebar } from '../../chat/components/ChatSidebar'
import { TeamWorkspacePage } from './TeamWorkspacePage'

function CurrentPath() {
  const { pathname } = useLocation()
  return <output data-testid="current-path">{pathname}</output>
}

describe('TeamWorkspacePage', () => {
  it('renders the supplied chat and six team profiles', () => {
    render(
      <MemoryRouter initialEntries={['/workspaces/product-team']}>
        <Routes><Route path="/workspaces/:workspaceId" element={<><ChatSidebar workspaceName="Product Team" collapsed={false} /><TeamWorkspacePage workspaceName="Product Team" /><CurrentPath /></>} /></Routes>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Team Workspace' })).toBeInTheDocument()
    expect(screen.getByText("Can we review the latest research before tomorrow's meeting?")).toBeInTheDocument()
    expect(screen.getByText("Great. Let's finalize everything before the meeting. 😊")).toBeInTheDocument()
    expect(document.querySelectorAll('.team-member-card')).toHaveLength(6)
    expect(screen.getByText('Technical Notes.pdf')).toBeInTheDocument()
  })

  it('opens the selected member document when their card is clicked', () => {
    render(
      <MemoryRouter initialEntries={['/workspaces/product-team']}>
        <Routes>
          <Route path="/workspaces/:workspaceId" element={<><TeamWorkspacePage workspaceName="Product Team" /><CurrentPath /></>} />
          <Route path="/workspaces/:workspaceId/members/:memberId/documents/:documentId" element={<CurrentPath />} />
        </Routes>
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('button', { name: "Open Sarah Chen's document" }))
    expect(screen.getByTestId('current-path')).toHaveTextContent('/workspaces/product-team/members/sarah/documents/team-document')
  })

  it('sends a chat message when Enter is pressed', () => {
    render(<ChatSidebar workspaceName="Product Team" collapsed={false} />)
    const composer = screen.getByPlaceholderText('Write a message...')

    fireEvent.change(composer, { target: { value: 'Ship the update today' } })
    fireEvent.keyDown(composer, { key: 'Enter', code: 'Enter', shiftKey: false })

    expect(screen.getByText('Ship the update today')).toBeInTheDocument()
  })
})
