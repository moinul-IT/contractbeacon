'use client'

import Link from 'next/link'
import { format } from 'date-fns'
import {
  MOCK_CONTRACTS,
  MOCK_AUDIT_ENTRIES,
  getPendingApprovals,
  getExpiringContracts,
  daysUntil,
  formatCurrency,
  getUserById,
} from '@/lib/mock-data'
import { ContractStatusBadge } from '@/components/contracts/status-badge'

const ACTION_LABELS: Record<string, string> = {
  'contract.created':       'created contract',
  'contract.updated':       'updated contract',
  'contract.status_changed':'changed status of',
  'contract.terminated':    'terminated contract',
  'approval.submitted':     'submitted for approval',
  'approval.reviewed':      'reviewed approval for',
  'document.uploaded':      'uploaded document to',
  'user.registered':        'registered account',
}

const card: React.CSSProperties = {
  background: 'var(--cb-bg)',
  border: '0.5px solid var(--cb-border)',
  borderRadius: 'var(--cb-radius-lg)',
  padding: 24,
}

const tableHeaderCell: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 400,
  color: 'var(--cb-text-tertiary)',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  padding: '8px 12px',
  borderBottom: '0.5px solid var(--cb-border)',
  textAlign: 'left',
}

const tableCell: React.CSSProperties = {
  fontSize: 13,
  color: 'var(--cb-text)',
  padding: '12px',
  borderBottom: '0.5px solid var(--cb-border)',
}

export default function DashboardPage() {
  const totalContracts = MOCK_CONTRACTS.length
  const activeContracts = MOCK_CONTRACTS.filter((c) => c.status === 'active').length
  const expiringIn30 = getExpiringContracts(30)
  const pendingApprovals = getPendingApprovals()
  const expiringSoon = getExpiringContracts(90)
  const recentActivity = [...MOCK_AUDIT_ENTRIES]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 10)

  const STATS = [
    { label: 'Total Contracts',    value: totalContracts,          valueColor: 'var(--cb-text)' },
    { label: 'Active Contracts',   value: activeContracts,         valueColor: 'var(--cb-text)' },
    { label: 'Expiring in 30 Days',value: expiringIn30.length,     valueColor: '#D85A30' },
    { label: 'Pending Approvals',  value: pendingApprovals.length, valueColor: '#BA7517' },
  ]

  function getDaysColor(days: number): string {
    if (days <= 30) return '#D85A30'
    if (days <= 60) return '#BA7517'
    return '#6B6B6B'
  }

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>
          Dashboard
        </h1>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>
          Welcome back. Here&apos;s what&apos;s happening.
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {STATS.map(({ label, value, valueColor }) => (
          <div key={label} style={card}>
            <p style={{ fontSize: 12, color: 'var(--cb-text-secondary)', fontWeight: 400 }}>
              {label}
            </p>
            <p style={{ fontSize: 28, fontWeight: 600, color: valueColor, marginTop: 4, lineHeight: 1.1 }}>
              {value}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Expiring Soon */}
        <div style={card}>
          <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>
            Expiring soon
          </p>
          {expiringSoon.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)' }}>
              No contracts expiring within 90 days.
            </p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Title', 'End Date', 'Days', 'Status'].map((h) => (
                    <th key={h} style={tableHeaderCell}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expiringSoon.map((c) => {
                  const days = daysUntil(c.end_date)
                  return (
                    <tr
                      key={c.id}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--cb-bg-secondary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                    >
                      <td style={tableCell}>
                        <Link href={`/contracts/${c.id}`} style={{ color: 'var(--cb-text)', textDecoration: 'none', fontSize: 13, fontWeight: 500 }}>
                          <span style={{ display: 'block', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {c.title}
                          </span>
                        </Link>
                      </td>
                      <td style={{ ...tableCell, color: 'var(--cb-text-secondary)' }}>
                        {format(new Date(c.end_date), 'MMM d, yyyy')}
                      </td>
                      <td style={{ ...tableCell, fontWeight: 500, color: getDaysColor(days) }}>
                        {days}d
                      </td>
                      <td style={tableCell}>
                        <ContractStatusBadge status={c.status} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Pending Approvals */}
        <div style={card}>
          <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>
            Pending approvals
          </p>
          {pendingApprovals.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)' }}>
              No contracts awaiting approval.
            </p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Contract', 'Submitted By', 'Value'].map((h) => (
                    <th key={h} style={tableHeaderCell}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pendingApprovals.map(({ approval, contract }) => {
                  const submitter = getUserById(approval.submitted_by)
                  return (
                    <tr
                      key={approval.id}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--cb-bg-secondary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                    >
                      <td style={tableCell}>
                        <Link href={`/contracts/${contract.id}`} style={{ color: 'var(--cb-text)', textDecoration: 'none', fontSize: 13, fontWeight: 500 }}>
                          <span style={{ display: 'block', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {contract.title}
                          </span>
                        </Link>
                        <span style={{ fontSize: 12, color: 'var(--cb-text-secondary)' }}>{contract.vendor}</span>
                      </td>
                      <td style={{ ...tableCell, color: 'var(--cb-text-secondary)' }}>
                        {submitter?.full_name}
                        <br />
                        <span style={{ fontSize: 11 }}>
                          {format(new Date(approval.submitted_at), 'MMM d')}
                        </span>
                      </td>
                      <td style={{ ...tableCell, fontWeight: 500 }}>
                        {contract.contract_value > 0 ? formatCurrency(contract.contract_value) : '—'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div style={card}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>
          Recent activity
        </p>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 7, top: 0, bottom: 0, width: 1, background: 'var(--cb-border)' }} />
          {recentActivity.map((entry) => {
            const user = getUserById(entry.user_id)
            const actionLabel = ACTION_LABELS[entry.action] || entry.action
            const target =
              entry.metadata?.title ||
              entry.metadata?.contract_title ||
              entry.metadata?.file_name ||
              entry.metadata?.email ||
              ''
            return (
              <div key={entry.id} style={{ display: 'flex', gap: 16, paddingBottom: 16, position: 'relative' }}>
                <div
                  style={{
                    width: 15,
                    height: 15,
                    borderRadius: '50%',
                    background: 'var(--cb-bg)',
                    border: '1.5px solid var(--cb-border)',
                    flexShrink: 0,
                    marginTop: 2,
                    zIndex: 1,
                  }}
                />
                <div>
                  <p style={{ fontSize: 13, color: 'var(--cb-text)', lineHeight: 1.4 }}>
                    <span style={{ fontWeight: 500 }}>{user?.full_name ?? 'Unknown'}</span>{' '}
                    <span style={{ color: 'var(--cb-text-secondary)' }}>{actionLabel}</span>
                    {target && (
                      <span style={{ color: 'var(--cb-text-secondary)', fontStyle: 'italic' }}>
                        {' '}{target}
                      </span>
                    )}
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)', marginTop: 2 }}>
                    {format(new Date(entry.created_at), 'MMM d, yyyy · h:mm a')}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
