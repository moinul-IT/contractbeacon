import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getContractById } from '@/lib/mock-data'
import { ContractForm } from '@/components/contracts/contract-form'
import { ChevronRight } from 'lucide-react'

export default async function EditContractPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const contract = getContractById(id)
  if (!contract) return notFound()

  return (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <Link href="/contracts" style={{ fontSize: 13, color: 'var(--cb-text-secondary)', textDecoration: 'none' }}>
            Contracts
          </Link>
          <ChevronRight style={{ width: 14, height: 14, color: 'var(--cb-text-tertiary)' }} />
          <Link href={`/contracts/${id}`} style={{ fontSize: 13, color: 'var(--cb-text-secondary)', textDecoration: 'none', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const, display: 'inline-block' }}>
            {contract.title}
          </Link>
          <ChevronRight style={{ width: 14, height: 14, color: 'var(--cb-text-tertiary)' }} />
          <span style={{ fontSize: 13, color: 'var(--cb-text)' }}>Edit</span>
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>Edit Contract</h1>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>
          Update the contract details below.
        </p>
      </div>
      <ContractForm mode="edit" initialData={contract} />
    </div>
  )
}
