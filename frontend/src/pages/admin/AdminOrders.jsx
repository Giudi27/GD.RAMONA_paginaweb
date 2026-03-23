import { Search } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import './AdminTableComps.css';

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useOrders();

  const handleStatusChange = (id, newStatus) => {
    updateOrderStatus(id, newStatus);
  };

  return (
    <div className="admin-page animate-fade-in">
      <div className="panel-header">
        <div>
          <h1>Pedidos y Reservas</h1>
          <p>Control de ventas, reservas y envíos.</p>
        </div>
        <div className="search-bar">
          <Search size={18} />
          <input type="text" placeholder="Buscar pedido..." />
        </div>
      </div>

      <div className="glass-panel table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Items</th>
              <th>Monto</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td className="font-medium">{o.customerName}</td>
                <td>{o.items}</td>
                <td className="text-green">${o.total?.toLocaleString() || 0}</td>
                <td>{o.date}</td>
                <td>
                  <select 
                    value={o.status} 
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    className={`status-badge ${o.status === 'Entregado' ? 'success' : o.status === 'Pagado' ? 'info' : 'warning'}`}
                    style={{ border: 'none', appearance: 'auto', background: 'transparent' }}
                  >
                    <option value="Señado">Señado</option>
                    <option value="Pagado">Pagado</option>
                    <option value="Entregado">Entregado</option>
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No hay pedidos registrados</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
