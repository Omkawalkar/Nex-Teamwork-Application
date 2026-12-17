import { jsPDF } from 'jspdf'
import type { EditorDocument } from '../types/document.types'
import type { TeamMember } from '../../team-workspace/types/teamWorkspace.types'

export function exportDocumentPdf(document: EditorDocument, member: TeamMember, html: string) {
  const pdf = new jsPDF({ format: 'a4', unit: 'mm' })
  pdf.setProperties({ title: document.title, author: member.name, subject: `${member.designation} workspace document` })
  pdf.setFont('times', 'bold')
  pdf.setFontSize(18)
  pdf.text(document.title, 20, 20)
  pdf.setFont('times', 'normal')
  pdf.setFontSize(9)
  pdf.setTextColor(107, 114, 128)
  pdf.text(`${member.name} · ${member.designation}`, 20, 27)
  pdf.setTextColor(17, 24, 39)

  const parsed = new DOMParser().parseFromString(html, 'text/html')
  const blocks = Array.from(parsed.body.children)
  let currentY = 36
  for (const block of blocks) {
    const tag = block.tagName.toLowerCase()
    const raw = block.textContent?.trim() ?? ''
    if (tag === 'table') {
      const rows = Array.from(block.querySelectorAll('tr')).map((row) =>
        Array.from(row.querySelectorAll('th,td')).map((cell) => cell.textContent?.trim() ?? '').join('   |   '),
      )
      for (const row of rows) {
        pdf.setFont('times', 'normal')
        pdf.setFontSize(10)
        const lines = pdf.splitTextToSize(row, 170)
        if (currentY + lines.length * 5 > 275) { pdf.addPage(); currentY = 20 }
        pdf.text(lines, 20, currentY)
        currentY += lines.length * 5 + 2
      }
      currentY += 4
      continue
    }
    if (tag === 'ul' || tag === 'ol') {
      Array.from(block.querySelectorAll(':scope > li')).forEach((item, index) => {
        const text = `${tag === 'ul' ? '•' : `${index + 1}.`}  ${item.textContent?.trim() ?? ''}`
        pdf.setFont('times', 'normal')
        pdf.setFontSize(11)
        const lines = pdf.splitTextToSize(text, 166)
        if (currentY + lines.length * 5 > 275) { pdf.addPage(); currentY = 20 }
        pdf.text(lines, 24, currentY)
        currentY += lines.length * 5 + 2
      })
      currentY += 3
      continue
    }
    const heading = /^h[1-3]$/.test(tag)
    const bullet = tag === 'li'
    const fontSize = tag === 'h1' ? 18 : tag === 'h2' ? 15 : tag === 'h3' ? 13 : 11
    const text = bullet ? `•  ${raw}` : raw
    pdf.setFont('times', heading || block.querySelector('strong,b') ? 'bold' : 'normal')
    pdf.setFontSize(fontSize)
    const lines = pdf.splitTextToSize(text, 170)
    if (currentY + lines.length * fontSize * 0.45 > 275) { pdf.addPage(); currentY = 20 }
    if (raw) pdf.text(lines, 20 + (bullet ? 4 : 0), currentY)
    currentY += (lines.length || 1) * fontSize * 0.45 + (heading ? 4 : 3)
  }

  const filename = `${member.name}-${document.title}`.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')
  pdf.save(`${filename}.pdf`)
}
