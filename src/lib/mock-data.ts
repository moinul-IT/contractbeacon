import type { User, Contract, ContractDocument, Approval, AuditEntry } from '@/types'

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    email: 'moinul.khan@lanterncommunity.org',
    full_name: 'Moinul Khan',
    role: 'admin',
    status: 'active',
    created_at: '2024-01-10T09:00:00Z',
  },
  {
    id: 'u2',
    email: 'sarah.chen@lanterncommunity.org',
    full_name: 'Sarah Chen',
    role: 'admin',
    status: 'active',
    created_at: '2024-01-12T10:30:00Z',
  },
  {
    id: 'u3',
    email: 'james.okafor@lanterncommunity.org',
    full_name: 'James Okafor',
    role: 'manager',
    status: 'active',
    created_at: '2024-02-01T08:00:00Z',
  },
  {
    id: 'u4',
    email: 'priya.nair@lanterncommunity.org',
    full_name: 'Priya Nair',
    role: 'manager',
    status: 'active',
    created_at: '2024-02-14T11:00:00Z',
  },
  {
    id: 'u5',
    email: 'david.walsh@lanterncommunity.org',
    full_name: 'David Walsh',
    role: 'viewer',
    status: 'pending',
    created_at: '2026-05-01T14:00:00Z',
  },
]

export const CURRENT_USER: User = MOCK_USERS[0]

