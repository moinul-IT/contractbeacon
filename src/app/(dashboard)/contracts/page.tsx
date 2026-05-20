'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { format } from 'date-fns'
import { MOCK_CONTRACTS, getUserById, formatCurrency } from '@/lib/mock-data'
import type { ContractStatus, ContractCategory } from '@/types'
import { ContractStatusBadge } from '@/components/contracts/status-badge'
import { ChevronUp, ChevronDown, ChevronsUpDown, Search, Plus } from 'lucide-react'

type SortField = 'title' | 'vendor' | 'contract_value' | 'end_date' | 'status' | 'category'
type SortDir = 'asc' | 'desc'

const CATEGORY_LABELS: Record<ContractCategory, string> = {
  service: 'Service', lease: 'Lease', grant: 'Grant',
  procurement: 'Procurement', mou: 'MOU', other: 'Other',
}

const inputStyle: React.CSSProperties = {
  height: 36,
  background: 'var(--cb-bg)',
  border: '1px solid var(--cb-border)',
  borderRadius: 'var(--cb-radius)',
  padding: '0 12px',
  fontSize: 13,
  color: 'var(--cb-text)',
  outline: 'none',
}

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  cursor: 'pointer',
  appearance: 'none',
  paddingRight: 28,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239B9B9B' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 8px center',
}

const thStyle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 400,
  color: 'var(--cb-text-tertiary)',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  padding: '8px 12px',
  borderBottom: '0.5px solid var(--cb-border)',
  textAlign: 'left',
  cursor: 'pointer',
  userSelect: 'none',
  whiteSpace: 'nowrap',
}

const tdStyle: React.CSSProperties = {
  fontSize: 13,
  color: 'var(--cb-text)',
  padding: '12px',
  borderBottom: '0.5px solid var(--cb-border)',
}

export default function ContractsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortField, setSortField] = useState<SortField>('end_date')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = useMemo(() => {
    let result = [...MOCK_CONTRACTS]
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter((c) => c.title.toLowerCase().includes(q) || c.vendor.toLowerCase().includes(q))
    }
    if (statusFilter !== 'all') result = result.filter((c) => c.status === statusFilter)
    if (categoryFilter !== 'all') result = result.filter((c) => c.category === categoryFilter)
    result.sort((a, b) => {
      let valA: any = a[sortField]
      let valB: any = b[sortField]
      if (sortField === 'contract_value') { valA = Number(valA); valB = Number(valB) }
      else if (sortField === 'end_date') { valA = new Date(valA).getTime(); valB = new Date(valB).getTime() }
      else { valA = String(valA).toLowerCase(); valB = String(valB).toLowerCase() }
      if (valA < valB) return sortDir === 'asc' ? -1 : 1
      if (valA > valB) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return result
  }, [search, statusFilter, categoryFilter, sortField, sortDir])

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <ChevronsUpDown style={{ width: 12, height: 12, color: 'var(--cb-text-tertiary)', marginLeft: 4, display: 'inline' }} />
    return sortDir === 'asc'
      ? <ChevronUp style={{ width: 12, height: 12, color: 'var(--cb-accent)', marginLeft: 4, display: 'inline' }} />
      : <ChevronDown style={{ width: 12, height: 12, color: 'var(--cb-accent)', marginLeft: 4, display: 'inline' }} />
  }

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>Contracts</h1>
          <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>
            {MOCK_CONTRACTS.length} contracts total
          </p>
        </div>
        <Link href="/contracts/new" style={{ textDecoration: 'none' }}>
          <button
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'var(--cb-accent)', color: '#fff',
              fontSize: 13, fontWeight: 500,
              padding: '8px 16px', borderRadius: 'var(--cb-radius)',
              border: 'none', cursor: 'pointer',
            }}
          >
            <Plus style={{ width: 14, height: 14 }} />
            New Contract
          </button>
        </Link>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, color: 'var(--cb-text-tertiary)' }} />
          <input
            style={{ ...inputStyle, width: '100%', paddingLeft: 32, boxSizing: 'border-box' }}
            placeholder="Search by title or vendor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ position: 'relative' }}>
          <select style={{ ...selectStyle, width: 160 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="draft">Draft</option>
            <option value="pending_approval">Pending Approval</option>
            <option value="approved">Approved</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="terminated">Terminated</option>
          </select>
        </div>
        <div style={{ position: 'relative' }}>
          <select style={{ ...selectStyle, width: 160 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="service">Service</option>
            <option value="lease">Lease</option>
            <option value="grant">Grant</option>
            <option value="procurement">Procurement</option>
            <option value="mou">MOU</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--cb-bg)', border: '0.5px solid var(--cb-border)', borderRadius: 'var(--cb-radius-lg)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--cb-bg)' }}>
                {([
                  { field: 'title', label: 'Title' },
                  { field: 'vendor', label: 'Vendor' },
                  { field: 'category', label: 'Category' },
                  { field: 'contract_value', label: 'Value' },
                  { field: 'status', label: 'Status' },
                  { field: 'end_date', label: 'End Date' },
                ] as { field: SortField; label: string }[]).map(({ field, label }) => (
                  <th key={field} style={thStyle} onClick={() => handleSort(field)}>
                    {label}<SortIcon field={field} />
                  </th>
                ))}
                <th style={{ ...thStyle, cursor: 'default' }}>Assigned To</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ ...tdStyle, textAlign: 'center', padding: '48px 12px', color: 'var(--cb-text-secondary)' }}>
                    No contracts found. Try adjusting your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((contract) => {
                  const assignee = getUserById(contract.assigned_to)
                  return (
                    <tr
                      key={contract.id}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--cb-bg-secondary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                    >
                      <td style={tdStyle}>
                        <Link href={`/contracts/${contract.id}`} style={{ color: 'var(--cb-text)', textDecoration: 'none', fontWeight: 500, fontSize: 13 }}>
                          <span style={{ display: 'block', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {contract.title}
                          </span>
                        </Link>
                      </td>
                      <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)' }}>{contract.vendor}</td>
                      <td style={tdStyle}>
                        <span style={{
                          fontSize: 11, fontWeight: 500, padding: '2px 8px',
                          borderRadius: 4, background: 'var(--cb-bg-tertiary)',
                          color: 'var(--cb-text-secondary)',
                        }}>
                          {CATEGORY_LABELS[contract.category]}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                        {contract.contract_value > 0 ? formatCurrency(contract.contract_value) : '—'}
                      </td>
                      <td style={tdStyle}><ContractStatusBadge status={contract.status} /></td>
                      <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)' }}>
                        {format(new Date(contract.end_date), 'MMM d, yyyy')}
                      </td>
                      <td style={{ ...tdStyle, color: 'var(--cb-text-secondary)' }}>
                        {assignee?.full_name ?? '—'}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)', marginTop: 12 }}>
        Showing {filtered.length} of {MOCK_CONTRACTS.length} contracts
      </p>
    </div>
  )
}
