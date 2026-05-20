import type { ContractStatus, ApprovalStatus } from '@/types'

const CONTRACT_STATUS: Record<ContractStatus, { label: string; bg: string; color: string }> = {
  draft:            { label: 'Draft',            bg: '#F1F0EC', color: '#444441' },
  pending_approval: { label: 'Pending Approval', bg: '#FAEEDA', color: '#633806' },
  approved:         { label: 'Approved',         bg: '#E6F1FB', color: '#0C447C' },
  active:           { label: 'Active',           bg: '#EAF3DE', color: '#27500A' },
  expired:          { label: 'Expired',          bg: '#FCEBEB', color: '#791F1F' },
  terminated:       { label: 'Terminated',       bg: '#501313', color: '#FCEBEB' },
}

const APPROVAL_STATUS: Record<ApprovalStatus, { label: string; bg: string; color: string }> = {
  pending:  { label: 'Pending',  bg: '#FAEEDA', color: '#633806' },
  approved: { label: 'Approved', bg: '#EAF3DE', color: '#27500A' },
  rejected: { label: 'Rejected', bg: '#FCEBEB', color: '#791F1F' },
}

const pillStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  fontSize: 11,
  fontWeight: 500,
  padding: '3px 10px',
  borderRadius: 99,
  lineHeight: 1.4,
  whiteSpace: 'nowrap' as const,
}

export function ContractStatusBadge({ status }: { status: ContractStatus }) {
  const s = CONTRACT_STATUS[status]
  return (
    <span style={{ ...pillStyle, background: s.bg, color: s.color }}>
      {s.label}
    </span>
  )
}

export function ApprovalStatusBadge({ status }: { status: ApprovalStatus }) {
  const s = APPROVAL_STATUS[status]
  return (
    <span style={{ ...pillStyle, background: s.bg, color: s.color }}>
      {s.label}
    </span>
  )
}

export function RoleBadge({ role }: { role: string }) {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    admin:   { bg: '#EEEDFE', color: '#3C3489', label: 'Admin' },
    manager: { bg: '#E6F1FB', color: '#0C447C', label: 'Manager' },
    viewer:  { bg: '#F1F0EC', color: '#444441', label: 'Viewer' },
  }
  const s = map[role] ?? { bg: '#F1F0EC', color: '#444441', label: role }
  return (
    <span style={{ ...pillStyle, background: s.bg, color: s.color }}>
      {s.label}
    </span>
  )
}

export function UserStatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    active:   { bg: '#EAF3DE', color: '#27500A', label: 'Active' },
    pending:  { bg: '#FAEEDA', color: '#633806', label: 'Pending' },
    inactive: { bg: '#FCEBEB', color: '#791F1F', label: 'Inactive' },
  }
  const s = map[status] ?? { bg: '#F1F0EC', color: '#444441', label: status }
  return (
    <span style={{ ...pillStyle, background: s.bg, color: s.color }}>
      {s.label}
    </span>
  )
}
