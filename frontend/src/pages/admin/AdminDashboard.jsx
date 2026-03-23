import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const stats = [
    { title: 'Ventas Totales', value: '$2.450.000', icon: DollarSign, trend: '+15%' },
    { title: 'Pedidos Activos', value: '45', icon: ShoppingBag, trend: '+5%' },
    { title: 'Nuevos Clientes', value: '128', icon: Users, trend: '+22%' },
    { title: 'Conversión', value: '3.2%', icon: TrendingUp, trend: '+1.1%' }
  ];

  const recentOrders = [
    { id: '#1024', customer: 'Ana García', total: 145000, status: 'Pagado', date: 'Hoy, 14:30' },
    { id: '#1023', customer: 'María López', total: 45000, status: 'Señado (30%)', date: 'Hoy, 10:15' },
    { id: '#1022', customer: 'Julieta Silva', total: 89000, status: 'Pendiente', date: 'Ayer' },
    { id: '#1021', customer: 'Lucía Fernández', total: 210000, status: 'Pagado', date: 'Ayer' }
  ];

  return (
    <div className="admin-dashboard animate-fade-in">
      <div className="admin-header">
        <h1>Dashboard General</h1>
        <p>Resumen de actividad tienda online y local.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="stat-card glass-panel">
              <div className="stat-header">
                <div className="stat-icon"><Icon size={24} /></div>
                <span className="stat-trend positive">{stat.trend}</span>
              </div>
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p>{stat.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content">
        <div className="recent-orders glass-panel">
          <div className="panel-header">
            <h2>Pedidos Recientes</h2>
            <button className="btn btn-secondary btn-sm">Ver Todos</button>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.date}</td>
                  <td>
                    <span className={`status-badge ${
                      order.status.includes('Pagado') ? 'success' : 
                      order.status.includes('Señado') ? 'warning' : 'neutral'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td>${order.total.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="top-products glass-panel">
          <div className="panel-header">
            <h2>Productos Populares</h2>
          </div>
          <div className="popular-list">
            <div className="popular-item">
              <div className="item-info">
                <h4>Vestido Boho Floral</h4>
                <span>124 ventas</span>
              </div>
              <span className="item-revenue">$5.580.000</span>
            </div>
            <div className="popular-item">
              <div className="item-info">
                <h4>Botas de Cuero Texanas</h4>
                <span>85 ventas</span>
              </div>
              <span className="item-revenue">$10.200.000</span>
            </div>
            <div className="popular-item">
              <div className="item-info">
                <h4>Pantalón Palazo Beige</h4>
                <span>110 ventas</span>
              </div>
              <span className="item-revenue">$6.050.000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
