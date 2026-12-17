import * as Dialog from '@radix-ui/react-dialog'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import type { Workspace, WorkspaceColor } from '../types/workspace.types'

const schema = z.object({
  name: z.string().trim().min(1, 'Workspace name is required'),
  description: z.string(),
  icon: z.string().trim().min(1, 'Icon initials are required').max(2, 'Use at most 2 characters'),
  color: z.enum(['mint', 'blue', 'green', 'amber', 'lavender']),
  visibility: z.enum(['Private', 'Public']),
  inviteMembers: z.string(),
})

type FormValues = z.infer<typeof schema>

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  workspace?: Workspace
  onSubmit: (workspace: Workspace) => void
}

export function CreateWorkspaceModal({ open, onOpenChange, workspace, onSubmit }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: workspace ? {
      name: workspace.name,
      description: workspace.description,
      icon: workspace.initials,
      color: workspace.color,
      visibility: workspace.visibility,
      inviteMembers: '',
    } : { name: '', description: '', icon: '', color: 'mint', visibility: 'Private', inviteMembers: '' },
  })

  const submit = (values: FormValues) => {
    onSubmit({
      id: workspace?.id ?? `workspace-${Date.now()}`,
      name: values.name,
      initials: values.icon.toUpperCase(),
      description: values.description || 'No description added yet.',
      members: workspace?.members ?? (values.inviteMembers ? values.inviteMembers.split(',').filter(Boolean).length + 1 : 1),
      overflow: workspace?.overflow ?? 0,
      activity: workspace?.activity ?? 'Active just now',
      activityMinutes: workspace?.activityMinutes ?? 0,
      createdAt: workspace?.createdAt ?? new Date().toISOString(),
      color: values.color as WorkspaceColor,
      visibility: values.visibility,
      bookmarked: workspace?.bookmarked ?? false,
      archived: workspace?.archived ?? false,
    })
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="workspace-modal">
          <div className="modal-header">
            <div><Dialog.Title>{workspace ? 'Edit workspace' : 'Create workspace'}</Dialog.Title><Dialog.Description>{workspace ? 'Update your workspace details.' : 'Add a new workspace for your team.'}</Dialog.Description></div>
            <Dialog.Close asChild><button className="modal-close" type="button" aria-label="Close"><X size={18} /></button></Dialog.Close>
          </div>
          <form onSubmit={handleSubmit(submit)} className="workspace-form">
            <label>Workspace name<input {...register('name')} placeholder="e.g. Engineering" /></label>
            {errors.name && <span className="form-error">{errors.name.message}</span>}
            <label>Description<textarea {...register('description')} placeholder="Describe this workspace" rows={3} /></label>
            <div className="form-grid">
              <label>Workspace icon<input {...register('icon')} placeholder="EN" /></label>
              <label>Workspace color<select {...register('color')}><option value="mint">Mint</option><option value="blue">Blue</option><option value="green">Green</option><option value="amber">Amber</option><option value="lavender">Lavender</option></select></label>
            </div>
            {errors.icon && <span className="form-error">{errors.icon.message}</span>}
            <label>Visibility<select {...register('visibility')}><option>Private</option><option>Public</option></select></label>
            <label>Invite members<input {...register('inviteMembers')} placeholder="email@example.com, another@example.com" /></label>
            <div className="modal-actions"><Dialog.Close asChild><button type="button" className="secondary-button">Cancel</button></Dialog.Close><button type="submit" className="primary-button">{workspace ? 'Save changes' : 'Create workspace'}</button></div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
