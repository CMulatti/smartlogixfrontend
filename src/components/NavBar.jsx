import { Link, useNavigate } from 'react-router-dom'
 
export default function NavBar() {
  const navigate = useNavigate()
  const isAuthenticated = localStorage.getItem('isAuthenticated')
  const username = localStorage.getItem('username')
  const userRole = localStorage.getItem('userRole')
 
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userRole')
    navigate('/')
  }
 
  return (
    <nav className="sl-nav">
      <Link to="/" className="sl-nav-brand">
        📦 Smart<span>Logix</span>
      </Link>
 
      <div className="sl-nav-links">
        {isAuthenticated && userRole === 'ADMIN' && (
          <Link to="/admin" className="sl-nav-link">Panel Admin</Link>
        )}
 
        {isAuthenticated && (
          <span className="sl-nav-user">👤 {username}</span>
        )}
 
        {!isAuthenticated ? (
          <Link to="/login" className="sl-nav-link sl-nav-btn">Ingresar</Link>
        ) : (
          <button
            className="sl-nav-link sl-nav-btn"
            onClick={handleLogout}
            style={{ border: 'none', cursor: 'pointer' }}
          >
            Cerrar Sesión
          </button>
        )}
      </div>
    </nav>
  )
}
