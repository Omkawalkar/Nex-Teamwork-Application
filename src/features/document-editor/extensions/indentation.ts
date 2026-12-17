import { Extension } from '@tiptap/core'

export const Indentation = Extension.create({
  name: 'indentation',

  addGlobalAttributes() {
    return [{
      types: ['paragraph', 'heading'],
      attributes: {
        indentLevel: {
          default: 0,
          parseHTML: (element) => Number.parseInt(element.style.marginLeft || '0', 10) / 24 || 0,
          renderHTML: (attributes) => attributes.indentLevel ? { style: `margin-left: ${Number(attributes.indentLevel) * 24}px` } : {},
        },
      },
    }]
  },
})
