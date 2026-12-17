import * as Dialog from '@radix-ui/react-dialog'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'

const schema = z.object({
  fullName: z.string().trim().min(1, 'Enter a full name'),
  email: z.string().trim().email('Enter a valid email address'),
  role: z.enum(['Member', 'Admin', 'Guest']),
  team: z.string().trim().min(1, 'Enter a team'),
  message: z.string(),
})

export type InviteValues = z.infer<typeof schema>

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: InviteValues) => void
}

export function InviteMemberModal({ open, onOpenChange, onSubmit }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<InviteValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', role: 'Member', team: 'Product Team', message: '' },
  })

  const submit = (values: InviteValues) => {
    onSubmit(values)
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="team-modal">
        <div className="modal-header"><div><Dialog.Title>Invite a team member</Dialog.Title><Dialog.Description>They will receive an invitation to join this workspace.</Dialog.Description></div><Dialog.Close asChild><button type="button" className="modal-close" aria-label="Close dialog"><X size={18} /></button></Dialog.Close></div>
        <form className="team-form" onSubmit={handleSubmit(submit)}>
          <label>Full Name<input {...register('fullName')} placeholder="Full name" />{errors.fullName && <small className="form-error">{errors.fullName.message}</small>}</label>
          <label>Email Address<input type="email" {...register('email')} placeholder="name@example.com" />{errors.email && <small className="form-error">{errors.email.message}</small>}</label>
          <div className="form-grid"><label>Role<select {...register('role')}><option>Member</option><option>Admin</option><option>Guest</option></select></label><label>Team<input {...register('team')} /></label></div>
          <label>Optional message<textarea rows={3} {...register('message')} placeholder="Add a note to your invitation" /></label>
          <div className="modal-actions"><Dialog.Close asChild><button type="button" className="secondary-button">Cancel</button></Dialog.Close><button className="primary-button" type="submit">Send Invitation</button></div>
        </form>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  )
}
