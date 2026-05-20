'use client'

import { useRouter } from 'next/navigation'
import { CURRENT_USER } from '@/lib/mock-data'
import { LogOut, Menu } from 'lucide-react'

const ROLE_LABELS: Record<string, string> = {
  admin: 'Admin',
  manager: 'Manager',
  viewer: 'Viewer',
}

interface TopbarProps {
  onMenuClick: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const router = useRouter()
  const initials = CURRENT_USER.full_name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <header
      className="flex items-center flex-shrink-0"
      style={{
        height: 56,
        background: 'var(--cb-bg)',
        borderBottom: '0.5px solid var(--cb-border)',
        padding: '0 24px',
      }}
    >
      <button
        onClick={onMenuClick}
        className="lg:hidden mr-3"
        style={{ color: 'var(--cb-text-secondary)' }}
      >
        <Menu style={{ width: 18, height: 18 }} />
      </button>

      <div className="flex-1" />

      <div className="flex items-center" style={{ gap: 12 }}>
        {/* Avatar */}
        <div
          className="flex items-center justify-center flex-shrink-0"
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'var(--cb-accent-light)',
            color: 'var(--cb-accent-text)',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {initials}
        </div>

        {/* Name + email */}
        <div className="hidden sm:flex flex-col" style={{ gap: 1 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--cb-text)', lineHeight: 1.2 }}>
            {CURRENT_USER.full_name}
          </span>
          <span style={{ fontSize: 11, color: 'var(--cb-text-secondary)', lineHeight: 1.2 }}>
            {CURRENT_USER.email}
          </span>
        </div>

        {/* Role badge */}
        <span
          className="hidden sm:inline-flex items-center"
          style={{
            fontSize: 10,
            fontWeight: 500,
            padding: '2px 8px',
            borderRadius: 4,
            background: 'var(--cb-accent-light)',
            color: 'var(--cb-accent-text)',
            lineHeight: 1.6,
          }}
        >
          {ROLE_LABELS[CURRENT_USER.role]}
        </span>

        {/* Logout */}
        <button
          onClick={() => router.push('/login')}
          className="flex items-center"
          style={{
            gap: 6,
            fontSize: 12,
            color: 'var(--cb-text-secondary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 6,
            transition: 'color 120ms ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--cb-text)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--cb-text-secondary)')}
        >
          <LogOut style={{ width: 14, height: 14 }} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  )
}
