import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/register'
import ClientDashboard from './pages/client/dashboard'
import FreelancerDashboard from './pages/freelancer/dashboard'
import AdminDashboard from './pages/admin/dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/client/dashboard" element={<ClientDashboard/>} />
        <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App