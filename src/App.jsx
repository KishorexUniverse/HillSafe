import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './layouts/MainLayout.jsx'
import About from './pages/About.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ImageAnalysis from './pages/ImageAnalysis.jsx'
import Reports from './pages/Reports.jsx'
import RiskMap from './pages/RiskMap.jsx'
import Settings from './pages/Settings.jsx'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analysis" element={<ImageAnalysis />} />
        <Route path="/risk-map" element={<RiskMap />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/about" element={<About />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
