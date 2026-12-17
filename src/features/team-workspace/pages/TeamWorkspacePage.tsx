import { useState } from 'react'
import * as AlertDialog from '@radix-ui/react-alert-dialog'
import * as Dialog from '@radix-ui/react-dialog'
import { toast } from 'sonner'
import { useNavigate, useParams } from 'react-router-dom'
import { CreateDocumentModal } from '../../documents/components/CreateDocumentModal'
import { InviteMemberModal, type InviteValues } from '../components/InviteMemberModal'
import { TeamMemberGrid } from '../components/TeamMemberGrid'
import { TeamMembersSection } from '../components/TeamMembersSection'
import { TeamWorkspaceHeader } from '../components/TeamWorkspaceHeader'
import { WorkspaceResources } from '../components/WorkspaceResources'
import { WorkspaceToolbar, type WorkspaceTool } from '../components/WorkspaceToolbar'
import { useTeamWorkspaceStore } from '../store/teamWorkspaceStore'
import type { TeamMember, WorkspaceDocument } from '../types/teamWorkspace.types'

interface Props { workspaceName: string }

export function TeamWorkspacePage({ workspaceName }: Props) {
  const navigate = useNavigate()
  const { workspaceId = '' } = useParams()
  const members = useTeamWorkspaceStore((state) => state.members)
  const documents = useTeamWorkspaceStore((state) => state.documents)
  const addMember = useTeamWorkspaceStore((state) => state.addMember)
  const updateMember = useTeamWorkspaceStore((state) => state.updateMember)
  const removeMember = useTeamWorkspaceStore((state) => state.removeMember)
  const addDocument = useTeamWorkspaceStore((state) => state.addDocument)
  const toggleSaved = useTeamWorkspaceStore((state) => state.toggleSaved)
  const [selectedTool, setSelectedTool] = useState<WorkspaceTool | null>(null)
  const [documentModalOpen, setDocumentModalOpen] = useState(false)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [addingMember, setAddingMember] = useState(false)
  const [memberToRemove, setMemberToRemove] = useState<TeamMember>()
  const [profileMember, setProfileMember] = useState<TeamMember>()

  const handleInvitation = (values: InviteValues) => {
    if (addingMember) {
      addMember({
        id: `member-${Date.now()}`,
        name: values.fullName,
        email: values.email,
        avatar: `https://i.pravatar.cc/100?u=${encodeURIComponent(values.email)}`,
        role: values.role,
        designation: values.role === 'Admin' ? 'Workspace Admin' : values.role === 'Guest' ? 'Guest Collaborator' : 'Team Member',
        status: 'offline',
        description: values.message || 'Recently added to the workspace.',
      })
      toast.success(`${values.fullName} added to the team`)
    } else {
      toast.success(`Invitation sent to ${values.email}`)
    }
    setAddingMember(false)
  }

  const handleCreateDocument = (document: WorkspaceDocument) => {
    addDocument(document)
    toast.success('Document created')
    setSelectedTool(document.type === 'Presentation' ? 'PPT' : document.type === 'Research' ? 'Research' : null)
  }

  const changeRole = (member: TeamMember) => {
    const role = member.role === 'Admin' ? 'Member' : 'Admin'
    updateMember({ ...member, role })
    toast.success(`${member.name}'s role changed to ${role}`)
  }

  return (
    <div className="team-workspace-content">
      <TeamWorkspaceHeader workspaceName={workspaceName} />
      <WorkspaceToolbar selected={selectedTool} onSelect={setSelectedTool} onNewDocument={() => setDocumentModalOpen(true)} />
      {selectedTool && <WorkspaceResources tool={selectedTool} documents={documents} onSave={toggleSaved} />}
      <TeamMembersSection
        onInvite={() => { setAddingMember(false); setInviteOpen(true) }}
        onAdd={() => { setAddingMember(true); setInviteOpen(true) }}
      />
      <TeamMemberGrid
        members={members}
        onOpenEditor={(member) => navigate(`/workspaces/${workspaceId}/members/${member.id}/documents/team-document`)}
        onProfile={setProfileMember}
        onMessage={(member) => toast.success(`Direct message opened with ${member.name}`)}
        onActivity={(member) => toast.info(`Recent activity for ${member.name}`)}
        onEdit={changeRole}
        onRemove={setMemberToRemove}
      />
      <CreateDocumentModal open={documentModalOpen} onOpenChange={setDocumentModalOpen} onCreate={handleCreateDocument} />
      <InviteMemberModal open={inviteOpen} onOpenChange={setInviteOpen} onSubmit={handleInvitation} />
      <AlertDialog.Root open={Boolean(memberToRemove)} onOpenChange={(open) => !open && setMemberToRemove(undefined)}>
        <AlertDialog.Portal><AlertDialog.Overlay className="modal-overlay" /><AlertDialog.Content className="confirm-dialog">
          <AlertDialog.Title>Remove team member?</AlertDialog.Title>
          <AlertDialog.Description>Remove {memberToRemove?.name} from this workspace? They will lose access to shared content.</AlertDialog.Description>
          <div className="modal-actions"><AlertDialog.Cancel asChild><button type="button" className="secondary-button">Cancel</button></AlertDialog.Cancel><AlertDialog.Action asChild><button type="button" className="delete-button" onClick={() => { if (memberToRemove) { removeMember(memberToRemove.id); toast.success(`${memberToRemove.name} removed`); setMemberToRemove(undefined) } }}>Remove Member</button></AlertDialog.Action></div>
        </AlertDialog.Content></AlertDialog.Portal>
      </AlertDialog.Root>
      <Dialog.Root open={Boolean(profileMember)} onOpenChange={(open) => !open && setProfileMember(undefined)}>
        <Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="member-profile-dialog">
          {profileMember && <><Dialog.Close asChild><button type="button" className="modal-close profile-close" aria-label="Close profile">×</button></Dialog.Close><img src={profileMember.avatar} alt="" /><span className={`presence-badge status-${profileMember.status}`}><span />{profileMember.status}</span><Dialog.Title>{profileMember.name}</Dialog.Title><Dialog.Description>{profileMember.designation} · {profileMember.role}</Dialog.Description><p>{profileMember.description}</p><a href={`mailto:${profileMember.email}`}>{profileMember.email}</a></>}
        </Dialog.Content></Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
