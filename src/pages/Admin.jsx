import { useState, useEffect, useCallback } from 'react'
import { useApi } from '../hooks/useApi.js'
import ProductsTable from '../components/ProductsTable.jsx'
import OrdersTable from '../components/OrdersTable.jsx'
import ShipmentsTable from '../components/ShipmentsTable.jsx'
import OrderSimulator from '../components/OrderSimulator.jsx'
import ShipmentSimulator from '../components/ShipmentSimulator.jsx'
 
export default function Admin() {
  const { get } = useApi()
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [shipments, setShipments] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadingOrders, setLoadingOrders] = useState(true)
  const [loadingShipments, setLoadingShipments] = useState(true)
  const [selectedShipment, setSelectedShipment] = useState(null)
 
  const fetchProducts = useCallback(async () => {
    try {
      setLoadingProducts(true)
      const data = await get('http://localhost:8085/products')
      setProducts(data)
    } catch (err) {
      console.error('Error fetching products:', err)
    } finally {
      setLoadingProducts(false)
    }
  }, [])
 
  const fetchOrders = useCallback(async () => {
    try {
      setLoadingOrders(true)
      const data = await get('http://localhost:8085/orders')
      setOrders(data)
    } catch (err) {
      console.error('Error fetching orders:', err)
    } finally {
      setLoadingOrders(false)
    }
  }, [])
 
  const fetchShipments = useCallback(async () => {
    try {
      setLoadingShipments(true)
      const data = await get('http://localhost:8085/shipments')
      setShipments(data)
    } catch (err) {
      console.error('Error fetching shipments:', err)
    } finally {
      setLoadingShipments(false)
    }
  }, [])
 
  const fetchAll = useCallback(() => {
    fetchProducts()
    fetchOrders()
    fetchShipments()
  }, [fetchProducts, fetchOrders, fetchShipments])
 
  useEffect(() => { fetchAll() }, [fetchAll])
 
  const handleOrderCreated = () => {
    setTimeout(() => {
      fetchProducts()
      fetchOrders()
      setTimeout(() => fetchShipments(), 1500)
    }, 500)
  }
 
  const handleStatusChanged = () => {
    setTimeout(() => {
      fetchShipments()
      fetchOrders()
      setSelectedShipment(null)
    }, 300)
  }
 
  return (
    <div className="sl-admin">
      <div className="sl-admin-header">
        <div>
          <h1>Panel de Administración</h1>
          <p>Gestión de inventario, pedidos y envíos en tiempo real</p>
        </div>
        <button className="sl-refresh-btn" onClick={fetchAll}>↻ Actualizar todo</button>
      </div>
 
      <div className="sl-tables-grid">
        <ProductsTable products={products} loading={loadingProducts} />
        <OrdersTable orders={orders} loading={loadingOrders} />
        <ShipmentsTable
          shipments={shipments}
          loading={loadingShipments}
          selectedId={selectedShipment?.shipmentId}
          onSelect={setSelectedShipment}
        />
      </div>
 
      <div className="sl-simulators-grid">
        <OrderSimulator products={products} onOrderCreated={handleOrderCreated} />
        <ShipmentSimulator
          selectedShipment={selectedShipment}
          onStatusChanged={handleStatusChanged}
          onClear={() => setSelectedShipment(null)}
        />
      </div>
    </div>
  )
}
