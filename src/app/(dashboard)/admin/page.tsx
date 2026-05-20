'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { MOCK_USERS, MOCK_AUDIT_ENTRIES, getUserById } from '@/lib/mock-data'
import type { User, UserRole } from '@/types'
import { RoleBadge, UserStatusBadge } from '@/components/contracts/status-badge'
import { Search } from 'lucide-react'

const ACTION_LABELS: Record<string, string> = {
  'contract.created': 'Created Contract',
  'contract.updated': 'Updated Contract',
  'contract.status_changed': 'Changed Status',
  'contract.terminated': 'Terminated Contract',
  'approval.submitted': 'Submitted Approval',
  'approval.reviewed': 'Reviewed Approval',
  'document.uploaded': 'Uploaded Document',
  'user.registered': 'User Registered',
}

const PAGE_SIZE = 8

const thStyle: React.CSSProperties = {
  fontSize: 11, fontWeight: 400, color: 'var(--cb-text-tertiary)',
  textTransform: 'uppercase', letterSpacing: '0.5px',
  padding: '8px 12px', borderBottom: '0.5px solid var(--cb-border)',
  textAlign: 'left', whiteSpace: 'nowrap',
}

const tdStyle: React.CSSProperties = {
  fontSize: 13, color: 'var(--cb-text)',
  padding: '12px', borderBottom: '0.5px solid var(--cb-border)',
}

const selectStyle: React.CSSProperties = {
  height: 32, background: 'var(--cb-bg)',
  border: '1px solid var(--cb-border)', borderRadius: 6,
  padding: '0 24px 0 8px', fontSize: 12,
  color: 'var(--cb-text)', outline: 'none',
  cursor: 'pointer', appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%239B9B9B' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 6px center',
  fontFamily: 'inherit',
}

const inputStyle: React.CSSProperties = {
  height: 36, background: 'var(--cb-bg)',
  border: '1px solid var(--cb-border)', borderRadius: 'var(--cb-radius)',
  padding: '0 12px', fontSize: 13,
  color: 'var(--cb-text)', outline: 'none', fontFamily: 'inherit',
}

