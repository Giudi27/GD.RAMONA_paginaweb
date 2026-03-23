import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import { Filter, Search as SearchIcon, Heart } from 'lucide-react';
import './Catalog.css';

import { useProducts } from '../../context/ProductContext';


export default function Catalog() {
  const { products, favorites } = useProducts();
  const location = useLocation();
  
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState(500000);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    const favParam = params.get('favorites');
    
    if (catParam) setActiveCategory(catParam);
    if (favParam === 'true') setShowFavoritesOnly(true);
  }, [location.search]);

  const categories = ['Todos', 'Vestidos', 'Remeras', 'Pantalones', 'Abrigos', 'Calzado', 'Accesorios', 'Hogar & Deco'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = p.price <= maxPrice;
    const matchesFavorites = !showFavoritesOnly || favorites.includes(p.id);
    return matchesCategory && matchesSearch && matchesPrice && matchesFavorites;
  });

  return (
    <div className="catalog-page container animate-fade-in section-padding">
      <div className="catalog-header-main">
        <div className="catalog-title">
          <h1>{showFavoritesOnly ? 'Mis Guardados' : 'Nuestro Catálogo'}</h1>
          <p>{showFavoritesOnly ? 'Tus prendas preferidas en un solo lugar.' : 'Encuentra tu estilo único entre nuestra cuidada selección.'}</p>
        </div>
        
        <div className="search-bar-wrapper">
          <SearchIcon size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="catalog-search-input"
          />
        </div>
      </div>

      <div className="catalog-layout">
        <aside className="catalog-filters glass-panel">
          <div className="filter-header">
            <Filter size={20} />
            <h3>Filtros</h3>
          </div>
          
          <div className="filter-group">
            <h4>Categorías</h4>
            <ul className="filter-list">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-group">
            <h4>Precio Máximo: ${maxPrice.toLocaleString()}</h4>
            <input 
              type="range" 
              className="price-slider" 
              min="0" 
              max="500000" 
              step="5000" 
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <div className="price-labels">
              <span>$0</span>
              <span>$500.000+</span>
            </div>
          </div>
        </aside>

        <main className="catalog-results">
          <div className="results-info">
            <div className="res-left">
              <span>Mostrando {filteredProducts.length} productos</span>
              <button 
                className={`fav-toggle-btn ${showFavoritesOnly ? 'active' : ''}`}
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              >
                <Heart size={16} fill={showFavoritesOnly ? "#e57373" : "none"} /> {showFavoritesOnly ? 'Ver Todo' : 'Ver Guardados'}
              </button>
            </div>
            <select className="sort-select">
              <option>Más recientes</option>
              <option>Menor precio</option>
              <option>Mayor precio</option>
            </select>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
