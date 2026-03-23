import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingBag, Box, LogOut } from 'lucide-react';
import './AdminLayout.css';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('ramona_admin_auth');
    navigate('/admin/login');
  };

  const isLogin = location.pathname === '/admin/login';

  if (isLogin) {
    return <Outlet />;
  }

  // Basic auth check
  const isAuthenticated = localStorage.getItem('ramona_admin_auth') === 'true';
  if (!isAuthenticated) {
    // We cannot use navigate in rendering phase directly without useEffect, but for demo we can force redirect
    window.location.href = '/admin/login';
    return null;
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">RAMONA Admin</div>
        <nav className="admin-nav">
          <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/admin/products" className={location.pathname.includes('/products') ? 'active' : ''}>
            <ShoppingBag size={20} /> Productos
          </Link>
          <Link to="/admin/orders" className={location.pathname.includes('/orders') ? 'active' : ''}>
            <Box size={20} /> Pedidos
          </Link>
          <Link to="/admin/customers" className={location.pathname.includes('/customers') ? 'active' : ''}>
            <Users size={20} /> Clientes
          </Link>
        </nav>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} /> Salir
        </button>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
