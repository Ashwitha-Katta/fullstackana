import { useState } from 'react'
import axios from 'axios'

function EventIngestor() {
  const [formData, setFormData] = useState({
    event_type: 'click',
    user_id: '',
    property_key: '',
    property_value: ''
  })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.user_id || !formData.event_type) {
      setMessage('⚠️ Event type and user ID are required')
      return
    }

    setLoading(true)
    try {
      const payload = {
        event_type: formData.event_type,
        user_id: formData.user_id,
        properties: formData.property_key ? { [formData.property_key]: formData.property_value } : {}
      }

      await axios.post('/api/events', payload)
      setMessage('✓ Event sent successfully')
      setFormData({ event_type: 'click', user_id: '', property_key: '', property_value: '' })
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chart-container" style={{ marginBottom: '30px' }}>
      <h2>Send Test Event</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group">
            <label>Event Type</label>
            <select name="event_type" value={formData.event_type} onChange={handleChange}>
              <option>click</option>
              <option>view</option>
              <option>signup</option>
              <option>purchase</option>
              <option>login</option>
              <option>logout</option>
            </select>
          </div>

          <div className="form-group">
            <label>User ID</label>
            <input
              type="text"
              name="user_id"
              placeholder="e.g., user123"
              value={formData.user_id}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Property Key (optional)</label>
            <input
              type="text"
              name="property_key"
              placeholder="e.g., page_name"
              value={formData.property_key}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Property Value</label>
            <input
              type="text"
              name="property_value"
              placeholder="e.g., home"
              value={formData.property_value}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="button" disabled={loading}>
          {loading ? 'Sending...' : 'Send Event'}
        </button>

        {message && <div style={{ marginTop: '10px', color: message.includes('✓') ? '#4caf50' : '#f44336', fontWeight: 'bold' }}>{message}</div>}
      </form>
    </div>
  )
}

export default EventIngestor