export const MOCK_CONTRACTS: Contract[] = [
  {
    id: 'c1',
    title: 'Annual Office Cleaning Services',
    vendor: 'CleanPro Solutions',
    description: 'Comprehensive janitorial and cleaning services for all Lantern Community Services office locations. Includes daily cleaning, waste removal, and monthly deep cleaning.',
    category: 'service',
    contract_value: 48000,
    start_date: '2026-01-01',
    end_date: '2026-06-04',
    status: 'active',
    created_by: 'u1',
    assigned_to: 'u3',
    notes: 'Renewal negotiation to begin 60 days before expiry.',
    created_at: '2025-12-01T10:00:00Z',
    updated_at: '2026-01-01T09:00:00Z',
  },
  {
    id: 'c2',
    title: 'Downtown Office Lease Agreement',
    vendor: 'Metro Properties LLC',
    description: 'Commercial lease for 3rd floor office space at 450 Market Street. 2,400 sq ft. Includes parking for 5 vehicles.',
    category: 'lease',
    contract_value: 120000,
    start_date: '2024-07-01',
    end_date: '2026-06-30',
    status: 'active',
    created_by: 'u2',
    assigned_to: 'u1',
    notes: 'Lease includes option to renew for additional 2 years at market rate.',
    created_at: '2024-06-01T09:00:00Z',
    updated_at: '2024-07-01T09:00:00Z',
  },
  {
    id: 'c3',
    title: 'Youth Employment Grant – Cycle 4',
    vendor: 'State Workforce Development Board',
    description: 'Grant funding for youth employment training program serving ages 16–24. Covers wages, training materials, and admin overhead.',
    category: 'grant',
    contract_value: 250000,
    start_date: '2026-01-01',
    end_date: '2026-07-15',
    status: 'active',
    created_by: 'u1',
    assigned_to: 'u4',
    notes: 'Quarterly reporting required. Final report due 30 days after end date.',
    created_at: '2025-11-20T14:00:00Z',
    updated_at: '2026-01-02T10:00:00Z',
  },
  {
    id: 'c4',
    title: 'IT Support & Helpdesk Services',
    vendor: 'TechBridge Partners',
    description: 'Managed IT support services including helpdesk, network monitoring, endpoint management, and quarterly security reviews.',
    category: 'service',
    contract_value: 36000,
    start_date: '2025-07-01',
    end_date: '2026-08-10',
    status: 'active',
    created_by: 'u3',
    assigned_to: 'u3',
    notes: 'SLA: 4-hour response for critical issues, next-business-day for standard.',
    created_at: '2025-06-15T11:00:00Z',
    updated_at: '2025-07-01T09:00:00Z',
  },
  {
    id: 'c5',
    title: 'Copier & Printer Fleet Lease',
    vendor: 'Xerox Business Solutions',
    description: 'Lease of 4 multifunction printers/copiers with toner and maintenance included. Includes on-site technician visits.',
    category: 'lease',
    contract_value: 12000,
    start_date: '2024-09-01',
    end_date: '2026-09-18',
    status: 'active',
    created_by: 'u2',
    assigned_to: 'u4',
    notes: 'Page overage charged at $0.008 per page. Review monthly statements.',
    created_at: '2024-08-15T13:00:00Z',
    updated_at: '2024-09-01T09:00:00Z',
  },
  {
    id: 'c6',
    title: 'Community Health Navigator Program MOU',
    vendor: 'City Health Department',
    description: 'Memorandum of Understanding for collaborative delivery of community health navigation services. Lantern provides staffing; City provides facilities and referrals.',
    category: 'mou',
    contract_value: 0,
    start_date: '2026-02-01',
    end_date: '2026-11-05',
    status: 'pending_approval',
    created_by: 'u3',
    assigned_to: 'u1',
    notes: 'No financial exchange. Requires board approval before execution.',
    created_at: '2026-01-15T10:00:00Z',
    updated_at: '2026-05-01T14:00:00Z',
  },
  {
    id: 'c7',
    title: 'Staff Training Platform Subscription',
    vendor: 'LearnForward Inc.',
    description: 'Annual subscription to online learning management system for 75 staff members. Includes compliance training library and custom course builder.',
    category: 'procurement',
    contract_value: 9750,
    start_date: '2026-06-01',
    end_date: '2027-05-31',
    status: 'pending_approval',
    created_by: 'u4',
    assigned_to: 'u4',
    notes: 'Replaces current BambooHR learning module. Migration support included.',
    created_at: '2026-04-20T09:00:00Z',
    updated_at: '2026-05-10T11:00:00Z',
  },
  {
    id: 'c8',
    title: 'Financial Audit Services FY2026',
    vendor: 'Deloitte & Touche LLP',
    description: 'Independent financial audit for fiscal year 2026 including single audit (federal requirements). Deliverable: audited financial statements.',
    category: 'service',
    contract_value: 32000,
    start_date: '2026-07-01',
    end_date: '2026-12-15',
    status: 'approved',
    created_by: 'u1',
    assigned_to: 'u2',
    notes: 'Approved by board at May 2026 meeting. Engagement letter signed.',
    created_at: '2026-04-01T10:00:00Z',
    updated_at: '2026-05-15T09:00:00Z',
  },
  {
    id: 'c9',
    title: 'Emergency Food Pantry Supply Contract',
    vendor: 'Regional Food Bank',
    description: 'Procurement agreement for weekly food supply delivery to Lantern food pantry. Includes fresh produce, non-perishables, and personal care items.',
    category: 'procurement',
    contract_value: 18500,
    start_date: '2025-01-01',
    end_date: '2025-12-31',
    status: 'expired',
    created_by: 'u3',
    assigned_to: 'u3',
    notes: 'Renewal in progress for 2026. New contract pending vendor quotes.',
    created_at: '2024-12-01T10:00:00Z',
    updated_at: '2025-01-01T09:00:00Z',
  },
  {
    id: 'c10',
    title: 'Web & App Development Services',
    vendor: 'Pixel Bridge Studio',
    description: 'Custom web and mobile app development for Lantern client portal. Includes UX design, development, testing, and 6-month post-launch support.',
    category: 'service',
    contract_value: 85000,
    start_date: '2025-03-01',
    end_date: '2025-11-30',
    status: 'terminated',
    created_by: 'u1',
    assigned_to: 'u2',
    notes: 'Terminated due to vendor performance issues. Final deliverables received.',
    created_at: '2025-02-15T11:00:00Z',
    updated_at: '2025-09-10T14:00:00Z',
  },
  {
    id: 'c11',
    title: 'Security Monitoring & Access Control',
    vendor: 'SafeGuard Systems',
    description: 'Installation and 3-year monitoring contract for security cameras, alarm systems, and keycard access control across 3 office locations.',
    category: 'service',
    contract_value: 22800,
    start_date: '2026-08-01',
    end_date: '2029-07-31',
    status: 'draft',
    created_by: 'u2',
    assigned_to: 'u3',
    notes: 'Awaiting board review of vendor proposal.',
    created_at: '2026-05-10T10:00:00Z',
    updated_at: '2026-05-10T10:00:00Z',
  },
  {
    id: 'c12',
    title: 'Immigrant Services Partnership Grant',
    vendor: 'Federal Office of Refugee Resettlement',
    description: 'Federal grant to expand immigrant and refugee services. Covers case management, language access, and employment readiness programming.',
    category: 'grant',
    contract_value: 400000,
    start_date: '2026-10-01',
    end_date: '2027-09-30',
    status: 'draft',
    created_by: 'u4',
    assigned_to: 'u1',
    notes: 'Notice of award received. Contract documents under legal review.',
    created_at: '2026-05-05T09:00:00Z',
    updated_at: '2026-05-18T16:00:00Z',
  },
]

