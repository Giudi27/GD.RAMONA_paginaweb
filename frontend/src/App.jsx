import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/client/Home';
import Catalog from './pages/client/Catalog';
import ProductDetail from './pages/client/ProductDetail';
import Checkout from './pages/client/Checkout';
import OutfitBuilder from './pages/client/OutfitBuilder';

import AdminLayout from './components/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCustomers from './pages/admin/AdminCustomers';

const ClientLayout = () => (
  <div className="client-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
    <img src="https://www.svgrepo.com/show/368817/leaf-branch.svg" className="floral-decor floral-tl" alt="decor" />
    <img src="https://www.svgrepo.com/show/368817/leaf-branch.svg" className="floral-decor floral-tr" alt="decor" />
    <img src="https://www.svgrepo.com/show/368817/leaf-branch.svg" className="floral-decor floral-bl" alt="decor" />
    <img src="https://www.svgrepo.com/show/368817/leaf-branch.svg" className="floral-decor floral-br" alt="decor" />
    
    <Navbar />
    <main style={{ flex: 1 }}>
      <Outlet />
    </main>
    <Footer />
  </div>
);

function App() {
  return (

      <BrowserRouter>
        <Routes>
          {/* Client Routes */}
          <Route path="/" element={<ClientLayout />}>
            <Route index element={<Home />} />
            <Route path="catalog" element={<Catalog />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="outfit-builder" element={<OutfitBuilder />} />
          </Route>
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="login" element={<AdminLogin />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
          </Route>
        </Routes>
      </BrowserRouter>

  );
}

export default App;
