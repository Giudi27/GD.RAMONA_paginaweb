import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { Trash2 } from 'lucide-react';
import './Checkout.css';

export default function Checkout() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [isReserving, setIsReserving] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Cart, 2: Info & Payment

  const total = getCartTotal();
  const señaAmount = total * 0.30;
  
  if (cart.length === 0) {
    return (
      <div className="container section-padding text-center animate-fade-in">
        <h2>Tu carrito está vacío</h2>
        <p>Añade algunos productos para continuar con la compra o reserva.</p>
      </div>
    );
  }

  const handleCheckoutSuccess = (e) => {
    e.preventDefault();
    const name = e.target[0].value;
    const itemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    
    addOrder({ 
      customerName: name, 
      total: isReserving ? señaAmount : (total + (total >= 100000 ? 0 : 4500)), 
      items: itemsCount, 
      status: isReserving ? 'Señado' : 'Pagado' 
    });

    alert(isReserving ? '¡Reserva confirmada! Hemos guardado tus prendas.' : '¡Compra confirmada! Gracias por elegir RAMONA.');
    clearCart();
    setCheckoutStep(1);
  };

  return (
    <div className="checkout-page container animate-fade-in section-padding">
      <h1 className="checkout-title">Tu Carrito de Compras</h1>
      
      <div className="checkout-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={`${item.id}-${item.size}-${item.color}`} className="cart-item glass-panel">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p className="cart-item-details">
                  Talle: {item.size} | Color: {item.color}
                </p>
                <p className="cart-item-price">${item.price.toLocaleString()}</p>
                
                <div className="cart-item-actions">
                  <div className="quantity-ctrl">
                    <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}>+</button>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="cart-item-subtotal">
                ${(item.price * item.quantity).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        <aside className="checkout-summary glass-panel">
          <h3>Resumen de la orden</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Envío</span>
            <span>{total >= 100000 ? 'Gratis' : '$ 4.500'}</span>
          </div>
          <div className="summary-total">
            <span>Total a pagar</span>
            <span>${(total + (total >= 100000 ? 0 : 4500)).toLocaleString()}</span>
          </div>

          <div className="checkout-options">
            <label className="checkout-mode">
              <input 
                type="radio" 
                name="checkoutType" 
                checked={!isReserving} 
                onChange={() => setIsReserving(false)} 
              />
              <div className="mode-info">
                <strong>Compra Inmediata</strong>
                <span>Pago total anticipado. Envío inmediato.</span>
              </div>
            </label>
            
            <label className="checkout-mode">
              <input 
                type="radio" 
                name="checkoutType" 
                checked={isReserving} 
                onChange={() => setIsReserving(true)} 
              />
              <div className="mode-info">
                <strong>Reserva con Seña (30%)</strong>
                <span>Abona hoy: ${señaAmount.toLocaleString()}</span>
                <span>Resto al entregar o en local.</span>
              </div>
            </label>
          </div>

          <button className="btn btn-primary btn-block" onClick={() => setCheckoutStep(2)}>
            Continuar al Pago
          </button>
        </aside>
      </div>

      {checkoutStep === 2 && (
        <div className="checkout-modal-overlay">
          <div className="checkout-modal glass-panel animate-fade-in">
            <h2>{isReserving ? 'Confirma tu Reserva' : 'Detalles de Pago'}</h2>
            <form onSubmit={handleCheckoutSuccess} className="checkout-form">
              <input type="text" placeholder="Nombre completo" required />
              <input type="email" placeholder="Email" required />
              <input type="tel" placeholder="Teléfono / WhatsApp" required />
              
              <div className="payment-methods">
                <h4>Método de pago</h4>
                <select required>
                  <option value="mp">MercadoPago (QR / Link)</option>
                  <option value="transfer">Transferencia Bancaria (5% desc)</option>
                  <option value="card">Tarjeta de Crédito / Débito</option>
                </select>
              </div>

              {isReserving && (
                <div className="seña-info alert-box">
                  <p>Estás abonando una seña del 30% (${señaAmount.toLocaleString()}).</p>
                  <p>Tienes 15 días para abonar el saldo restante y retirar tu pedido.</p>
                </div>
              )}

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setCheckoutStep(1)}>Volver</button>
                <button type="submit" className="btn btn-primary">
                  Pagar ${ (isReserving ? señaAmount : total + (total >= 100000 ? 0 : 4500)).toLocaleString() }
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