export const MOCK_DOCUMENTS: ContractDocument[] = [
  {
    id: 'd1',
    contract_id: 'c1',
    file_name: 'CleanPro_ServiceAgreement_2026.pdf',
    file_size: 245760,
    mime_type: 'application/pdf',
    uploaded_by: 'u1',
    created_at: '2025-12-01T10:30:00Z',
  },
  {
    id: 'd2',
    contract_id: 'c1',
    file_name: 'CleanPro_InsuranceCertificate.pdf',
    file_size: 102400,
    mime_type: 'application/pdf',
    uploaded_by: 'u3',
    created_at: '2025-12-05T14:00:00Z',
  },
  {
    id: 'd3',
    contract_id: 'c2',
    file_name: 'Metro_LeaseAgreement_Executed.pdf',
    file_size: 512000,
    mime_type: 'application/pdf',
    uploaded_by: 'u2',
    created_at: '2024-06-15T11:00:00Z',
  },
  {
    id: 'd4',
    contract_id: 'c3',
    file_name: 'Youth_Grant_Award_Letter.pdf',
    file_size: 189440,
    mime_type: 'application/pdf',
    uploaded_by: 'u1',
    created_at: '2025-11-25T09:00:00Z',
  },
  {
    id: 'd5',
    contract_id: 'c3',
    file_name: 'Youth_Grant_Budget_Narrative.xlsx',
    file_size: 78848,
    mime_type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    uploaded_by: 'u4',
    created_at: '2025-12-01T15:00:00Z',
  },
  {
    id: 'd6',
    contract_id: 'c6',
    file_name: 'CityHealth_MOU_Draft_v2.docx',
    file_size: 156672,
    mime_type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    uploaded_by: 'u3',
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'd7',
    contract_id: 'c8',
    file_name: 'Deloitte_Engagement_Letter_FY2026.pdf',
    file_size: 204800,
    mime_type: 'application/pdf',
    uploaded_by: 'u1',
    created_at: '2026-05-16T09:00:00Z',
  },
  {
    id: 'd8',
    contract_id: 'c12',
    file_name: 'ORR_Notice_of_Award_FY2026.pdf',
    file_size: 331776,
    mime_type: 'application/pdf',
    uploaded_by: 'u4',
    created_at: '2026-05-06T11:00:00Z',
  },
]

