'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { notFound } from 'next/navigation'
import {
  getContractById, getDocumentsByContractId, getApprovalsByContractId,
  getAuditEntriesByContractId, getUserById, formatCurrency, formatFileSize, CURRENT_USER,
} from '@/lib/mock-data'
import { ContractStatusBadge, ApprovalStatusBadge } from '@/components/contracts/status-badge'
import { FileText, FileSpreadsheet, File, Download, Upload, Edit, CheckCircle, XCircle, AlertTriangle, Trash2, ChevronRight, Send } from 'lucide-react'

const CATEGORY_LABELS: Record<string, string> = {
  service: 'Service', lease: 'Lease', grant: 'Grant',
  procurement: 'Procurement', mou: 'MOU', other: 'Other',
}

const ACTION_LABELS: Record<string, string> = {
  'contract.created': 'created this contract',
  'contract.updated': 'updated this contract',
  'contract.status_changed': 'changed status',
  'contract.terminated': 'terminated this contract',
  'approval.submitted': 'submitted for approval',
  'approval.reviewed': 'reviewed approval',
  'document.uploaded': 'uploaded a document',
}

function FileIcon({ type }: { type: string }) {
  const s = { width: 15, height: 15, flexShrink: 0 } as const
  if (type.includes('pdf')) return <FileText style={{ ...s, color: '#D85A30' }} />
  if (type.includes('spreadsheet') || type.includes('csv')) return <FileSpreadsheet style={{ ...s, color: '#27500A' }} />
  return <File style={{ ...s, color: 'var(--cb-accent)' }} />
}

const card: React.CSSProperties = {
  background: 'var(--cb-bg)',
  border: '0.5px solid var(--cb-border)',
  borderRadius: 'var(--cb-radius-lg)',
  padding: 24,
}

function ConfirmDialog({ open, onClose, title, description, confirmLabel, danger, onConfirm }: {
  open: boolean; onClose: () => void; title: string; description: React.ReactNode;
  confirmLabel: string; danger?: boolean; onConfirm: () => void
}) {
  if (!open) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} onClick={onClose} />
      <div style={{ position: 'relative', background: 'var(--cb-bg)', borderRadius: 'var(--cb-radius-lg)', padding: 24, width: 420, maxWidth: '90vw', zIndex: 1, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 8 }}>{title}</p>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginBottom: 24, lineHeight: 1.5 }}>{description}</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button onClick={onClose} style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', border: '1px solid var(--cb-border-hover)', background: 'transparent', fontSize: 13, color: 'var(--cb-text)', cursor: 'pointer' }}>
            Cancel
          </button>
          <button onClick={onConfirm} style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', border: danger ? '1px solid #E24B4A' : 'none', background: danger ? 'transparent' : 'var(--cb-accent)', color: danger ? '#A32D2D' : '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

