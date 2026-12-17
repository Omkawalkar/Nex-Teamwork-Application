import { useState } from 'react'
import { SmilePlus } from 'lucide-react'
import type { Reaction } from '../../team-workspace/types/teamWorkspace.types'

const emojis = ['👍', '❤️', '😊', '🎉', '👏', '🔥']

interface Props {
  reactions: Reaction[]
  onReact: (emoji: string) => void
}

export function MessageReactions({ reactions, onReact }: Props) {
  const [pickerOpen, setPickerOpen] = useState(false)
  return (
    <div className="reaction-row">
      {reactions.map((reaction) => (
        <button key={reaction.emoji} type="button" className={`reaction-chip ${reaction.reacted ? 'reacted' : ''}`} onClick={() => onReact(reaction.emoji)} aria-label={`React ${reaction.emoji}`}>
          <span>{reaction.emoji}</span>{reaction.count > 0 && <small>{reaction.count}</small>}
        </button>
      ))}
      <div className="reaction-picker-wrap">
        <button type="button" className="reaction-add" aria-label="Add reaction" onClick={() => setPickerOpen(!pickerOpen)}><SmilePlus size={14} /></button>
        {pickerOpen && <div className="reaction-picker">{emojis.map((emoji) => <button key={emoji} type="button" onClick={() => { onReact(emoji); setPickerOpen(false) }}>{emoji}</button>)}</div>}
      </div>
    </div>
  )
}