export const MOCK_APPROVALS: Approval[] = [
  {
    id: 'a1',
    contract_id: 'c8',
    submitted_by: 'u1',
    reviewed_by: 'u2',
    status: 'approved',
    comments: 'Reviewed and confirmed budget alignment. Vendor has strong track record with nonprofits.',
    submitted_at: '2026-04-15T10:00:00Z',
    reviewed_at: '2026-05-15T09:00:00Z',
  },
  {
    id: 'a2',
    contract_id: 'c6',
    submitted_by: 'u3',
    reviewed_by: null,
    status: 'pending',
    comments: null,
    submitted_at: '2026-05-01T14:00:00Z',
    reviewed_at: null,
  },
  {
    id: 'a3',
    contract_id: 'c7',
    submitted_by: 'u4',
    reviewed_by: null,
    status: 'pending',
    comments: null,
    submitted_at: '2026-05-10T11:00:00Z',
    reviewed_at: null,
  },
  {
    id: 'a4',
    contract_id: 'c10',
    submitted_by: 'u1',
    reviewed_by: 'u2',
    status: 'approved',
    comments: 'Approved. Vendor selected via competitive bid process.',
    submitted_at: '2025-02-20T10:00:00Z',
    reviewed_at: '2025-02-28T15:00:00Z',
  },
  {
    id: 'a5',
    contract_id: 'c9',
    submitted_by: 'u3',
    reviewed_by: 'u1',
    status: 'approved',
    comments: 'Approved. Existing vendor relationship, no issues.',
    submitted_at: '2024-12-10T10:00:00Z',
    reviewed_at: '2024-12-15T11:00:00Z',
  },
  {
    id: 'a6',
    contract_id: 'c5',
    submitted_by: 'u2',
    reviewed_by: 'u1',
    status: 'approved',
    comments: 'Approved after comparing 3 vendor quotes. Best value.',
    submitted_at: '2024-08-20T09:00:00Z',
    reviewed_at: '2024-08-25T14:00:00Z',
  },
]

