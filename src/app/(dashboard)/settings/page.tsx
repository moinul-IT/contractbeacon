'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { CURRENT_USER } from '@/lib/mock-data'
import { RoleBadge, UserStatusBadge } from '@/components/contracts/status-badge'

const card: React.CSSProperties = {
  background: 'var(--cb-bg)', border: '0.5px solid var(--cb-border)',
  borderRadius: 'var(--cb-radius-lg)', padding: 24, marginBottom: 20,
}

const inputStyle: React.CSSProperties = {
  height: 40, background: 'var(--cb-bg)',
  border: '1px solid var(--cb-border)', borderRadius: 'var(--cb-radius)',
  padding: '0 12px', fontSize: 14, color: 'var(--cb-text)',
  width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit',
}

const readonlyStyle: React.CSSProperties = {
  ...inputStyle, background: 'var(--cb-bg-secondary)', color: 'var(--cb-text-secondary)', cursor: 'not-allowed',
}

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 500,
  color: 'var(--cb-text)', marginBottom: 6,
}

const helperStyle: React.CSSProperties = {
  fontSize: 12, color: 'var(--cb-text-tertiary)', marginTop: 4,
}

const initials = CURRENT_USER.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2)

export default function SettingsPage() {
  const [fullName, setFullName] = useState(CURRENT_USER.full_name)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Profile updated successfully.')
  }

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all password fields.')
      return
    }
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match.')
      return
    }
    toast.success('Password changed successfully.')
    setCurrentPassword(''); setNewPassword(''); setConfirmPassword('')
  }

  return (
    <div style={{ maxWidth: 560 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>Settings</h1>
        <p style={{ fontSize: 14, color: 'var(--cb-text-secondary)', marginTop: 4 }}>
          Manage your account preferences.
        </p>
      </div>

      {/* Profile card */}
      <div style={card}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Profile</p>

        {/* Avatar row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'var(--cb-accent-light)', color: 'var(--cb-accent-text)',
            fontSize: 14, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            {initials}
          </div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--cb-text)', lineHeight: 1.2 }}>{CURRENT_USER.full_name}</p>
            <p style={{ fontSize: 12, color: 'var(--cb-text-secondary)', marginTop: 2 }}>{CURRENT_USER.email}</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile}>
          <div style={{ display: 'grid', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input style={inputStyle} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input style={readonlyStyle} value={CURRENT_USER.email} readOnly />
              <p style={helperStyle}>Email cannot be changed. Contact an admin.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Role</label>
                <div style={{ height: 40, display: 'flex', alignItems: 'center' }}>
                  <RoleBadge role={CURRENT_USER.role} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Status</label>
                <div style={{ height: 40, display: 'flex', alignItems: 'center' }}>
                  <UserStatusBadge status={CURRENT_USER.status} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', background: 'var(--cb-accent)', color: '#fff', border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
            >
              Save changes
            </button>
          </div>
        </form>
      </div>

      {/* Password card */}
      <div style={card}>
        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cb-text)', marginBottom: 20 }}>Change password</p>
        <form onSubmit={handleChangePassword}>
          <div style={{ display: 'grid', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={labelStyle}>Current Password</label>
              <input style={inputStyle} type="password" placeholder="••••••••" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>New Password</label>
              <input style={inputStyle} type="password" placeholder="••••••••" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Confirm New Password</label>
              <input style={inputStyle} type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              style={{ padding: '8px 16px', borderRadius: 'var(--cb-radius)', border: '1px solid var(--cb-border-hover)', background: 'transparent', fontSize: 13, color: 'var(--cb-text)', cursor: 'pointer' }}
            >
              Update password
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
