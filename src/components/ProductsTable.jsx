export default function ProductsTable({ products, loading }) {
  return (
    <div className="sl-card">
      <div className="sl-card-header">
        <h3>📦 Inventario</h3>
        <span className="sl-card-count">{products.length} productos</span>
      </div>
      <div className="sl-table-wrap">
        {loading ? (
          <div className="sl-loading">Cargando...</div>
        ) : (
          <table className="sl-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan={3} className="sl-empty">Sin productos</td></tr>
              ) : products.map(p => (
                <tr key={p.productId}>
                  <td className="sl-td-muted">#{p.productId}</td>
                  <td><strong>{p.productName}</strong></td>
                  <td>
                    <span
                      className="sl-stock"
                      style={{
                        color: p.stock <= 5
                          ? 'var(--danger)'
                          : p.stock <= 15
                          ? 'var(--warning)'
                          : 'var(--success)'
                      }}
                    >
                      {p.stock} uds
                    </span>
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
