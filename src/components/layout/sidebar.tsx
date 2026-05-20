'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { CURRENT_USER } from '@/lib/mock-data'
import {
  LayoutDashboard,
  FileText,
  CheckSquare,
  Settings,
  ShieldCheck,
  X,
  Lightbulb,
} from 'lucide-react'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/contracts', label: 'Contracts', icon: FileText },
  { href: '/approvals', label: 'Approvals', icon: CheckSquare },
  { href: '/settings', label: 'Settings', icon: Settings },
]

const ADMIN_NAV_ITEMS = [
  { href: '/admin', label: 'Admin', icon: ShieldCheck },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()

  const allItems = CURRENT_USER.role === 'admin'
    ? [...NAV_ITEMS, ...ADMIN_NAV_ITEMS]
    : NAV_ITEMS

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 h-full z-30 flex flex-col transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        style={{
          width: 200,
          background: 'var(--cb-bg-secondary)',
          borderRight: '0.5px solid var(--cb-border)',
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-2 px-4"
          style={{ height: 56, borderBottom: '0.5px solid var(--cb-border)' }}
        >
          <Lightbulb
            style={{ width: 20, height: 20, color: 'var(--cb-accent)', flexShrink: 0 }}
          />
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--cb-text)',
              letterSpacing: '-0.01em',
            }}
          >
            ContractBeacon
          </span>
          <button
            onClick={onClose}
            className="lg:hidden ml-auto p-1"
            style={{ color: 'var(--cb-text-tertiary)' }}
          >
            <X style={{ width: 14, height: 14 }} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-0 py-3 overflow-y-auto">
          {allItems.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href ||
              (href !== '/dashboard' && pathname.startsWith(href))

            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className="flex items-center"
                style={{
                  gap: 10,
                  padding: '10px 16px',
                  fontSize: 13,
                  fontWeight: active ? 500 : 400,
                  color: active ? 'var(--cb-accent)' : 'var(--cb-text-secondary)',
                  background: active ? 'var(--cb-bg)' : 'transparent',
                  borderRight: active ? '2.5px solid var(--cb-accent)' : '2.5px solid transparent',
                  marginBottom: 2,
                  textDecoration: 'none',
                  transition: 'background 120ms ease, color 120ms ease',
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = 'var(--cb-bg-tertiary)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                <Icon
                  style={{
                    width: 16,
                    height: 16,
                    flexShrink: 0,
                    color: active ? 'var(--cb-accent)' : 'var(--cb-text-tertiary)',
                  }}
                />
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
