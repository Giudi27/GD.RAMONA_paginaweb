import { Link } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite } = useProducts();
  const isFavorite = favorites.includes(product.id);

  return (
    <div className="product-card animate-fade-in">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.isNew && <span className="badge badge-new">Nuevo</span>}
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => toggleFavorite(product.id)}
          title="Guardar en Favoritos"
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <div className="info-main">
          <span className="product-category">{product.category}</span>
          <h3 className="product-title">{product.name}</h3>
          <div className="product-specs">
            <span>Talle: {product.size || 'Unico'}</span>
            <span>Color: {product.color || 'Unico'}</span>
          </div>
          <p className="product-price">${product.price.toLocaleString()}</p>
        </div>
        
        <div className="product-actions">
          <Link to={`/product/${product.id}`} className="btn btn-secondary flex-1">Ver Detalle</Link>
          <button 
            className={`btn btn-primary icon-btn ${product.stock === 0 ? 'disabled' : ''}`} 
            title={product.stock === 0 ? "Sin Stock" : "Añadir al carrito"}
            disabled={product.stock === 0}
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
