import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { Shirt, ShoppingBag } from 'lucide-react';
import './OutfitBuilder.css';

// Mock DB tailored for outfit building
const outfitProducts = {
  Top: [
    { id: 10, name: 'Blusa Campesina', price: 35000, category: 'Top', image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=300' },
    { id: 11, name: 'Remera Básica Latte', price: 18000, category: 'Top', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=300' }
  ],
  Bottom: [
    { id: 20, name: 'Falda Larga Boho', price: 42000, category: 'Bottom', image: 'https://images.unsplash.com/photo-1583496924294-f2549a1d5db7?auto=format&fit=crop&q=80&w=300' },
    { id: 21, name: 'Jeans Oxford Clásico', price: 55000, category: 'Bottom', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=300' }
  ],
  Calzado: [
    { id: 30, name: 'Botas Texanas', price: 120000, category: 'Calzado', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=300' },
    { id: 31, name: 'Sandalias Naturales', price: 45000, category: 'Calzado', image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=300' }
  ],
  Accesorio: [
    { id: 40, name: 'Sombrero Fedora', price: 28000, category: 'Accesorio', image: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=300' },
    { id: 41, name: 'Bolso de Macramé', price: 34000, category: 'Accesorio', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=300' }
  ]
};

export default function OutfitBuilder() {
  const { addToCart } = useCart();
  const [activeSlot, setActiveSlot] = useState('Top');
  const [outfit, setOutfit] = useState({
    Top: null,
    Bottom: null,
    Calzado: null,
    Accesorio: null
  });

  const slots = ['Top', 'Bottom', 'Calzado', 'Accesorio'];
  const discountActive = Object.values(outfit).filter(i => i !== null).length >= 3;

  const handleSelectItem = (item) => {
    setOutfit(prev => ({ ...prev, [activeSlot]: item }));
  };

  const handleClearSlot = (slot) => {
    setOutfit(prev => ({ ...prev, [slot]: null }));
  };

  const currentTotal = Object.values(outfit).reduce((acc, item) => acc + (item ? item.price : 0), 0);
  const finalTotal = discountActive ? currentTotal * 0.85 : currentTotal;

  const handleBuyOutfit = () => {
    const items = Object.values(outfit).filter(i => i !== null);
    if (items.length === 0) return alert('Selecciona al menos una prenda para tu outfit.');
    
    // Applying promo directly to cart prices
    items.forEach(item => {
      addToCart({
        ...item,
        price: discountActive ? item.price * 0.85 : item.price,
        name: discountActive ? `[Promo Outfit] ${item.name}` : item.name
      }, 1, 'Único', 'Variado');
    });
    alert('¡Outfit añadido al carrito!');
  };

  return (
    <div className="outfit-page container animate-fade-in section-padding">
      <div className="outfit-header">
        <h1>Arma tu Outfit</h1>
        <p>Combina prendas y crea tu propio look RAMONA. ¡Llevando 3 o más prendas tienes 15% de descuento!</p>
      </div>

      <div className="outfit-layout">
        {/* Left: Mannequin / Visualizer */}
        <div className="outfit-mannequin glass-panel">
          <h3>Tu Look RAMONA</h3>
          <div className="mannequin-container">
            <div className="mannequin-body-outline"></div>
            <div className="mannequin-slots">
              {slots.map(slot => {
                const item = outfit[slot];
                return (
                  <div 
                    key={slot} 
                    data-slot={slot}
                    className={`mannequin-slot ${activeSlot === slot ? 'active-slot' : ''} ${item ? 'has-item' : ''}`}
                    onClick={() => setActiveSlot(slot)}
                  >
                    <span className="slot-label">{slot}</span>
                    {item ? (
                      <>
                        <img src={item.image} alt={item.name} className="slot-image" />
                        <button className="clear-slot-btn" onClick={(e) => { e.stopPropagation(); handleClearSlot(slot); }}>&times;</button>
                      </>
                    ) : (
                      <div className="empty-slot">
                        <Shirt size={24} opacity={0.3} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="outfit-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${currentTotal.toLocaleString()}</span>
            </div>
            {discountActive && (
              <div className="summary-row discount-row">
                <span>Descuento (15%):</span>
                <span>-${(currentTotal * 0.15).toLocaleString()}</span>
              </div>
            )}
            <div className="summary-total">
              <span>Total Outfit:</span>
              <span>${finalTotal.toLocaleString()}</span>
            </div>
            <button className="btn btn-primary btn-block" onClick={handleBuyOutfit}>
              <ShoppingBag size={20} style={{ marginRight: '8px' }} />
              Añadir Outfit al Carrito
            </button>
          </div>
        </div>

        {/* Right: Picker */}
        <div className="outfit-picker">
          <div className="picker-tabs">
            {slots.map(slot => (
              <button 
                key={slot}
                className={`picker-tab ${activeSlot === slot ? 'active' : ''}`}
                onClick={() => setActiveSlot(slot)}
              >
                {slot}
              </button>
            ))}
          </div>

          <div className="picker-grid">
            {outfitProducts[activeSlot].map(product => {
              const isSelected = outfit[activeSlot]?.id === product.id;
              return (
                <div 
                  key={product.id} 
                  className={`picker-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectItem(product)}
                >
                  <img src={product.image} alt={product.name} />
                  <div className="picker-item-info">
                    <h4>{product.name}</h4>
                    <span>${product.price.toLocaleString()}</span>
                  </div>
                  {isSelected && <div className="selected-badge">✓</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
