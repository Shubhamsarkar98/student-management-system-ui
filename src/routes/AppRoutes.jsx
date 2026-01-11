import { Routes, Route } from 'react-router-dom'

import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'

import AdminDashboard from '../pages/admin/Dashboard'
import StudentDashboard from '../pages/student/Dashboard'
import StudentApproval from '../pages/admin/StudentApproval'
import MarksManagement from '../pages/admin/MarksManagement'
import Reports from '../pages/admin/Reports'

import ProtectedRoute from '../components/ProtectedRoute'

function AppRoutes() {
  return (
    <Routes>
      
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

     
      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />


      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/approvals"
        element={
          <ProtectedRoute role="admin">
            <StudentApproval />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/marks"
        element={
          <ProtectedRoute role="admin">
            <MarksManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute role="admin">
            <Reports />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default AppRoutes
