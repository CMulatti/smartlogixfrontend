import { useState, useEffect } from 'react'
import { useApi } from '../hooks/useApi.js'
import Badge from './Badge.jsx'

const STATUS_TRANSITIONS = {
  pendiente: ['en_transito'],
  en_transito: ['entregado'],
  entregado: []
}

export default function ShipmentSimulator({
  selectedShipment,
  onStatusChanged,
  onClear
}) {

  const availableStatuses =
  STATUS_TRANSITIONS[selectedShipment?.shipmentStatus] || []  

  const { put } = useApi()

  const [newStatus, setNewStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  

  //clear old messages when changing shipment
  useEffect(() => {
    setMessage(null)
    setNewStatus('')
  }, [selectedShipment])

  const handleChange = async () => {
    if (!newStatus) {
      setMessage({
        type: 'error',
        text: 'Selecciona un nuevo estado'
      })
      return
    }
    if (newStatus === selectedShipment.shipmentStatus) {
      setMessage({
        type: 'error',
        text: 'El envío ya tiene ese estado'
      })
      return
    }
    setLoading(true)
    setMessage(null)

    try {

      await put(
        `http://localhost:8084/shipments/${selectedShipment.shipmentId}/status`,
        { newStatus }
      )
      // show success message
      setMessage({
        type: 'success',
        text: `✅ Envío #${selectedShipment.shipmentId} actualizado a "${newStatus}"`
      })
      setNewStatus('')

      //wait before refreshing
      setTimeout(() => {
        onStatusChanged()
        setMessage(null)
      }, 1000)

    } catch (err) {

      setMessage({
        type: 'error',
        text: `❌ ${err.message}`
      })

    } finally {
      setLoading(false)
    }
  }

  if (!selectedShipment) {
    return (
      <div className="sl-card">
        <div className="sl-card-header">
          <h3>🔄 Actualizar Estado de Envío</h3>
        </div>

        <div className="sl-card-body">
          <div className="sl-empty sl-empty-padded">
            👆 Haz clic en una fila de la tabla de envíos para seleccionarla
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="sl-card">

      <div className="sl-card-header">
        <h3>🔄 Actualizar Estado de Envío</h3>

        <button
          className="sl-btn sl-btn-outline sl-btn-sm"
          onClick={onClear}
        >
          ✕ Deseleccionar
        </button>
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

        <div className="sl-shipment-info">

          <div className="sl-shipment-info-row">
            <span className="sl-shipment-info-label">
              Envío seleccionado:
            </span>

            <strong>#{selectedShipment.shipmentId}</strong>
          </div>

          <div className="sl-shipment-info-row">
            <span className="sl-shipment-info-label">
              Pedido:
            </span>

            <span>#{selectedShipment.orderId}</span>
          </div>

          <div className="sl-shipment-info-row">
            <span className="sl-shipment-info-label">
              Estado actual:
            </span>

            <Badge status={selectedShipment.shipmentStatus} />
          </div>

        </div>

        <div className="sl-form-group">

          <label className="sl-label">
            Nuevo estado
          </label>

          <div className="sl-status-options">

            {availableStatuses.map(s => (

              <button
                key={s}
                className={`sl-status-option ${
                  newStatus === s ? 'active' : ''
                }`}
                onClick={() => setNewStatus(s)}
              >
                {s}
              </button>

            ))}

          </div>
        </div>

        <button
          className="sl-btn sl-btn-accent sl-btn-full sl-btn-mt"
          onClick={handleChange}
          disabled={loading || !newStatus}
        >
          {loading
            ? 'Actualizando...'
            : '🔄 Cambiar Estado'}
        </button>

      </div>
    </div>
  )
}