import { useState } from 'react'
import { useNavigate, Link, Navigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  //If already logged in, redirect away from login page
  const isAuthenticated = localStorage.getItem('isAuthenticated')
  const userRole = localStorage.getItem('userRole')
  if (isAuthenticated) {
    return userRole === 'ADMIN' ? <Navigate to="/admin" /> : <Navigate to="/" />
  }

  const [formData, setFormData] = useState({ username: '', password: '' })
  const [touched, setTouched] = useState({ username: false, password: false })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const errors = {
    username: !formData.username.trim() ? 'Este campo es obligatorio' : '',
    password: !formData.password ? 'Este campo es obligatorio' : ''
  }

  const isValid = (field) => !errors[field]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleBlur = (e) => {
    setTouched(prev => ({ ...prev, [e.target.name]: true }))
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setTouched({ username: true, password: true })
    if (!isValid('username') || !isValid('password')) return

    setLoading(true)
    try {
      const response = await fetch('http://localhost:8081/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Credenciales incorrectas')
      }

      const data = await response.json()
      localStorage.setItem('token', data.token)
      localStorage.setItem('username', data.username)
      localStorage.setItem('userRole', data.role)
      localStorage.setItem('isAuthenticated', 'true')

      navigate(data.role === 'ADMIN' ? '/admin' : '/')
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="sl-login-page">
      <div className="sl-login-card">
        <h2>Bienvenido</h2>
        <p>Ingresa tus credenciales para acceder al panel</p>

        {error && (
          <div className="sl-alert sl-alert-error">⚠️ {error}</div>
        )}

        <form onSubmit={handleLogin} noValidate>
          <div className="sl-form-group">
            <label className="sl-label">Usuario</label>
            <input
              className="sl-input"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              placeholder="Ej: admin"
              style={touched.username && !isValid('username') ? { borderColor: '#e5484d' } : {}}
            />
            {touched.username && errors.username && (
              <span style={{ color: '#e5484d', fontSize: '0.8rem' }}>{errors.username}</span>
            )}
          </div>

          <div className="sl-form-group">
            <label className="sl-label">Contraseña</label>
            <input
              className="sl-input"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              placeholder="••••••••"
              style={touched.password && !isValid('password') ? { borderColor: '#e5484d' } : {}}
            />
            {touched.password && errors.password && (
              <span style={{ color: '#e5484d', fontSize: '0.8rem' }}>{errors.password}</span>
            )}
          </div>

          <button
            type="submit"
            className="sl-btn sl-btn-primary sl-btn-full"
            style={{ marginTop: '0.5rem' }}
            disabled={loading}
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión →'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px', fontSize: '0.8rem', color: '#64748b' }}>
          <strong>Credenciales de prueba:</strong><br />
          Admin: <code>admin / admin1234</code><br />
          Usuario: <code>pedro / pedro1234</code>
        </div>
      </div>
    </div>
  )
}
