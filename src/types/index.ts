export type UserRole = 'admin' | 'manager' | 'viewer'
export type UserStatus = 'pending' | 'active' | 'inactive'
export type ContractStatus = 'draft' | 'pending_approval' | 'approved' | 'active' | 'expired' | 'terminated'
export type ContractCategory = 'service' | 'lease' | 'grant' | 'procurement' | 'mou' | 'other'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface User {
  id: string
  email: string
  full_name: string
  role: UserRole
  status: UserStatus
  created_at: string
}

export interface Contract {
  id: string
  title: string
  vendor: string
  description: string
  category: ContractCategory
  contract_value: number
  start_date: string
  end_date: string
  status: ContractStatus
  created_by: string
  assigned_to: string
  notes: string
  created_at: string
  updated_at: string
}

export interface ContractDocument {
  id: string
  contract_id: string
  file_name: string
  file_size: number
  mime_type: string
  uploaded_by: string
  created_at: string
}

export interface Approval {
  id: string
  contract_id: string
  submitted_by: string
  reviewed_by: string | null
  status: ApprovalStatus
  comments: string | null
  submitted_at: string
  reviewed_at: string | null
}

export interface AuditEntry {
  id: string
  user_id: string
  action: string
  target_type: string
  target_id: string
  metadata: Record<string, any>
  created_at: string
}
