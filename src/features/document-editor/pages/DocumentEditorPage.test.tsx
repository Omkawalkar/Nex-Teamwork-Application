import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { DocumentEditorPage } from './DocumentEditorPage'

describe('DocumentEditorPage', () => {
  beforeEach(() => window.localStorage.clear())

  it('loads the selected member document and editable TipTap canvas', async () => {
    render(
      <MemoryRouter initialEntries={['/workspaces/product-team/members/sarah/documents/team-document']}>
        <Routes><Route path="/workspaces/:workspaceId/members/:memberId/documents/:documentId" element={<DocumentEditorPage />} /></Routes>
      </MemoryRouter>,
    )

    expect(await screen.findByRole('heading', { name: 'Sarah Chen workspace' })).toBeInTheDocument()
    expect(document.querySelector('.document-header-details span')?.textContent).toContain('Sarah Chen')
    expect(document.querySelector('[contenteditable="true"]')).toBeInTheDocument()
  })

  it('switches ribbon tabs and applies formatting commands', async () => {
    render(
      <MemoryRouter initialEntries={['/workspaces/product-team/members/alex/documents/team-document']}>
        <Routes><Route path="/workspaces/:workspaceId/members/:memberId/documents/:documentId" element={<DocumentEditorPage />} /></Routes>
      </MemoryRouter>,
    )

    fireEvent.click(await screen.findByRole('tab', { name: 'Insert' }))
    expect(screen.getByRole('button', { name: /Horizontal line/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: 'Home' }))
    expect(screen.getByRole('button', { name: 'Bold' })).toBeInTheDocument()
    fireEvent.change(screen.getByRole('combobox', { name: 'Text style' }), { target: { value: 'Heading 2' } })
    expect(await screen.findByRole('heading', { name: 'Alex Morgan workspace', level: 2 })).toBeInTheDocument()
  })
})
