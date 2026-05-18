
import { Navigate } from 'react-router-dom'
 
export default function ProtectedRoute({ children, requireAdmin = false }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated')
  const userRole = localStorage.getItem('userRole')
 
  if (!isAuthenticated) return <Navigate to="/login" />
  if (requireAdmin && userRole !== 'ADMIN') return <Navigate to="/" />
  return children
}
