import { Link } from 'react-router-dom'
 
export default function Home() {
  return (
    <div className="sl-hero">
      <div className="sl-hero-content">
        <div className="sl-hero-badge">Sistema de Gestión Logística</div>
        <h1>
          Conecta tu cadena<br />
          de suministro con <span>SmartLogix</span>
        </h1>
        <p>
          Plataforma B2B para gestión de inventario, pedidos y envíos
          en tiempo real. La solución para su negocio en un solo lugar!
        </p>
        <Link to="/login" className="sl-hero-btn">
          Acceder al Panel →
        </Link>
      </div>
    </div>
  )
}
