import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useTeamWorkspaceStore } from '../../team-workspace/store/teamWorkspaceStore'
import { documentService } from '../services/documentService'

export function useDocument() {
  const { workspaceId = '', memberId = '', documentId = 'team-document' } = useParams()
  const members = useTeamWorkspaceStore((state) => state.members)
  const member = members.find((item) => item.id === memberId)
  const document = useMemo(
    () => member ? documentService.getDocument(workspaceId, memberId, documentId, member.name) : undefined,
    [workspaceId, memberId, documentId, member],
  )

  return { member, document, workspaceId, memberId, documentId }
}
