import { Link } from 'react-router-dom'

interface Props { className?: string }

export function NexBrand({ className = '' }: Props) {
  return (
    <Link to="/workspaces" className={`brand ${className}`} aria-label="Nex workspaces">
      <svg className="cube-logo" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 3 28 9.8v13.4L16 29 4 23.2V9.8L16 3Z" />
        <path d="m4 9.8 12 7 12-7M16 16.8V29M10 6.3l12 7M22 6.3l-12 7" />
      </svg>
      <span>Nex</span>
    </Link>
  )
}
