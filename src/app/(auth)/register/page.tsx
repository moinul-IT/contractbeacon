'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lightbulb } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push('/login')
  }

  const inputStyle: React.CSSProperties = {
    height: 40, background: '#fff',
    border: '1px solid rgba(0,0,0,0.12)',
    borderRadius: 8, padding: '0 12px',
    fontSize: 14, color: '#1A1A1A',
    width: '100%', outline: 'none',
    boxSizing: 'border-box', fontFamily: 'inherit',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 13, fontWeight: 500, color: '#1A1A1A', marginBottom: 6,
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F8F6' }}>
      <div style={{ width: '100%', maxWidth: 400, padding: '0 16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Lightbulb style={{ width: 22, height: 22, color: '#534AB7' }} />
            <span style={{ fontSize: 16, fontWeight: 600, color: '#1A1A1A' }}>ContractBeacon</span>
          </div>
          <p style={{ fontSize: 13, color: '#6B6B6B' }}>Lantern Community Services</p>
        </div>

        <div style={{ background: '#fff', border: '0.5px solid rgba(0,0,0,0.08)', borderRadius: 12, padding: 28 }}>
          <p style={{ fontSize: 18, fontWeight: 600, color: '#1A1A1A', marginBottom: 4 }}>Request access</p>
          <p style={{ fontSize: 13, color: '#6B6B6B', marginBottom: 24 }}>Create your account to get started</p>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input style={inputStyle} type="text" placeholder="Jane Smith" required />
              </div>
              <div>
                <label style={labelStyle}>Work Email</label>
                <input style={inputStyle} type="email" placeholder="you@lanterncommunity.org" required />
                <p style={{ fontSize: 12, color: '#9B9B9B', marginTop: 4 }}>Must be a @lanterncommunity.org email address</p>
              </div>
              <div>
                <label style={labelStyle}>Password</label>
                <input style={inputStyle} type="password" placeholder="••••••••" required />
              </div>
              <div>
                <label style={labelStyle}>Confirm Password</label>
                <input style={inputStyle} type="password" placeholder="••••••••" required />
              </div>
            </div>
            <button type="submit" style={{ width: '100%', height: 40, background: '#534AB7', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
              Create account
            </button>
            <p style={{ fontSize: 12, color: '#9B9B9B', textAlign: 'center', marginTop: 12 }}>
              Your account will be reviewed by an admin before activation.
            </p>
          </form>

          <p style={{ fontSize: 13, color: '#6B6B6B', textAlign: 'center', marginTop: 16 }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: '#534AB7', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
