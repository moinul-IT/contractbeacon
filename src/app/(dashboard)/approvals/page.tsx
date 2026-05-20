'use client'

import Link from 'next/link'
import { format } from 'date-fns'
import { getPendingApprovals, getUserById, formatCurrency } from '@/lib/mock-data'
import { ContractStatusBadge } from '@/components/contracts/status-badge'
import { ArrowRight, CheckSquare } from 'lucide-react'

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

export default function ApprovalsPage() {
  const pending = getPendingApprovals()

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>Approvals</h1>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>
          {pending.length === 0
            ? 'No contracts pending approval.'
            : `${pending.length} contract${pending.length !== 1 ? 's' : ''} awaiting review`}
        </p>
      </div>

      {pending.length === 0 ? (
        <div style={{
          background: 'var(--cb-bg)', border: '0.5px solid var(--cb-border)',
          borderRadius: 'var(--cb-radius-lg)', padding: 48,
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
        }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#EAF3DE', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
            <CheckSquare style={{ width: 22, height: 22, color: '#27500A' }} />
          </div>
          <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--cb-text)' }}>All caught up!</p>
          <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)', marginTop: 4 }}>No contracts are pending approval.</p>
        </div>
      ) : (
        <div style={{ background: 'var(--cb-bg)', border: '0.5px solid var(--cb-border)', borderRadius: 'var(--cb-radius-lg)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Contract', 'Vendor', 'Submitted By', 'Submitted', 'Value', 'Status', ''].map((h) => (
                  <th key={h} style={thStyle}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pending.map(({ approval, contract }) => {
                const submitter = getUserById(approval.submitted_by)
                return (
                  <tr
                    key={approval.id}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--cb-bg-secondary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                  >
                    <td style={tdStyle}>
                      <Link href={`/contracts/${contract.id}`} style={{ color: 'var(--cb-text)', textDecoration: 'none', fontWeight: 500 }}>
                        <span style={{ display: 'block', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {contract.title}
                        </span>
                      </Link>
                    </td>
                    <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)' }}>{contract.vendor}</td>
                    <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)' }}>{submitter?.full_name ?? '—'}</td>
                    <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)' }}>
                      {format(new Date(approval.submitted_at), 'MMM d, yyyy')}
                    </td>
                    <td style={{ ...tdStyle, fontWeight: 500 }}>
                      {contract.contract_value > 0 ? formatCurrency(contract.contract_value) : '—'}
                    </td>
                    <td style={tdStyle}><ContractStatusBadge status={contract.status} /></td>
                    <td style={tdStyle}>
                      <Link href={`/contracts/${contract.id}`} style={{ textDecoration: 'none' }}>
                        <button style={{
                          display: 'inline-flex', alignItems: 'center', gap: 4,
                          padding: '5px 10px', borderRadius: 'var(--cb-radius)',
                          background: 'var(--cb-accent-light)', color: 'var(--cb-accent-text)',
                          border: 'none', fontSize: 12, fontWeight: 500, cursor: 'pointer',
                        }}>
                          Review <ArrowRight style={{ width: 12, height: 12 }} />
                        </button>
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
