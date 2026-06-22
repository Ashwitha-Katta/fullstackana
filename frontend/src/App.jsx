import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import Dashboard from './pages/Dashboard'
import Events from './pages/Events'
import Retention from './pages/Retention'
import EventIngestor from './components/EventIngestor'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="container">
      <div className="header">
        <h1>📊 Real-Time Event Analytics</h1>
        <p>Track, analyze, and visualize user events in real-time</p>
      </div>

      <div className="nav-tabs">
        <button 
          className={`tab-button ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Events
        </button>
        <button 
          className={`tab-button ${activeTab === 'retention' ? 'active' : ''}`}
          onClick={() => setActiveTab('retention')}
        >
          Retention
        </button>
      </div>

      <EventIngestor />

      <div>
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'events' && <Events />}
        {activeTab === 'retention' && <Retention />}
      </div>
    </div>
  )
}

export default App
