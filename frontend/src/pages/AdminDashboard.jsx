import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, CreditCard, FileText, Activity, ShieldCheck, Plus, Trash2, Edit } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { adminService } from '../services/admin.js'
import './Dashboard.css'

const widgets = [
  { icon: Users, title: 'Total Members', key: 'totalMembers' },
  { icon: CreditCard, title: 'Active Memberships', key: 'activeMemberships' },
  { icon: FileText, title: 'Membership Plans', key: 'totalPlans' },
  { icon: Activity, title: 'Training Programs', key: 'totalPrograms' },
]

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [members, setMembers] = useState([])
  const [programs, setPrograms] = useState([])
  const [plans, setPlans] = useState([])
  const [memberships, setMemberships] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      return
    }
    loadData()
  }, [user, navigate])

  const loadData = async () => {
    try {
      const [statsRes, membersRes, programsRes, plansRes, membershipsRes] = await Promise.all([
        adminService.getStats(),
        adminService.getMembers(),
        adminService.getPrograms(),
        adminService.getPlans(),
        adminService.getMemberships(),
      ])
      setStats(statsRes)
      setMembers(membersRes.members || [])
      setPrograms(programsRes.programs || [])
      setPlans(plansRes.plans || [])
      setMemberships(membershipsRes.memberships || [])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="dashboard"><div className="container"><p>Loading...</p></div></div>
  if (error) return <div className="dashboard"><div className="container"><p className="error">{error}</p></div></div>

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <p className="section-eyebrow">Admin Panel</p>
            <h1>Dashboard</h1>
          </div>
          <span className="dashboard-badge"><ShieldCheck size={16} /> Administrator</span>
        </div>

        <div className="dashboard-widgets">
          {widgets.map((w) => (
            <div key={w.title} className="widget">
              <w.icon size={26} />
              <span className="widget-value">{stats?.[w.key] || 0}</span>
              <span className="widget-title">{w.title}</span>
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Recent Members ({members.length})</h3>
            {members.length === 0 ? (
              <p className="placeholder-note">No members yet.</p>
            ) : (
              <table className="data-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
                <tbody>
                  {members.slice(0, 5).map((m) => (
                    <tr key={m.id}><td>{m.name}</td><td>{m.email}</td><td>{m.role}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="dashboard-card">
            <h3>Membership Plans ({plans.length})</h3>
            {plans.length === 0 ? (
              <p className="placeholder-note">No plans yet.</p>
            ) : (
              <table className="data-table">
                <thead><tr><th>Name</th><th>Price</th><th>Duration</th></tr></thead>
                <tbody>
                  {plans.map((p) => (
                    <tr key={p.id}><td>{p.name}</td><td>${p.price}</td><td>{p.duration}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="dashboard-card">
            <h3>Training Programs ({programs.length})</h3>
            {programs.length === 0 ? (
              <p className="placeholder-note">No programs yet.</p>
            ) : (
              <ul className="data-list">
                {programs.map((p) => (
                  <li key={p.id}>{p.name}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="dashboard-card">
            <h3>Membership Records ({memberships.length})</h3>
            {memberships.length === 0 ? (
              <p className="placeholder-note">No memberships yet.</p>
            ) : (
              <table className="data-table">
                <thead><tr><th>Member</th><th>Plan</th><th>Status</th></tr></thead>
                <tbody>
                  {memberships.slice(0, 5).map((m) => (
                    <tr key={m.id}><td>{m.member_name}</td><td>{m.plan_name}</td><td>{m.status}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
