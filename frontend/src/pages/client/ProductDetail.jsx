import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useProducts } from '../../context/ProductContext';
import { ShoppingBag, ChevronLeft, Heart } from 'lucide-react';
import './ProductDetail.css';


export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products, favorites, toggleFavorite } = useProducts();
  
  const product = products.find(p => p.id === Number(id)) || products[0]; // Fallback to first product for demo
  const isFavorite = favorites.includes(product?.id);
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Unico');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      if (product.sizes && product.sizes.length > 0) setSelectedSize(product.sizes[0]);
      if (product.colors && product.colors.length > 0) setSelectedColor(product.colors[0]);
    }
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    alert('Producto añadido al carrito');
  };

  if (!product) return <div className="container">Cargando...</div>;

  return (
    <div className="product-detail-page container animate-fade-in section-padding">
      <button className="btn btn-secondary back-btn" onClick={() => navigate(-1)}>
        <ChevronLeft size={20} /> Volver
      </button>

      <div className="product-detail-layout">
        <div className="product-images">
          <div className="main-image-container">
            <img src={product.image} alt={product.name} className="main-image" />
          </div>
          {/* Thumbnails could go here */}
        </div>

        <div className="product-info-panel glass-panel">
          <span className="category-label">{product.category}</span>
          <h1 className="title">{product.name}</h1>
          <p className="price">${product.price.toLocaleString()}</p>
          
          <p className="description">{product.description}</p>

          <div className="options-section">
            <div className="option-group">
              <h4>Color</h4>
              <div className="options-flex">
                {product.colors.map(color => (
                  <button 
                    key={color} 
                    className={`option-btn ${selectedColor === color ? 'selected' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <h4>Talle</h4>
              <div className="options-flex">
                {product.sizes.map(size => (
                  <button 
                    key={size} 
                    className={`option-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <h4>Cantidad</h4>
              <div className="quantity-selector">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn btn-primary add-to-cart-btn" onClick={handleAddToCart}>
              <ShoppingBag size={20} /> Añadir al Carrito
            </button>
            <button 
              className={`btn wishlist-btn ${isFavorite ? 'active' : 'btn-secondary'}`}
              onClick={() => toggleFavorite(product.id)}
            >
              <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>
          
          <div className="product-extras">
            <p>🚚 Envío gratis en compras que superen los $100.000</p>
            <p>💳 Reservas disponibles (Seña del 30%)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
