import { useEffect, useState } from 'react'
import type { EditorDocument, SaveStatus } from '../types/document.types'
import { documentService } from '../services/documentService'

export function useDocumentAutoSave(document: EditorDocument, delay = 1400) {
  const [status, setStatus] = useState<SaveStatus>('saved')
  const [lastSavedAt, setLastSavedAt] = useState(document.updatedAt)

  useEffect(() => {
    setStatus('unsaved')
    const timer = window.setTimeout(() => {
      setStatus('saving')
      try {
        const updated = { ...document, updatedAt: new Date().toISOString() }
        documentService.saveDocument(updated)
        setLastSavedAt(updated.updatedAt)
        setStatus('saved')
      } catch (error) {
        console.error('Unable to auto-save document', error)
        setStatus('failed')
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [document, delay])

  const saveNow = () => {
    setStatus('saving')
    try {
      const updated = { ...document, updatedAt: new Date().toISOString() }
      documentService.saveDocument(updated)
      setLastSavedAt(updated.updatedAt)
      setStatus('saved')
      return true
    } catch (error) {
      console.error('Unable to save document', error)
      setStatus('failed')
      return false
    }
  }

  return { status, lastSavedAt, saveNow }
}
