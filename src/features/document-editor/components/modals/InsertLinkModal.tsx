import { useState } from 'react'
import type { FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { z } from 'zod'
import { X } from 'lucide-react'

const linkSchema = z.string().url('Enter a valid URL (include https://)')

interface Props { open: boolean; onOpenChange: (open: boolean) => void; onInsert: (text: string, url: string) => void }

export function InsertLinkModal({ open, onOpenChange, onInsert }: Props) {
  const [text, setText] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = linkSchema.safeParse(url)
    if (!validation.success) { setError(validation.error.issues[0]?.message ?? 'Enter a valid URL'); return }
    onInsert(text.trim() || url, validation.data)
    setText('')
    setUrl('')
    setError('')
    onOpenChange(false)
  }

  return <Dialog.Root open={open} onOpenChange={onOpenChange}><Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="editor-modal">
    <div className="modal-header"><div><Dialog.Title>Insert link</Dialog.Title><Dialog.Description>Add a link to the selected text or insert a new link.</Dialog.Description></div><Dialog.Close asChild><button type="button" className="modal-close" aria-label="Close dialog"><X size={18} /></button></Dialog.Close></div>
    <form className="editor-modal-form" onSubmit={submit}><label>Link text<input value={text} onChange={(event) => setText(event.target.value)} placeholder="Link text" /></label><label>URL<input value={url} onChange={(event) => { setUrl(event.target.value); setError('') }} placeholder="https://example.com" />{error && <small className="form-error">{error}</small>}</label><div className="modal-actions"><Dialog.Close asChild><button type="button" className="secondary-button">Cancel</button></Dialog.Close><button type="submit" className="primary-button">Insert link</button></div></form>
  </Dialog.Content></Dialog.Portal></Dialog.Root>
}
