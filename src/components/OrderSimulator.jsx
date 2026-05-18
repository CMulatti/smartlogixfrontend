import { useState, useEffect } from 'react'
import { useApi } from '../hooks/useApi.js'

export default function OrderSimulator({ products, onOrderCreated }) {

  const { post } = useApi()

  const [clientId, setClientId] = useState('')
  const [items, setItems] = useState([{ productId: '', quantity: 1 }])
  const [shippingCompany, setShippingCompany] = useState('')
  const [shippingAddress, setShippingAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  //auto-clear messages after 2"
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => {
      setMessage(null) //ensures no old success message lingers
    }, 2000)
    return () => clearTimeout(timer)
  }, [message])

  const addItem = () =>
    setItems(prev => [...prev, { productId: '', quantity: 1 }])

  const removeItem = (idx) =>
    setItems(prev => prev.filter((_, i) => i !== idx))

  const updateItem = (idx, field, value) => {
    setItems(prev =>
      prev.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      )
    )
  }

  const setQty = (idx, delta) => {
    setItems(prev =>
      prev.map((item, i) =>
        i === idx
          ? { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) }
          : item
      )
    )
  }

  const reset = () => {
    setClientId('')
    setItems([{ productId: '', quantity: 1 }])
    setShippingCompany('')
    setShippingAddress('')
  }

  const handleSubmit = async () => {

    if (
      !clientId ||
      items.some(i => !i.productId) ||
      !shippingCompany ||
      !shippingAddress
    ) {
      setMessage({
        type: 'error',
        text: 'Por favor completa todos los campos'
      })
      return
    }
    setLoading(true)
    setMessage(null)

    try {
      const order = await post('http://localhost:8083/orders', {
        clientId: Number(clientId),
        items: items.map(i => ({
          productId: Number(i.productId),
          quantity: Number(i.quantity)
        })),
        shippingCompany,
        shippingAddress
      })
      setMessage({
        type: 'success',
        text: `Pedido #${order.orderId} creado. Envío generado automáticamente.`
      })
      reset()
      onOrderCreated()
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.message
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="sl-card">

      <div className="sl-card-header">
        <h3>📦 Generar Pedido</h3>
      </div>

      <div className="sl-card-body">

        {message && (
          <div
            className={`sl-alert sl-alert-${
              message.type === 'success' ? 'success' : 'error'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="sl-form-group">
          <label className="sl-label">ID Cliente</label>
          <input
            className="sl-input"
            type="number"
            min="1"
            placeholder="Ej: 1"
            value={clientId}
            onChange={e => setClientId(e.target.value)}
          />
        </div>

        <div className="sl-form-group">
          <label className="sl-label">Productos</label>

          {items.map((item, idx) => (
            <div key={idx} className="sl-item-row">

              <select
                className="sl-select"
                value={item.productId}
                onChange={e =>
                  updateItem(idx, 'productId', e.target.value)
                }
              >
                <option value="">Seleccionar producto...</option>

                {products.map(p => (
                  <option key={p.productId} value={p.productId}>
                    {p.productName} (stock: {p.stock})
                  </option>
                ))}
              </select>

              <div className="sl-qty">

                <button
                  className="sl-qty-btn"
                  onClick={() => setQty(idx, -1)}
                >
                  −
                </button>

                <input
                  className="sl-qty-input"
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={e =>
                    updateItem(idx, 'quantity', Number(e.target.value))
                  }
                />

                <button
                  className="sl-qty-btn"
                  onClick={() => setQty(idx, 1)}
                >
                  +
                </button>

              </div>

              {items.length > 1 && (
                <button
                  className="sl-remove-btn"
                  onClick={() => removeItem(idx)}
                >
                  ✕
                </button>
              )}

            </div>
          ))}

          <button
            className="sl-btn sl-btn-outline sl-btn-sm sl-btn-add-item"
            onClick={addItem}
          >
            + Agregar producto
          </button>
        </div>

        <div className="sl-form-group">
          <label className="sl-label">Empresa de envío</label>
          <input
            className="sl-input"
            placeholder="Ej: ChileExpress"
            value={shippingCompany}
            onChange={e => setShippingCompany(e.target.value)}
          />
        </div>

        <div className="sl-form-group">
          <label className="sl-label">Dirección de envío</label>
          <input
            className="sl-input"
            placeholder="Ej: Av. Providencia 1234, Santiago"
            value={shippingAddress}
            onChange={e => setShippingAddress(e.target.value)}
          />
        </div>

        <button
          className="sl-btn sl-btn-primary sl-btn-full"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Creando pedido...' : 'GENERAR PEDIDO'}
        </button>

      </div>
    </div>
  )
}
