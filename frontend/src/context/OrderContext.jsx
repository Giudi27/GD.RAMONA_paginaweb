import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

const initialOrders = [
  { id: 101, customerId: 1, customerName: 'María García', date: '2026-03-15', total: 45000, status: 'Pagado', items: 1 },
  { id: 102, customerId: null, customerName: 'Lucía Fernández', date: '2026-03-16', total: 120000, status: 'Señado', items: 2 },
];

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('ramona_orders');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('ramona_orders', JSON.stringify(initialOrders));
    return initialOrders;
  });

  useEffect(() => {
    localStorage.setItem('ramona_orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'Señado' // Default status
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (id, newStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () => useContext(OrderContext);
