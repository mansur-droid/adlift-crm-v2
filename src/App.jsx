import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ClientSubmissions from './pages/ClientSubmissions'
import LeadManagement from './pages/LeadManagement'
import ColdCalling from './pages/ColdCalling'
import AdvertisingSpecialists from './pages/AdvertisingSpecialists'
import ImportsExports from './pages/ImportsExports'
import Settings from './pages/Settings'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/client-submissions" element={<ClientSubmissions />} />
        <Route path="/lead-management" element={<LeadManagement />} />
        <Route path="/cold-calling" element={<ColdCalling />} />
        <Route path="/advertising-specialists" element={<AdvertisingSpecialists />} />
        <Route path="/imports-exports" element={<ImportsExports />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  )
}

export default App
