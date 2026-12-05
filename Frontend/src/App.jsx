
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/login'
import Register from './pages/register'

import AdminDashboard from './pages/admin/dashboard'
import AdminUsers from './pages/admin/users'
import AdminReports from './pages/admin/reports'


import ClientDashboard from './pages/client/dashboard'
import ClientProjects from './pages/client/projects'
import ClientPayments from './pages/client/payments'
import ClientProfile from './pages/client/profile'
import ClientProposals from './pages/client/proposals'
import ClientWorkspace from './pages/client/workspace'

import FreelancerDashboard from './pages/freelancer/dashboard'
import FreelancerProjects from './pages/freelancer/projects'
import FreelancerPayments from './pages/freelancer/payments'
import FreelancerProfile from './pages/freelancer/profile'
import FreelancerProposals from './pages/freelancer/proposals'
import FreelancerReviews from './pages/freelancer/reviews'
import FreelancerWorkspace from './pages/freelancer/workspace'
import AdminSettings from './pages/admin/settings'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/reports" element={<AdminReports />} />
                <Route path="/admin/settings" element={<AdminSettings />} />

                <Route path="/client/dashboard" element={<ClientDashboard />} />
                <Route path="/client/projects" element={<ClientProjects />} />
                <Route path="/client/payments" element={<ClientPayments />} />
                <Route path="/client/profile" element={<ClientProfile />} />
                <Route path="/client/proposals" element={<ClientProposals />} />
                <Route path="/client/workspace" element={<ClientWorkspace />} />

                <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
                <Route path="/freelancer/projects" element={<FreelancerProjects />} />
                <Route path="/freelancer/payments" element={<FreelancerPayments />} />
                <Route path="/freelancer/profile" element={<FreelancerProfile />} />
                <Route path="/freelancer/proposals" element={<FreelancerProposals />} />
                <Route path="/freelancer/reviews" element={<FreelancerReviews />} />
                <Route path="/freelancer/workspace" element={<FreelancerWorkspace />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
