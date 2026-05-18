
import Badge from './Badge.jsx'
 
export default function OrdersTable({ orders, loading }) {
  return (
    <div className="sl-card">
      <div className="sl-card-header">
        <h3>🧾 Pedidos</h3>
        <span className="sl-card-count">{orders.length} pedidos</span>
      </div>
      <div className="sl-table-wrap">
        {loading ? (
          <div className="sl-loading">Cargando...</div>
        ) : (
          <table className="sl-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan={4} className="sl-empty">Sin pedidos</td></tr>
              ) : [...orders].reverse().map(o => (
                <tr key={o.orderId}>
                  <td className="sl-td-muted">#{o.orderId}</td>
                  <td>Cliente {o.clientId}</td>
                  <td><Badge status={o.orderStatus} /></td>
                  <td className="sl-td-muted">
                    {o.createdAt ? new Date(o.createdAt).toLocaleDateString('es-CL') : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
 
