import { Link } from 'react-router-dom';
import { ShoppingBag, User, Search, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import './Navbar.css';

export default function Navbar() {
  const { getCartCount } = useCart();
  const { favorites } = useProducts();
  const cartCount = getCartCount();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-top">
          <Link to="/" className="navbar-logo">
            <img src="/ramona_logo.png" alt="RAMONA Logo" />
          </Link>
        </div>
        
        <div className="navbar-bottom">
          <div className="navbar-links left-links">
            <Link to="/">Inicio</Link>
            <Link to="/catalog">Catálogo</Link>
            <Link to="/outfit-builder">Arma tu Outfit</Link>
            <Link to="/catalog?category=Hogar%20&%20Deco">Hogar & Deco</Link>
          </div>

          <div className="navbar-links right-links">
            <Link to="/catalog" className="nav-hidden-mobile">Novedades</Link>
            <Link to="/catalog?favorites=true" className="icon-link fav-link" title="Mis Guardados">
              <Heart size={22} strokeWidth={1.5} fill={favorites.length > 0 ? "var(--color-primary)" : "none"} />
              {favorites.length > 0 && <span className="fav-badge">{favorites.length}</span>}
            </Link>
            <Link to="/checkout" className="icon-link cart-link" title="Mi Carrito">
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
            <button className="icon-link search-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <Search size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
