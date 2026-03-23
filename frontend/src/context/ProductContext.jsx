import { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

const initialProducts = [
  { id: 1, name: 'Vestido Boho Floral', price: 45000, category: 'Vestidos', isNew: true, stock: 12, image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&q=80&w=800', inBanner: true },
  { id: 2, name: 'Botas de Cuero Texanas', price: 120000, category: 'Calzado', isNew: false, stock: 5, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800', inBanner: true },
  { id: 3, name: 'Sombrero de Fieltro Oliva', price: 25000, category: 'Accesorios', isNew: true, stock: 5, image: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=800' },
  { id: 4, name: 'Espejo Sol Bohemio', price: 65000, category: 'Hogar & Deco', isNew: true, stock: 3, image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800', inBanner: true },
  { id: 5, name: 'Alfombra Yute Natural', price: 89000, category: 'Hogar & Deco', isNew: false, stock: 2, image: 'https://images.unsplash.com/photo-1575414166299-d46059d1b038?auto=format&fit=crop&q=80&w=800' },
  { id: 6, name: 'Lámpara de Macramé', price: 38000, category: 'Hogar & Deco', isNew: true, stock: 5, image: 'https://images.unsplash.com/photo-1606103836293-0a063ee20566?auto=format&fit=crop&q=80&w=800' }
];

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('ramona_products');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('ramona_products', JSON.stringify(initialProducts));
    return initialProducts;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('ramona_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ramona_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ramona_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addProduct = (product) => {
    setProducts(prev => [...prev, { ...product, id: Date.now() }]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...updatedProduct, id } : p));
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  return (
    <ProductContext.Provider value={{ 
      products, 
      addProduct, 
      updateProduct, 
      deleteProduct, 
      favorites, 
      toggleFavorite 
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => useContext(ProductContext);
