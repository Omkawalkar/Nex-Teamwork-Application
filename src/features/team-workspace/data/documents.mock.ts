import type { WorkspaceDocument } from '../types/teamWorkspace.types'

export const initialDocuments: WorkspaceDocument[] = [
  { id: 'research-plan', name: 'Research Plan', description: 'Research topics and current findings.', type: 'Research', createdBy: 'Sarah Chen', createdAt: '2026-12-17T10:00:00.000Z', visibility: 'team', saved: true },
  { id: 'technical-notes', name: 'Technical Notes.pdf', description: 'Technical notes shared by David.', type: 'Project Report', createdBy: 'David Kumar', createdAt: '2026-12-17T10:36:00.000Z', visibility: 'team', saved: false },
  { id: 'meeting-deck', name: 'Product Review.pptx', description: 'Slides for the upcoming product review.', type: 'Presentation', createdBy: 'Alex Morgan', createdAt: '2026-12-16T15:15:00.000Z', visibility: 'team', saved: false },
  { id: 'meeting-notes', name: 'Weekly Meeting Notes', description: 'Notes and decisions from the weekly sync.', type: 'Meeting Notes', createdBy: 'Emily Stone', createdAt: '2026-12-16T12:00:00.000Z', visibility: 'private', saved: true },
]
