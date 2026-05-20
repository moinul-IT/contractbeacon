'use client'

import { useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { MOCK_USERS } from '@/lib/mock-data'
import type { Contract } from '@/types'
import { Upload, X, FileText, FileSpreadsheet, File } from 'lucide-react'

interface ContractFormProps {
  initialData?: Partial<Contract>
  mode: 'create' | 'edit'
}

interface UploadedFile {
  id: string; name: string; size: number; type: string
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function getFileIcon(type: string) {
  const s = { width: 14, height: 14, flexShrink: 0 } as const
  if (type.includes('pdf')) return <FileText style={{ ...s, color: '#D85A30' }} />
  if (type.includes('spreadsheet') || type.includes('csv')) return <FileSpreadsheet style={{ ...s, color: '#27500A' }} />
  return <File style={{ ...s, color: 'var(--cb-accent)' }} />
}

const inputStyle: React.CSSProperties = {
  height: 40, background: 'var(--cb-bg)',
  border: '1px solid var(--cb-border)',
  borderRadius: 'var(--cb-radius)',
  padding: '0 12px', fontSize: 14,
  color: 'var(--cb-text)', width: '100%',
  outline: 'none', boxSizing: 'border-box',
  fontFamily: 'inherit',
}

const textareaStyle: React.CSSProperties = {
  ...inputStyle, height: 'auto', minHeight: 100,
  padding: 12, resize: 'vertical',
}

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  cursor: 'pointer', appearance: 'none',
  paddingRight: 28,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239B9B9B' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 10px center',
}

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 500,
  color: 'var(--cb-text)', marginBottom: 6,
}

const card: React.CSSProperties = {
  background: 'var(--cb-bg)',
  border: '0.5px solid var(--cb-border)',
  borderRadius: 'var(--cb-radius-lg)',
  padding: 24, marginBottom: 20,
}

