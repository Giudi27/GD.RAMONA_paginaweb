import { createContext, useContext, useState, useEffect } from 'react';

const CustomerContext = createContext();

const initialCustomers = [
  { id: 1, name: 'María García', email: 'maria@example.com', phone: '1123456789', registeredAt: '2026-01-10' },
  { id: 2, name: 'Ana López', email: 'ana@example.com', phone: '1198765432', registeredAt: '2026-02-15' },
];

export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('ramona_customers');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('ramona_customers', JSON.stringify(initialCustomers));
    return initialCustomers;
  });

  useEffect(() => {
    localStorage.setItem('ramona_customers', JSON.stringify(customers));
  }, [customers]);

  const addCustomer = (customer) => {
    setCustomers(prev => [...prev, { ...customer, id: Date.now(), registeredAt: new Date().toISOString().split('T')[0] }]);
  };

  const updateCustomer = (id, updatedCustomer) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...updatedCustomer } : c));
  };

  const deleteCustomer = (id) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  return (
    <CustomerContext.Provider value={{ customers, addCustomer, updateCustomer, deleteCustomer }}>
      {children}
    </CustomerContext.Provider>
  );
}

export const useCustomers = () => useContext(CustomerContext);
