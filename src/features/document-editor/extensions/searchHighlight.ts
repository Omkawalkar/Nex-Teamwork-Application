import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'

interface SearchState {
  term: string
  decorations: DecorationSet
}

export const documentSearchKey = new PluginKey<SearchState>('nexDocumentSearch')

export const SearchHighlight = Extension.create({
  name: 'searchHighlight',

  addProseMirrorPlugins() {
    return [new Plugin<SearchState>({
      key: documentSearchKey,
      state: {
        init: () => ({ term: '', decorations: DecorationSet.empty }),
        apply(transaction, previous) {
          const term = transaction.getMeta(documentSearchKey) as string | undefined ?? previous.term
          if (!transaction.docChanged && term === previous.term) return previous
          const decorations: Decoration[] = []
          if (term) {
            const needle = term.toLocaleLowerCase()
            transaction.doc.descendants((node, position) => {
              if (!node.isText || !node.text) return
              const text = node.text.toLocaleLowerCase()
              let index = text.indexOf(needle)
              while (index >= 0) {
                decorations.push(Decoration.inline(position + index, position + index + needle.length, { class: 'document-search-match' }))
                index = text.indexOf(needle, index + needle.length)
              }
            })
          }
          return { term, decorations: DecorationSet.create(transaction.doc, decorations) }
        },
      },
      props: {
        decorations(state) {
          return documentSearchKey.getState(state)?.decorations ?? DecorationSet.empty
        },
      },
    })]
  },
})
