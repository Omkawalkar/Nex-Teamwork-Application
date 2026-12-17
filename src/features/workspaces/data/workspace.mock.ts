import type { Workspace } from '../types/workspace.types'

export const defaultWorkspaces: Workspace[] = [
  { id: 'product-team', name: 'Product Team', initials: 'PT', description: 'Product strategy, design, engineering and collaboration.', members: 5, overflow: 2, activity: 'Active 2 min ago', activityMinutes: 2, createdAt: '2026-10-01T10:00:00.000Z', color: 'mint', visibility: 'Private', bookmarked: true, archived: false },
  { id: 'design-team', name: 'Design Team', initials: 'DT', description: 'UI/UX design, branding and product experiences.', members: 8, overflow: 4, activity: 'Active 18 min ago', activityMinutes: 18, createdAt: '2026-09-18T10:00:00.000Z', color: 'blue', visibility: 'Private', bookmarked: false, archived: false },
  { id: 'research', name: 'Research', initials: 'RS', description: 'Research, insights and documentation.', members: 12, overflow: 9, activity: 'Active 1 hour ago', activityMinutes: 60, createdAt: '2026-08-12T10:00:00.000Z', color: 'green', visibility: 'Public', bookmarked: false, archived: false },
  { id: 'marketing-team', name: 'Marketing Team', initials: 'MT', description: 'Campaigns, content and marketing collaboration.', members: 6, overflow: 3, activity: 'Active yesterday', activityMinutes: 1440, createdAt: '2026-07-20T10:00:00.000Z', color: 'amber', visibility: 'Private', bookmarked: false, archived: false },
  { id: 'meet', name: 'meet', initials: 'ME', description: 'No description added yet.', members: 1, overflow: 0, activity: 'Active just now', activityMinutes: 0, createdAt: '2026-12-17T10:00:00.000Z', color: 'lavender', visibility: 'Private', bookmarked: false, archived: false },
]
