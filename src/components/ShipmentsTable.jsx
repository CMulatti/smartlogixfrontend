import Badge from './Badge.jsx'
 
export default function ShipmentsTable({ shipments, loading, selectedId, onSelect }) {
  return (
    <div className="sl-card">
      <div className="sl-card-header">
        <h3>🚚 Envíos</h3>
        <span className="sl-card-count">Haz clic en una fila para cambiar su estado</span>
      </div>
      <div className="sl-table-wrap">
        {loading ? (
          <div className="sl-loading">Cargando...</div>
        ) : (
          <table className="sl-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Pedido</th>
                <th>Estado</th>
                <th>Empresa</th>
                <th>Dirección</th>
              </tr>
            </thead>
            <tbody>
              {shipments.length === 0 ? (
                <tr><td colSpan={5} className="sl-empty">Sin envíos</td></tr>
              ) : [...shipments].reverse().map(s => (
                <tr
                  key={s.shipmentId}
                  className={`sl-table-row-clickable ${selectedId === s.shipmentId ? 'selected' : ''}`}
                  onClick={() => onSelect(s)}
                  title="Clic para cambiar estado"
                >
                  <td className="sl-td-muted">#{s.shipmentId}</td>
                  <td>#{s.orderId}</td>
                  <td><Badge status={s.shipmentStatus} /></td>
                  <td className="sl-td-sm">{s.shippingCompany}</td>
                  <td className="sl-td-address">{s.shippingAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
