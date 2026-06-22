import { useState, useEffect } from 'react'
import axios from 'axios'

function Retention() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchRetention = async () => {
      try {
        const response = await axios.get('/api/analytics/retention')
        setData(response.data)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRetention()
  }, [])

  if (loading) return <div className="loading">Loading retention data...</div>
  if (error) return <div className="error">Error: {error}</div>
  if (!data || data.length === 0) return <div className="loading">No retention data available</div>

  return (
    <div>
      <div className="chart-container">
        <h2>7-Day Retention by Cohort</h2>
        <div className="retention-table">
          <table>
            <thead>
              <tr>
                <th>Cohort Date</th>
                <th>Cohort Size</th>
                <th>Day 0</th>
                <th>Day 1</th>
                <th>Day 2</th>
                <th>Day 3</th>
                <th>Day 4</th>
                <th>Day 5</th>
                <th>Day 6</th>
                <th>Day 7</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.first_date}</td>
                  <td>{row.cohort_size}</td>
                  <td className="retention-pct">{row.day_0_pct}%</td>
                  <td className="retention-pct">{row.day_1_pct}%</td>
                  <td className="retention-pct">{row.day_2_pct}%</td>
                  <td className="retention-pct">{row.day_3_pct}%</td>
                  <td className="retention-pct">{row.day_4_pct}%</td>
                  <td className="retention-pct">{row.day_5_pct}%</td>
                  <td className="retention-pct">{row.day_6_pct}%</td>
                  <td className="retention-pct">{row.day_7_pct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Retention