function ApprovalDialog({ open, onClose, title, onConfirm, confirmLabel, confirmColor }: {
  open: boolean; onClose: () => void; title: string;
  onConfirm: (comment: string) => void; confirmLabel: string; confirmColor: string
}) {
  const [comment, setComment] = useState('')
  if (!open) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} onClick={onClose} />
      <div style={{ position: 'relative', background: 'var(--cb-bg)', borderRadius: 'var(--cb-radius-lg)', padding: 24, width: 420, maxWidth: '90vw', zIndex: 1, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 16 }}>{title}</p>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Optional comment..."
          style={{ width: '100%', minHeight: 100, padding: 12, fontSize: 13, border: '1px solid var(--cb-border)', borderRadius: 'var(--cb-radius)', resize: 'vertical', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
          <button onClick={onClose} style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', border: '1px solid var(--cb-border-hover)', background: 'transparent', fontSize: 13, color: 'var(--cb-text)', cursor: 'pointer' }}>
            Cancel
          </button>
          <button onClick={() => onConfirm(comment)} style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', background: confirmColor, color: '#fff', border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ContractDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const contract = getContractById(id)

  const [showTerminate, setShowTerminate] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [showApprove, setShowApprove] = useState(false)
  const [showReject, setShowReject] = useState(false)

  if (!contract) return notFound()

  const documents = getDocumentsByContractId(id)
  const approvals = getApprovalsByContractId(id)
  const auditEntries = getAuditEntriesByContractId(id)
  const assignee = getUserById(contract.assigned_to)
  const creator = getUserById(contract.created_by)

  const isAdmin = CURRENT_USER.role === 'admin'
  const isManager = CURRENT_USER.role === 'manager' || isAdmin
  const canEdit = isManager && !['expired', 'terminated'].includes(contract.status)
  const canSubmit = isManager && contract.status === 'draft'
  const canApprove = isAdmin && contract.status === 'pending_approval'
  const canTerminate = isAdmin && ['active', 'approved'].includes(contract.status)
  const canDelete = isAdmin && ['draft', 'expired', 'terminated'].includes(contract.status)

  const infoFields = [
    { label: 'Vendor',         value: contract.vendor },
    { label: 'Category',       value: CATEGORY_LABELS[contract.category] },
    { label: 'Contract Value', value: contract.contract_value > 0 ? formatCurrency(contract.contract_value) : 'N/A' },
    { label: 'Start Date',     value: format(new Date(contract.start_date), 'MMMM d, yyyy') },
    { label: 'End Date',       value: format(new Date(contract.end_date), 'MMMM d, yyyy') },
    { label: 'Assigned To',    value: assignee?.full_name ?? '—' },
    { label: 'Created By',     value: creator?.full_name ?? '—' },
    { label: 'Created',        value: format(new Date(contract.created_at), 'MMM d, yyyy') },
    { label: 'Last Updated',   value: format(new Date(contract.updated_at), 'MMM d, yyyy') },
  ]

  const btnOutline: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '7px 14px', borderRadius: 'var(--cb-radius)',
    border: '1px solid var(--cb-border-hover)', background: 'transparent',
    fontSize: 13, color: 'var(--cb-text)', cursor: 'pointer',
  }
  const btnDanger: React.CSSProperties = {
    ...btnOutline,
    border: '1px solid #E24B4A', color: '#A32D2D',
  }
  const btnPrimary: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '7px 14px', borderRadius: 'var(--cb-radius)',
    background: 'var(--cb-accent)', color: '#fff',
    border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer',
  }
  const btnGreen: React.CSSProperties = {
    ...btnPrimary, background: '#27500A',
  }

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
        <Link href="/contracts" style={{ fontSize: 13, color: 'var(--cb-text-secondary)', textDecoration: 'none' }}>
          Contracts
        </Link>
        <ChevronRight style={{ width: 14, height: 14, color: 'var(--cb-text-tertiary)' }} />
        <span style={{ fontSize: 13, color: 'var(--cb-text)' }}>{contract.title}</span>
      </div>

      {/* Title row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 24 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>{contract.title}</h1>
            <ContractStatusBadge status={contract.status} />
          </div>
          <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>{contract.vendor}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
          {canEdit && (
            <Link href={`/contracts/${id}/edit`} style={{ textDecoration: 'none' }}>
              <button style={btnOutline}><Edit style={{ width: 13, height: 13 }} />Edit</button>
            </Link>
          )}
          {canSubmit && (
            <button style={btnPrimary} onClick={() => toast.success('Contract submitted for approval.')}>
              <Send style={{ width: 13, height: 13 }} />Submit for Approval
            </button>
          )}
          {canTerminate && (
            <button style={btnDanger} onClick={() => setShowTerminate(true)}>
              <AlertTriangle style={{ width: 13, height: 13 }} />Terminate
            </button>
          )}
          {canDelete && (
            <button style={btnDanger} onClick={() => setShowDelete(true)}>
              <Trash2 style={{ width: 13, height: 13 }} />Delete
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Info */}
          <div style={card}>
            <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Contract information</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 24px' }}>
              {infoFields.map(({ label, value }) => (
                <div key={label}>
                  <p style={{ fontSize: 11, fontWeight: 400, color: 'var(--cb-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3 }}>{label}</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--cb-text)' }}>{value}</p>
                </div>
              ))}
              {contract.description && (
                <div style={{ gridColumn: '1 / -1' }}>
                  <p style={{ fontSize: 11, fontWeight: 400, color: 'var(--cb-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3 }}>Description</p>
                  <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)', lineHeight: 1.5 }}>{contract.description}</p>
                </div>
              )}
              {contract.notes && (
                <div style={{ gridColumn: '1 / -1' }}>
                  <p style={{ fontSize: 11, fontWeight: 400, color: 'var(--cb-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3 }}>Notes</p>
                  <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)', lineHeight: 1.5 }}>{contract.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Documents */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)' }}>Documents ({documents.length})</p>
              <button style={btnOutline} onClick={() => toast.success('File upload dialog would open here.')}>
                <Upload style={{ width: 13, height: 13 }} />Upload
              </button>
            </div>
            {documents.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)' }}>No documents attached.</p>
            ) : (
              <div>
                {documents.map((doc) => {
                  const uploader = getUserById(doc.uploaded_by)
                  return (
                    <div key={doc.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '0.5px solid var(--cb-border)' }}>
                      <FileIcon type={doc.mime_type} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--cb-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.file_name}</p>
                        <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)' }}>
                          {formatFileSize(doc.file_size)} · {uploader?.full_name} · {format(new Date(doc.created_at), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <button onClick={() => toast.success(`Downloading ${doc.file_name}…`)} style={{ ...btnOutline, padding: '5px 10px', fontSize: 12 }}>
                        <Download style={{ width: 12, height: 12 }} />Download
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Approve/Reject panel */}
          {canApprove && (
            <div style={{ ...card, border: '0.5px solid #FAEEDA', background: '#FFFBF5' }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: '#633806', marginBottom: 8 }}>Review approval</p>
              <p style={{ fontSize: 13, color: '#633806', marginBottom: 16 }}>
                This contract is awaiting your review. Approve or reject below.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={btnGreen} onClick={() => setShowApprove(true)}>
                  <CheckCircle style={{ width: 13, height: 13 }} />Approve
                </button>
                <button style={btnDanger} onClick={() => setShowReject(true)}>
                  <XCircle style={{ width: 13, height: 13 }} />Reject
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Approval history */}
          <div style={card}>
            <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Approval history</p>
            {approvals.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)' }}>No approval records.</p>
            ) : (
              approvals.map((approval) => {
                const submitter = getUserById(approval.submitted_by)
                const reviewer = approval.reviewed_by ? getUserById(approval.reviewed_by) : null
                return (
                  <div key={approval.id} style={{ paddingBottom: 16, marginBottom: 16, borderBottom: '0.5px solid var(--cb-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--cb-text)' }}>
                          Submitted by {submitter?.full_name}
                        </p>
                        <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)' }}>
                          {format(new Date(approval.submitted_at), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <ApprovalStatusBadge status={approval.status} />
                    </div>
                    {reviewer && (
                      <div style={{ paddingLeft: 12, borderLeft: '2px solid var(--cb-border)' }}>
                        <p style={{ fontSize: 12, color: 'var(--cb-text-secondary)' }}>
                          Reviewed by {reviewer.full_name} · {format(new Date(approval.reviewed_at!), 'MMM d, yyyy')}
                        </p>
                        {approval.comments && (
                          <p style={{ fontSize: 12, color: 'var(--cb-text-secondary)', fontStyle: 'italic', marginTop: 3 }}>
                            "{approval.comments}"
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>

          {/* Audit trail */}
          <div style={card}>
            <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Audit trail</p>
            {auditEntries.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--cb-text-secondary)' }}>No activity recorded.</p>
            ) : (
              [...auditEntries]
                .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                .map((entry) => {
                  const user = getUserById(entry.user_id)
                  return (
                    <div key={entry.id} style={{ paddingBottom: 12, marginBottom: 12, borderBottom: '0.5px solid var(--cb-border)' }}>
                      <p style={{ fontSize: 13, color: 'var(--cb-text)', lineHeight: 1.4 }}>
                        <span style={{ fontWeight: 500 }}>{user?.full_name ?? 'Unknown'}</span>{' '}
                        <span style={{ color: 'var(--cb-text-secondary)' }}>{ACTION_LABELS[entry.action] ?? entry.action}</span>
                      </p>
                      <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)', marginTop: 2 }}>
                        {format(new Date(entry.created_at), 'MMM d, yyyy · h:mm a')}
                      </p>
                    </div>
                  )
                })
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showTerminate}
        onClose={() => setShowTerminate(false)}
        title="Terminate contract"
        description={<>Are you sure you want to terminate <strong>{contract.title}</strong>? This cannot be undone.</>}
        confirmLabel="Terminate"
        danger
        onConfirm={() => { setShowTerminate(false); toast.success('Contract terminated.'); router.push('/contracts') }}
      />
      <ConfirmDialog
        open={showDelete}
        onClose={() => setShowDelete(false)}
        title="Delete contract"
        description={<>Permanently delete <strong>{contract.title}</strong> and all associated documents?</>}
        confirmLabel="Delete"
        danger
        onConfirm={() => { setShowDelete(false); toast.success('Contract deleted.'); router.push('/contracts') }}
      />
      <ApprovalDialog
        open={showApprove}
        onClose={() => setShowApprove(false)}
        title="Approve contract"
        confirmLabel="Approve"
        confirmColor="#27500A"
        onConfirm={() => { setShowApprove(false); toast.success('Contract approved.') }}
      />
      <ApprovalDialog
        open={showReject}
        onClose={() => setShowReject(false)}
        title="Reject contract"
        confirmLabel="Reject"
        confirmColor="#A32D2D"
        onConfirm={() => { setShowReject(false); toast.success('Contract rejected.') }}
      />
    </div>
  )
}
