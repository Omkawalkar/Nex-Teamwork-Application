interface Props {
  workspaceName: string
}

export function TeamWorkspaceHeader({ workspaceName }: Props) {
  return (
    <div className="team-page-heading">
      <div><h1>Team Workspace</h1><p className="workspace-context">{workspaceName}</p></div>
    </div>
  )
}
