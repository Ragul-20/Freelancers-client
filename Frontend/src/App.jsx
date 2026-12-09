
import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/login'
import Register from './pages/register'

import AdminDashboard from './pages/admin/dashboard'
import AdminUsers from './pages/admin/users'
import AdminReports from './pages/admin/reports'
import AdminSettings from './pages/admin/settings'

import ClientLayout from './components/ClientLayout'
import ClientDashboard from './pages/client/dashboard'
import ClientProjects from './pages/client/projects'
import ClientPayments from './pages/client/payments'
import ClientProfile from './pages/client/profile'
import ClientProposals from './pages/client/proposals'
import ClientWorkspace from './pages/client/workspace'

import FreelancerLayout from './components/FreelancerLayout'
import FreelancerDashboard from './pages/freelancer/dashboard'
import FreelancerProjects from './pages/freelancer/projects'
import FreelancerPayments from './pages/freelancer/payments'
import FreelancerProfile from './pages/freelancer/profile'
import FreelancerProposals from './pages/freelancer/proposals'
import FreelancerReviews from './pages/freelancer/reviews'
import FreelancerWorkspace from './pages/freelancer/workspace'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/reports" element={<AdminReports />} />
                <Route path="/admin/settings" element={<AdminSettings />} />

                <Route path="/client" element={<ClientLayout />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<ClientDashboard />} />
                    <Route path="projects" element={<ClientProjects />} />
                    <Route path="payments" element={<ClientPayments />} />
                    <Route path="profile" element={<ClientProfile />} />
                    <Route path="proposals" element={<ClientProposals />} />
                    <Route path="workspace" element={<ClientWorkspace />} />
                </Route>

                <Route path="/freelancer" element={<FreelancerLayout />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<FreelancerDashboard />} />
                    <Route path="projects" element={<FreelancerProjects />} />
                    <Route path="payments" element={<FreelancerPayments />} />
                    <Route path="profile" element={<FreelancerProfile />} />
                    <Route path="proposals" element={<FreelancerProposals />} />
                    <Route path="reviews" element={<FreelancerReviews />} />
                    <Route path="workspace" element={<FreelancerWorkspace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
