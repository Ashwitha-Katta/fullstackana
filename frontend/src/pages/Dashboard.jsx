import { useState, useEffect } from 'react'
import axios from 'axios'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await axios.get('/api/analytics/dashboard')
        setData(response.data)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
    const interval = setInterval(fetchDashboard, 5000)
    return () => clearInterval(interval)
  }, [])

  if (loading) return <div className="loading">Loading dashboard...</div>
  if (error) return <div className="error">Error: {error}</div>
  if (!data) return <div className="loading">No data available</div>

  return (
    <div>
      <div className="metrics-grid">
        <div className="metric-card">
          <h3>Total Events</h3>
          <div className="value">{data.total_events.toLocaleString()}</div>
        </div>
        <div className="metric-card">
          <h3>Unique Users</h3>
          <div className="value">{data.unique_users.toLocaleString()}</div>
        </div>
        <div className="metric-card">
          <h3>Event Types</h3>
          <div className="value">{data.events_by_type.length}</div>
        </div>
        <div className="metric-card">
          <h3>Avg Events/User</h3>
          <div className="value">
            {data.unique_users > 0 ? (data.total_events / data.unique_users).toFixed(1) : 0}
          </div>
        </div>
      </div>

      <div className="chart-container">
        <h2>Events Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.events_over_time}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#667eea" name="Events" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h2>Events by Type</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.events_by_type}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="event_type" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#667eea" name="Count" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Dashboard
