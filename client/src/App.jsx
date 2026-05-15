import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Vehicles from './pages/Vehicles'
import Drivers from './pages/Drivers'
import Trips from './pages/Trips'
import './App.css'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [currentPage, setCurrentPage] = useState('vehicles')

  useEffect(() => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('username')
    if (token && user) {
      setIsLoggedIn(true)
      setUsername(user)
    }
  }, [])

  if (!isLoggedIn) {
    return <Login onLogin={(token, user) => {
      setIsLoggedIn(true)
      setUsername(user)
    }} />
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">🚍 Matatu Fleet</h1>
          <div className="nav-buttons">
            <button className={`nav-btn ${currentPage === 'vehicles' ? 'active' : ''}`} onClick={() => setCurrentPage('vehicles')}>Vehicles</button>
            <button className={`nav-btn ${currentPage === 'drivers' ? 'active' : ''}`} onClick={() => setCurrentPage('drivers')}>Drivers</button>
            <button className={`nav-btn ${currentPage === 'trips' ? 'active' : ''}`} onClick={() => setCurrentPage('trips')}>Trips</button>
            <span style={{ color: 'white', marginLeft: '20px' }}>👤 {username}</span>
            <button className="nav-btn logout-btn" onClick={() => {
              localStorage.removeItem('token')
              localStorage.removeItem('username')
              setIsLoggedIn(false)
            }}>Logout</button>
          </div>
        </div>
      </nav>
      <div className="page-content">
        {currentPage === 'vehicles' && <Vehicles />}
        {currentPage === 'drivers' && <Drivers />}
        {currentPage === 'trips' && <Trips />}
      </div>
    </div>
  )
}