export const MOCK_AUDIT_ENTRIES: AuditEntry[] = [
  {
    id: 'ae1',
    user_id: 'u4',
    action: 'contract.created',
    target_type: 'contract',
    target_id: 'c12',
    metadata: { title: 'Immigrant Services Partnership Grant', status: 'draft' },
    created_at: '2026-05-18T16:00:00Z',
  },
  {
    id: 'ae2',
    user_id: 'u1',
    action: 'contract.updated',
    target_type: 'contract',
    target_id: 'c12',
    metadata: { field: 'notes', change: 'Added legal review note' },
    created_at: '2026-05-18T16:05:00Z',
  },
  {
    id: 'ae3',
    user_id: 'u2',
    action: 'contract.created',
    target_type: 'contract',
    target_id: 'c11',
    metadata: { title: 'Security Monitoring & Access Control', status: 'draft' },
    created_at: '2026-05-10T10:00:00Z',
  },
  {
    id: 'ae4',
    user_id: 'u4',
    action: 'approval.submitted',
    target_type: 'approval',
    target_id: 'a3',
    metadata: { contract_id: 'c7', contract_title: 'Staff Training Platform Subscription' },
    created_at: '2026-05-10T11:00:00Z',
  },
  {
    id: 'ae5',
    user_id: 'u4',
    action: 'document.uploaded',
    target_type: 'document',
    target_id: 'd8',
    metadata: { file_name: 'ORR_Notice_of_Award_FY2026.pdf', contract_id: 'c12' },
    created_at: '2026-05-06T11:00:00Z',
  },
  {
    id: 'ae6',
    user_id: 'u3',
    action: 'approval.submitted',
    target_type: 'approval',
    target_id: 'a2',
    metadata: { contract_id: 'c6', contract_title: 'Community Health Navigator Program MOU' },
    created_at: '2026-05-01T14:00:00Z',
  },
  {
    id: 'ae7',
    user_id: 'u1',
    action: 'document.uploaded',
    target_type: 'document',
    target_id: 'd7',
    metadata: { file_name: 'Deloitte_Engagement_Letter_FY2026.pdf', contract_id: 'c8' },
    created_at: '2026-05-16T09:00:00Z',
  },
  {
    id: 'ae8',
    user_id: 'u2',
    action: 'approval.reviewed',
    target_type: 'approval',
    target_id: 'a1',
    metadata: { contract_id: 'c8', decision: 'approved', contract_title: 'Financial Audit Services FY2026' },
    created_at: '2026-05-15T09:00:00Z',
  },
  {
    id: 'ae9',
    user_id: 'u1',
    action: 'contract.status_changed',
    target_type: 'contract',
    target_id: 'c8',
    metadata: { from: 'pending_approval', to: 'approved' },
    created_at: '2026-05-15T09:01:00Z',
  },
  {
    id: 'ae10',
    user_id: 'u4',
    action: 'contract.created',
    target_type: 'contract',
    target_id: 'c7',
    metadata: { title: 'Staff Training Platform Subscription', status: 'draft' },
    created_at: '2026-04-20T09:00:00Z',
  },
  {
    id: 'ae11',
    user_id: 'u1',
    action: 'contract.created',
    target_type: 'contract',
    target_id: 'c8',
    metadata: { title: 'Financial Audit Services FY2026', status: 'draft' },
    created_at: '2026-04-01T10:00:00Z',
  },
  {
    id: 'ae12',
    user_id: 'u1',
    action: 'approval.submitted',
    target_type: 'approval',
    target_id: 'a1',
    metadata: { contract_id: 'c8', contract_title: 'Financial Audit Services FY2026' },
    created_at: '2026-04-15T10:00:00Z',
  },
  {
    id: 'ae13',
    user_id: 'u3',
    action: 'contract.updated',
    target_type: 'contract',
    target_id: 'c6',
    metadata: { field: 'status', change: 'Submitted for approval' },
    created_at: '2026-05-01T13:55:00Z',
  },
  {
    id: 'ae14',
    user_id: 'u5',
    action: 'user.registered',
    target_type: 'user',
    target_id: 'u5',
    metadata: { email: 'david.walsh@lanterncommunity.org' },
    created_at: '2026-05-01T14:00:00Z',
  },
  {
    id: 'ae15',
    user_id: 'u1',
    action: 'contract.terminated',
    target_type: 'contract',
    target_id: 'c10',
    metadata: { title: 'Web & App Development Services', reason: 'Vendor performance issues' },
    created_at: '2025-09-10T14:00:00Z',
  },
]

export function getUserById(id: string): User | undefined {
  return MOCK_USERS.find((u) => u.id === id)
}

export function getContractById(id: string): Contract | undefined {
  return MOCK_CONTRACTS.find((c) => c.id === id)
}

export function getDocumentsByContractId(contractId: string): ContractDocument[] {
  return MOCK_DOCUMENTS.filter((d) => d.contract_id === contractId)
}

export function getApprovalsByContractId(contractId: string): Approval[] {
  return MOCK_APPROVALS.filter((a) => a.contract_id === contractId)
}

export function getAuditEntriesByContractId(contractId: string): AuditEntry[] {
  return MOCK_AUDIT_ENTRIES.filter((e) => e.target_id === contractId)
}

export function getPendingApprovals(): Array<{ approval: Approval; contract: Contract }> {
  return MOCK_APPROVALS.filter((a) => a.status === 'pending').map((a) => ({
    approval: a,
    contract: MOCK_CONTRACTS.find((c) => c.id === a.contract_id)!,
  }))
}

export function getExpiringContracts(withinDays: number): Contract[] {
  const today = new Date('2026-05-20')
  return MOCK_CONTRACTS.filter((c) => {
    if (!['active', 'approved'].includes(c.status)) return false
    const end = new Date(c.end_date)
    const diff = Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return diff >= 0 && diff <= withinDays
  }).sort((a, b) => new Date(a.end_date).getTime() - new Date(b.end_date).getTime())
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

export function daysUntil(dateStr: string): number {
  const today = new Date('2026-05-20')
  const end = new Date(dateStr)
  return Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}
