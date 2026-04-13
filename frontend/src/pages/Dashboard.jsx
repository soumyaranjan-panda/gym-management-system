import { useState, useEffect } from 'react'
import { getStats } from '../services/api'

function Dashboard() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    activeMembers: 0,
    expiredMembers: 0,
    expiringSoonMembers: 0,
    totalRevenue: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await getStats()
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Members</h3>
          <div className="value">{stats.totalMembers}</div>
        </div>
        <div className="stat-card active">
          <h3>Active Memberships</h3>
          <div className="value">{stats.activeMembers}</div>
        </div>
        <div className="stat-card expiring">
          <h3>Expiring Soon</h3>
          <div className="value">{stats.expiringSoonMembers}</div>
        </div>
        <div className="stat-card expired">
          <h3>Expired</h3>
          <div className="value">{stats.expiredMembers}</div>
        </div>
        <div className="stat-card revenue">
          <h3>Total Revenue</h3>
          <div className="value">₹{stats.totalRevenue?.toFixed(2) || '0.00'}</div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard