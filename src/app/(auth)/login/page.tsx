'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lightbulb } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('moinul.khan@lanterncommunity.org')
  const [password, setPassword] = useState('password')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push('/dashboard')
  }

  const inputStyle: React.CSSProperties = {
    height: 40, background: '#fff',
    border: '1px solid rgba(0,0,0,0.12)',
    borderRadius: 8, padding: '0 12px',
    fontSize: 14, color: '#1A1A1A',
    width: '100%', outline: 'none',
    boxSizing: 'border-box', fontFamily: 'inherit',
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F8F6' }}>
      <div style={{ width: '100%', maxWidth: 400, padding: '0 16px' }}>
        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Lightbulb style={{ width: 22, height: 22, color: '#534AB7' }} />
            <span style={{ fontSize: 16, fontWeight: 600, color: '#1A1A1A' }}>ContractBeacon</span>
          </div>
          <p style={{ fontSize: 13, color: '#6B6B6B' }}>Lantern Community Services</p>
        </div>

        {/* Card */}
        <div style={{ background: '#fff', border: '0.5px solid rgba(0,0,0,0.08)', borderRadius: 12, padding: 28 }}>
          <p style={{ fontSize: 18, fontWeight: 600, color: '#1A1A1A', marginBottom: 4 }}>Sign in</p>
          <p style={{ fontSize: 13, color: '#6B6B6B', marginBottom: 24 }}>Enter your credentials to access your account</p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#1A1A1A', marginBottom: 6 }}>Email</label>
              <input style={inputStyle} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@lanterncommunity.org" required />
            </div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: '#1A1A1A' }}>Password</label>
                <Link href="#" style={{ fontSize: 12, color: '#534AB7', textDecoration: 'none' }}>Forgot password?</Link>
              </div>
              <input style={inputStyle} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            </div>
            <button type="submit" style={{ width: '100%', height: 40, background: '#534AB7', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
              Sign in
            </button>
          </form>

          <p style={{ fontSize: 13, color: '#6B6B6B', textAlign: 'center', marginTop: 16 }}>
            Don&apos;t have an account?{' '}
            <Link href="/register" style={{ color: '#534AB7', textDecoration: 'none', fontWeight: 500 }}>Request access</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
