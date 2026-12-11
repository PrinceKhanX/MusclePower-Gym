import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, CreditCard, User, Save, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { memberService } from '../services/member.js'
import { adminService } from '../services/admin.js'
import './Dashboard.css'

export default function MemberDashboard() {
  const [member, setMember] = useState(null)
  const [plans, setPlans] = useState([])
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saveMsg, setSaveMsg] = useState('')
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'member') {
      navigate('/')
      return
    }
    loadData()
  }, [user, navigate])

  const loadData = async () => {
    try {
      const [memberRes, plansRes] = await Promise.all([
        memberService.getMe(),
        adminService.getPlans(),
      ])
      setMember(memberRes.member)
      setPlans(plansRes.plans || [])
      setForm({
        name: memberRes.member.name,
        phone: memberRes.member.phone || '',
        address: memberRes.member.address || '',
      })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaveMsg('')
    try {
      await memberService.updateMe({ name: form.name, phone: form.phone, address: form.address })
      await loadData()
      setEditing(false)
      setSaveMsg('Profile updated')
    } catch (err) {
      setError(err.response?.data?.error || 'Update failed')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (loading) return <div className="dashboard"><div className="container"><p>Loading...</p></div></div>
  if (error) return <div className="dashboard"><div className="container"><p className="error">{error}</p></div></div>

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <p className="section-eyebrow">Member Area</p>
            <h1>My Dashboard</h1>
          </div>
          <span className="dashboard-badge member"><User size={16} /> Member</span>
        </div>

        <div className="dashboard-grid member-grid">
          <div className="dashboard-card member-profile">
            <div className="card-header">
              <h3>Profile</h3>
              {!editing ? (
                <button onClick={() => setEditing(true)} className="btn-icon"><Edit size={16} /></button>
              ) : (
                <button onClick={handleSave} className="btn-icon"><Save size={16} /></button>
              )}
            </div>
            {editing ? (
              <div className="profile-form">
                <label>Name <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Phone <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
                <label>Address <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
              </div>
            ) : (
              <>
                <div className="profile-row"><span>Name</span><strong>{member.name}</strong></div>
                <div className="profile-row"><span>Email</span><strong>{member.email}</strong></div>
                <div className="profile-row"><span>Phone</span><strong>{member.phone || '—'}</strong></div>
                <div className="profile-row"><span>Address</span><strong>{member.address || '—'}</strong></div>
              </>
            )}
            {saveMsg && <p className="save-msg">{saveMsg}</p>}
          </div>

          <div className="dashboard-card">
            <h3><CreditCard size={18} /> Available Plans</h3>
            {plans.length === 0 ? (
              <p className="placeholder-note">No plans available.</p>
            ) : (
              <ul className="data-list">
                {plans.map((p) => (
                  <li key={p.id}>
                    <strong>{p.name}</strong> — ${p.price} / {p.duration}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="dashboard-card">
            <h3><CalendarDays size={18} /> Membership Status</h3>
            <p className="placeholder-note">Contact admin to activate or manage your membership.</p>
            <button onClick={handleLogout} className="btn btn-outline" style={{ marginTop: 16 }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
