import { beforeEach, describe, expect, it } from 'vitest'
import { documentStorageService } from './documentStorageService'

describe('documentStorageService', () => {
  beforeEach(() => window.localStorage.clear())

  it('keeps the same document id separate for different members', () => {
    const alex = documentStorageService.get('product-team', 'alex', 'team-document', 'Alex Morgan')
    const sarah = documentStorageService.get('product-team', 'sarah', 'team-document', 'Sarah Chen')
    alex.content = { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Alex draft' }] }] }
    documentStorageService.save(alex)
    documentStorageService.save(sarah)

    expect(documentStorageService.get('product-team', 'alex', 'team-document', 'Alex Morgan').content).toEqual(alex.content)
    expect(documentStorageService.get('product-team', 'sarah', 'team-document', 'Sarah Chen').content).not.toEqual(alex.content)
  })
})
