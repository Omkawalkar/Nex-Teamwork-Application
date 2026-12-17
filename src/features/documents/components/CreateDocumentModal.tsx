import * as Dialog from '@radix-ui/react-dialog'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import type { DocumentType, WorkspaceDocument } from '../../team-workspace/types/teamWorkspace.types'

const schema = z.object({
  name: z.string().trim().min(1, 'Document name is required'),
  type: z.enum(['General Document', 'Presentation', 'Research', 'Meeting Notes', 'Project Report']),
  description: z.string(),
  visibility: z.enum(['private', 'team']),
  createdBy: z.string().trim().min(1, 'Creator is required'),
})

type FormValues = z.infer<typeof schema>

interface Props { open: boolean; onOpenChange: (open: boolean) => void; onCreate: (document: WorkspaceDocument) => void }

export function CreateDocumentModal({ open, onOpenChange, onCreate }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', type: 'General Document', description: '', visibility: 'team', createdBy: 'Alex Morgan' },
  })

  const submit = (values: FormValues) => {
    onCreate({ id: `document-${Date.now()}`, name: values.name, description: values.description, type: values.type as DocumentType, visibility: values.visibility, createdBy: values.createdBy, createdAt: new Date().toISOString(), saved: false })
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="team-modal">
        <div className="modal-header"><div><Dialog.Title>New Document</Dialog.Title><Dialog.Description>Create a document for your workspace.</Dialog.Description></div><Dialog.Close asChild><button type="button" className="modal-close" aria-label="Close dialog"><X size={18} /></button></Dialog.Close></div>
        <form className="team-form" onSubmit={handleSubmit(submit)}>
          <label>Document Name<input {...register('name')} placeholder="e.g. Product Brief" />{errors.name && <small className="form-error">{errors.name.message}</small>}</label>
          <label>Document Type<select {...register('type')}><option>General Document</option><option>Presentation</option><option>Research</option><option>Meeting Notes</option><option>Project Report</option></select></label>
          <label>Description<textarea rows={3} {...register('description')} placeholder="What is this document about?" /></label>
          <div className="form-grid"><label>Visibility<select {...register('visibility')}><option value="team">Team</option><option value="private">Private</option></select></label><label>Created By<input {...register('createdBy')} /></label></div>
          <div className="modal-actions"><Dialog.Close asChild><button type="button" className="secondary-button">Cancel</button></Dialog.Close><button className="primary-button" type="submit">Create Document</button></div>
        </form>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  )
}
