import { useState, useEffect } from 'react'
import UserSelector from './components/UserSelector'
import FlagDisplay from './components/FlagDisplay'
import FeatureDemo from './components/FeatureDemo'

const API_BASE_URL = 'http://localhost:3001'

function App() {
  const [selectedUser, setSelectedUser] = useState('regular-user-456')
  const [flags, setFlags] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch available users
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/users`)
      .then(res => res.json())
      .then(data => {
        setUsers(data.users)
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to connect to backend. Make sure the server is running on port 3001.')
        setLoading(false)
      })
  }, [])

  // Fetch flags when user changes
  useEffect(() => {
    if (selectedUser) {
      fetch(`${API_BASE_URL}/api/flags/${selectedUser}`)
        .then(res => res.json())
        .then(data => {
          setFlags(data)
          setError(null)
        })
        .catch(err => {
          setError('Failed to fetch flags. Make sure flagd is running and backend is connected.')
        })
    }
  }, [selectedUser])

  // Auto-refresh flags every 2 seconds to show real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (selectedUser) {
        fetch(`${API_BASE_URL}/api/flags/${selectedUser}`)
          .then(res => res.json())
          .then(data => setFlags(data))
          .catch(() => {})
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [selectedUser])

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading...</div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🚩 flagd Feature Flags Demo</h1>
        <p className="subtitle">
          Real-time feature flagging with user targeting and progressive rollouts
        </p>
      </header>

      <main className="main-content">
        <UserSelector
          users={users}
          selectedUser={selectedUser}
          onUserChange={setSelectedUser}
        />

        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}

        {flags && (
          <>
            <div className="user-info">
              <h2>Current User: <span className="user-id">{flags.userId}</span></h2>
              <p className="user-role">Role: <span className="role-badge">{flags.role}</span></p>
            </div>

            <div className="flags-section">
              <h2>Feature Flags Status</h2>
              <div className="flags-grid">
                <FlagDisplay
                  name="new-checkout-flow"
                  value={flags.flags['new-checkout-flow']}
                  type="boolean"
                  description="New streamlined checkout experience"
                />
                <FlagDisplay
                  name="premium-features"
                  value={flags.flags['premium-features']}
                  type="boolean"
                  description="Access to premium features"
                />
                <FlagDisplay
                  name="experimental-ui"
                  value={flags.flags['experimental-ui']}
                  type="boolean"
                  description="30% rollout of experimental UI design"
                />
                <FlagDisplay
                  name="personalized-banner"
                  value={flags.flags['personalized-banner']}
                  type="string"
                  description="Personalized welcome message"
                />
              </div>
            </div>

            <FeatureDemo flags={flags.flags} />
          </>
        )}
      </main>

      <footer className="footer">
        <p>
          💡 <strong>Try this:</strong> Edit <code>flagd-config/flags.json</code> and watch the flags update in real-time!
        </p>
      </footer>
    </div>
  )
}

export default App

