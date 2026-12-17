export type WorkspaceColor = 'mint' | 'blue' | 'green' | 'amber' | 'lavender'

export interface Workspace {
  id: string
  name: string
  initials: string
  description: string
  members: number
  overflow: number
  activity: string
  activityMinutes: number
  createdAt: string
  color: WorkspaceColor
  visibility: 'Private' | 'Public'
  bookmarked: boolean
  archived: boolean
}

export type WorkspaceSort = 'Last Active' | 'Recently Created' | 'Name A–Z' | 'Name Z–A' | 'Most Members'