function ConfirmDialog({ open, onClose, title, description, confirmLabel, confirmDanger, onConfirm }: {
  open: boolean; onClose: () => void; title: string; description: React.ReactNode
  confirmLabel: string; confirmDanger?: boolean; onConfirm: () => void
}) {
  if (!open) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} onClick={onClose} />
      <div style={{ position: 'relative', background: 'var(--cb-bg)', borderRadius: 'var(--cb-radius-lg)', padding: 24, width: 400, maxWidth: '90vw', zIndex: 1, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 8 }}>{title}</p>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginBottom: 24, lineHeight: 1.5 }}>{description}</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button onClick={onClose} style={{ padding: '8px 14px', borderRadius: 'var(--cb-radius)', border: '1px solid var(--cb-border-hover)', background: 'transparent', fontSize: 13, color: 'var(--cb-text)', cursor: 'pointer' }}>
            Cancel
          </button>
          <button onClick={onConfirm} style={{ padding: '8px 14px', borderRadius: 'var(--cb-radius)', border: confirmDanger ? '1px solid #E24B4A' : 'none', background: confirmDanger ? 'transparent' : 'var(--cb-accent)', color: confirmDanger ? '#A32D2D' : '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'audit'>('users')
  const [users, setUsers] = useState(MOCK_USERS)
  const [confirmUser, setConfirmUser] = useState<User | null>(null)
  const [confirmAction, setConfirmAction] = useState<'activate' | 'deactivate' | null>(null)
  const [actionFilter, setActionFilter] = useState('all')
  const [auditSearch, setAuditSearch] = useState('')
  const [auditPage, setAuditPage] = useState(1)

  const changeRole = (userId: string, role: UserRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)))
    toast.success('Role updated.')
  }

  const confirmToggle = () => {
    if (!confirmUser || !confirmAction) return
    setUsers((prev) => prev.map((u) => u.id === confirmUser.id ? { ...u, status: confirmAction === 'activate' ? 'active' : 'inactive' } : u))
    toast.success(`${confirmUser.full_name} ${confirmAction === 'activate' ? 'activated' : 'deactivated'}.`)
    setConfirmUser(null); setConfirmAction(null)
  }

  const sortedAudit = [...MOCK_AUDIT_ENTRIES].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  const filteredAudit = sortedAudit.filter((e) => {
    const matchesAction = actionFilter === 'all' || e.action === actionFilter
    if (!auditSearch.trim()) return matchesAction
    const q = auditSearch.toLowerCase()
    const user = getUserById(e.user_id)
    return matchesAction && (
      user?.full_name.toLowerCase().includes(q) ||
      e.action.toLowerCase().includes(q) ||
      (e.metadata?.title ?? '').toLowerCase().includes(q) ||
      (e.metadata?.contract_title ?? '').toLowerCase().includes(q)
    )
  })
  const totalPages = Math.max(1, Math.ceil(filteredAudit.length / PAGE_SIZE))
  const pagedAudit = filteredAudit.slice((auditPage - 1) * PAGE_SIZE, auditPage * PAGE_SIZE)
  const uniqueActions = [...new Set(MOCK_AUDIT_ENTRIES.map((e) => e.action))]

  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding: '8px 16px', fontSize: 13, fontWeight: active ? 500 : 400,
    color: active ? 'var(--cb-accent)' : 'var(--cb-text-secondary)',
    background: 'transparent', border: 'none',
    borderBottom: active ? '2px solid var(--cb-accent)' : '2px solid transparent',
    cursor: 'pointer', marginBottom: -1,
  })

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>Admin</h1>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>Manage users and review system activity.</p>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '0.5px solid var(--cb-border)', marginBottom: 24, display: 'flex' }}>
        <button style={tabStyle(activeTab === 'users')} onClick={() => setActiveTab('users')}>Users</button>
        <button style={tabStyle(activeTab === 'audit')} onClick={() => setActiveTab('audit')}>Audit Log</button>
      </div>

      {activeTab === 'users' && (
        <div style={{ background: 'var(--cb-bg)', border: '0.5px solid var(--cb-border)', borderRadius: 'var(--cb-radius-lg)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Name', 'Email', 'Role', 'Status', 'Joined', ''].map((h) => (
                  <th key={h} style={thStyle}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--cb-bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                >
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--cb-accent-light)', color: 'var(--cb-accent-text)', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {user.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <span style={{ fontWeight: 500 }}>{user.full_name}</span>
                    </div>
                  </td>
                  <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)', fontSize: 12 }}>{user.email}</td>
                  <td style={tdStyle}>
                    <select
                      value={user.role}
                      onChange={(e) => changeRole(user.id, e.target.value as UserRole)}
                      disabled={user.id === 'u1'}
                      style={{ ...selectStyle, opacity: user.id === 'u1' ? 0.5 : 1 }}
                    >
                      <option value="admin">Admin</option>
                      <option value="manager">Manager</option>
                      <option value="viewer">Viewer</option>
                    </select>
                  </td>
                  <td style={tdStyle}><UserStatusBadge status={user.status} /></td>
                  <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)', fontSize: 12 }}>
                    {format(new Date(user.created_at), 'MMM d, yyyy')}
                  </td>
                  <td style={tdStyle}>
                    {user.id !== 'u1' && (
                      <button
                        onClick={() => { setConfirmUser(user); setConfirmAction(user.status === 'active' ? 'deactivate' : 'activate') }}
                        style={{
                          padding: '4px 10px', borderRadius: 'var(--cb-radius)', fontSize: 12, cursor: 'pointer',
                          border: user.status === 'active' ? '1px solid #E24B4A' : '1px solid #27500A',
                          background: 'transparent',
                          color: user.status === 'active' ? '#A32D2D' : '#27500A',
                        }}
                      >
                        {user.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'audit' && (
        <div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
              <Search style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 13, height: 13, color: 'var(--cb-text-tertiary)' }} />
              <input
                style={{ ...inputStyle, paddingLeft: 30, width: '100%', boxSizing: 'border-box' }}
                placeholder="Search by user, action, or target..."
                value={auditSearch}
                onChange={(e) => { setAuditSearch(e.target.value); setAuditPage(1) }}
              />
            </div>
            <select
              style={{ ...inputStyle, width: 200, paddingRight: 28, appearance: 'none', cursor: 'pointer', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239B9B9B' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' } as React.CSSProperties}
              value={actionFilter}
              onChange={(e) => { setActionFilter(e.target.value ?? 'all'); setAuditPage(1) }}
            >
              <option value="all">All Actions</option>
              {uniqueActions.map((action) => (
                <option key={action} value={action}>{ACTION_LABELS[action] ?? action}</option>
              ))}
            </select>
          </div>

          <div style={{ background: 'var(--cb-bg)', border: '0.5px solid var(--cb-border)', borderRadius: 'var(--cb-radius-lg)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Timestamp', 'User', 'Action', 'Target', 'Details'].map((h) => (
                    <th key={h} style={thStyle}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pagedAudit.map((entry) => {
                  const user = getUserById(entry.user_id)
                  const details =
                    entry.metadata?.title ||
                    entry.metadata?.contract_title ||
                    entry.metadata?.file_name ||
                    entry.metadata?.email ||
                    (entry.metadata?.from && entry.metadata?.to ? `${entry.metadata.from} → ${entry.metadata.to}` : null) ||
                    '—'
                  return (
                    <tr key={entry.id}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--cb-bg-secondary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                    >
                      <td style={{ ...tdStyle, fontSize: 12, color: 'var(--cb-text-secondary)', whiteSpace: 'nowrap' }}>
                        {format(new Date(entry.created_at), 'MMM d, yyyy h:mm a')}
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 500 }}>{user?.full_name ?? 'Unknown'}</td>
                      <td style={tdStyle}>
                        <span style={{ fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: 'var(--cb-bg-tertiary)', color: 'var(--cb-text-secondary)' }}>
                          {ACTION_LABELS[entry.action] ?? entry.action}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)', fontSize: 12, textTransform: 'capitalize' }}>{entry.target_type}</td>
                      <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)', fontSize: 12, maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {details}
                      </td>
                    </tr>
                  )
                })}
                {pagedAudit.length === 0 && (
                  <tr><td colSpan={5} style={{ ...tdStyle, textAlign: 'center', padding: '32px 12px', color: 'var(--cb-text-secondary)' }}>No entries found.</td></tr>
                )}
              </tbody>
            </table>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderTop: '0.5px solid var(--cb-border)', background: 'var(--cb-bg-secondary)' }}>
              <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)' }}>
                Showing {Math.min((auditPage - 1) * PAGE_SIZE + 1, filteredAudit.length)}–{Math.min(auditPage * PAGE_SIZE, filteredAudit.length)} of {filteredAudit.length} entries
              </p>
              <div style={{ display: 'flex', gap: 6 }}>
                {[{ label: 'Previous', disabled: auditPage === 1, onClick: () => setAuditPage((p) => p - 1) },
                  { label: 'Next', disabled: auditPage >= totalPages, onClick: () => setAuditPage((p) => p + 1) }].map(({ label, disabled, onClick }) => (
                  <button key={label} onClick={onClick} disabled={disabled}
                    style={{ padding: '5px 12px', borderRadius: 'var(--cb-radius)', border: '1px solid var(--cb-border-hover)', background: 'transparent', fontSize: 12, color: disabled ? 'var(--cb-text-tertiary)' : 'var(--cb-text)', cursor: disabled ? 'not-allowed' : 'pointer' }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmUser}
        onClose={() => { setConfirmUser(null); setConfirmAction(null) }}
        title={confirmAction === 'activate' ? 'Activate user' : 'Deactivate user'}
        description={<>Are you sure you want to {confirmAction} <strong>{confirmUser?.full_name}</strong>?</>}
        confirmLabel={confirmAction === 'activate' ? 'Activate' : 'Deactivate'}
        confirmDanger={confirmAction === 'deactivate'}
        onConfirm={confirmToggle}
      />
    </div>
  )
}
