import Link from 'next/link'
import { ContractForm } from '@/components/contracts/contract-form'
import { ChevronRight } from 'lucide-react'

export default function NewContractPage() {
  return (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <Link href="/contracts" style={{ fontSize: 13, color: 'var(--cb-text-secondary)', textDecoration: 'none' }}>
            Contracts
          </Link>
          <ChevronRight style={{ width: 14, height: 14, color: 'var(--cb-text-tertiary)' }} />
          <span style={{ fontSize: 13, color: 'var(--cb-text)' }}>New Contract</span>
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>New Contract</h1>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>
          Fill in the details below to create a new contract.
        </p>
      </div>
      <ContractForm mode="create" />
    </div>
  )
}