export function ContractForm({ initialData, mode }: ContractFormProps) {
  const router = useRouter()
  const [dragging, setDragging] = useState(false)
  const [files, setFiles] = useState<UploadedFile[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [form, setForm] = useState({
    title: initialData?.title ?? '',
    vendor: initialData?.vendor ?? '',
    description: initialData?.description ?? '',
    category: initialData?.category ?? '',
    contract_value: initialData?.contract_value?.toString() ?? '',
    start_date: initialData?.start_date ?? '',
    end_date: initialData?.end_date ?? '',
    assigned_to: initialData?.assigned_to ?? '',
    notes: initialData?.notes ?? '',
  })

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return
    setFiles((prev) => [
      ...prev,
      ...Array.from(incoming).map((f) => ({ id: Math.random().toString(36).slice(2), name: f.name, size: f.size, type: f.type })),
    ])
  }

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files)
  }, [])

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id))

  const handleSubmit = (action: 'draft' | 'submit') => {
    if (!form.title || !form.vendor || !form.start_date || !form.end_date) {
      toast.error('Please fill in all required fields.')
      return
    }
    if (mode === 'create') {
      toast.success(action === 'draft' ? 'Contract saved as draft.' : 'Contract submitted for approval.')
    } else {
      toast.success('Contract updated successfully.')
    }
    router.push('/contracts')
  }

  return (
    <div>
      {/* Contract Details */}
      <div style={card}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Contract details</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>Title <span style={{ color: '#D85A30' }}>*</span></label>
            <input style={inputStyle} placeholder="e.g. Annual Cleaning Services" value={form.title} onChange={set('title')} />
          </div>
          <div>
            <label style={labelStyle}>Vendor <span style={{ color: '#D85A30' }}>*</span></label>
            <input style={inputStyle} placeholder="Vendor or organization name" value={form.vendor} onChange={set('vendor')} />
          </div>
          <div>
            <label style={labelStyle}>Category</label>
            <select style={selectStyle} value={form.category} onChange={set('category')}>
              <option value="">Select category</option>
              <option value="service">Service</option>
              <option value="lease">Lease</option>
              <option value="grant">Grant</option>
              <option value="procurement">Procurement</option>
              <option value="mou">MOU</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>Description</label>
            <textarea style={textareaStyle} placeholder="Describe the scope and purpose of this contract..." rows={3} value={form.description} onChange={set('description')} />
          </div>
        </div>
      </div>

      {/* Financial & Timeline */}
      <div style={card}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Financial & timeline</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          <div>
            <label style={labelStyle}>Contract Value</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: 'var(--cb-text-secondary)' }}>$</span>
              <input style={{ ...inputStyle, paddingLeft: 24 }} type="number" min="0" step="100" placeholder="0" value={form.contract_value} onChange={set('contract_value')} />
            </div>
          </div>
          <div>
            <label style={labelStyle}>Start Date <span style={{ color: '#D85A30' }}>*</span></label>
            <input style={inputStyle} type="date" value={form.start_date} onChange={set('start_date')} />
          </div>
          <div>
            <label style={labelStyle}>End Date <span style={{ color: '#D85A30' }}>*</span></label>
            <input style={inputStyle} type="date" value={form.end_date} onChange={set('end_date')} />
          </div>
        </div>
      </div>

      {/* Assignment & Notes */}
      <div style={card}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Assignment & notes</p>
        <div style={{ display: 'grid', gap: 16 }}>
          <div>
            <label style={labelStyle}>Assigned To</label>
            <select style={selectStyle} value={form.assigned_to} onChange={set('assigned_to')}>
              <option value="">Select team member</option>
              {MOCK_USERS.filter((u) => u.status === 'active').map((u) => (
                <option key={u.id} value={u.id}>{u.full_name} ({u.role})</option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Notes</label>
            <textarea style={textareaStyle} placeholder="Internal notes, renewal reminders, special terms..." rows={3} value={form.notes} onChange={set('notes')} />
          </div>
        </div>
      </div>

      {/* Documents */}
      <div style={card}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Documents</p>
        <div
          style={{
            border: `2px dashed ${dragging ? 'var(--cb-accent)' : 'var(--cb-border-hover)'}`,
            borderRadius: 'var(--cb-radius)',
            padding: '32px 24px',
            textAlign: 'center',
            background: dragging ? 'var(--cb-accent-light)' : 'var(--cb-bg-secondary)',
            cursor: 'pointer',
            transition: 'all 150ms ease',
          }}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload style={{ width: 24, height: 24, color: 'var(--cb-text-tertiary)', margin: '0 auto 8px' }} />
          <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--cb-text-secondary)' }}>Drop files here or click to upload</p>
          <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)', marginTop: 4 }}>PDF, Word, Excel — up to 25MB per file</p>
          <input ref={fileInputRef} type="file" multiple className="hidden" onChange={(e) => addFiles(e.target.files)} />
        </div>

        {files.length > 0 && (
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {files.map((file) => (
              <div key={file.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'var(--cb-bg-secondary)', borderRadius: 'var(--cb-radius)', border: '0.5px solid var(--cb-border)' }}>
                {getFileIcon(file.type)}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--cb-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</p>
                  <p style={{ fontSize: 12, color: 'var(--cb-text-tertiary)' }}>{formatBytes(file.size)}</p>
                </div>
                <button onClick={() => removeFile(file.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--cb-text-tertiary)', padding: 4 }}>
                  <X style={{ width: 14, height: 14 }} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8 }}>
        <button
          onClick={() => router.back()}
          style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', border: 'none', background: 'transparent', fontSize: 13, color: 'var(--cb-text-secondary)', cursor: 'pointer' }}
        >
          Cancel
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          {mode === 'create' ? (
            <>
              <button
                onClick={() => handleSubmit('draft')}
                style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', border: '1px solid var(--cb-border-hover)', background: 'transparent', fontSize: 13, color: 'var(--cb-text)', cursor: 'pointer' }}
              >
                Save as draft
              </button>
              <button
                onClick={() => handleSubmit('submit')}
                style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', background: 'var(--cb-accent)', color: '#fff', border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
              >
                Save & submit for approval
              </button>
            </>
          ) : (
            <button
              onClick={() => handleSubmit('draft')}
              style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', background: 'var(--cb-accent)', color: '#fff', border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
            >
              Save changes
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
