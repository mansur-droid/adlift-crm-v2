import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.png'

const menuItems = [
  { path: '/', label: 'Dashboard', icon: '📊' },
  { path: '/client-submissions', label: 'Client Submissions', icon: '📝' },
  { path: '/lead-management', label: 'Lead Management', icon: '👥' },
  { path: '/cold-calling', label: 'Cold Calling', icon: '📞' },
  { path: '/advertising-specialists', label: 'Advertising Specialists', icon: '🎯' },
  { path: '/imports-exports', label: 'Imports / Exports', icon: '📥' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <img src={logo} alt="AdLift Logo" className="sidebar-logo" />
        <div className="sidebar-brand">
          <h1>AdLift CRM</h1>
          <p>v2.0</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
