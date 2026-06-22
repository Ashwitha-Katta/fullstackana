import { useState, useEffect } from 'react'
import axios from 'axios'

function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    event_type: '',
    user_id: '',
    limit: 50
  })

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filters.event_type) params.append('event_type', filters.event_type)
      if (filters.user_id) params.append('user_id', filters.user_id)
      params.append('limit', filters.limit)

      const response = await axios.get(`/api/events?${params}`)
      setEvents(response.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
    const interval = setInterval(fetchEvents, 3000)
    return () => clearInterval(interval)
  }, [filters])

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div>
      <div className="chart-container">
        <h2>Filter Events</h2>
        <div className="form-group">
          <label>Event Type</label>
          <input
            type="text"
            name="event_type"
            placeholder="e.g., click, view, signup"
            value={filters.event_type}
            onChange={handleFilterChange}
          />
        </div>
        <div className="form-group">
          <label>User ID</label>
          <input
            type="text"
            name="user_id"
            placeholder="e.g., user123"
            value={filters.user_id}
            onChange={handleFilterChange}
          />
        </div>
      </div>

      {loading && <div className="loading">Loading events...</div>}
      {error && <div className="error">Error: {error}</div>}

      {!loading && (
        <div className="events-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Event Type</th>
                <th>User ID</th>
                <th>Timestamp</th>
                <th>Properties</th>
              </tr>
            </thead>
            <tbody>
              {events.map(event => (
                <tr key={event.id}>
                  <td>{event.id}</td>
                  <td><span className="event-type-badge">{event.event_type}</span></td>
                  <td>{event.user_id}</td>
                  <td>{new Date(event.timestamp).toLocaleString()}</td>
                  <td><code>{JSON.stringify(event.properties).substring(0, 50)}...</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Events
