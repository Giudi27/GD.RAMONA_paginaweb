import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import { Check } from 'lucide-react';
import './Home.css';

export default function Home() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('Complot');
  const [currentSlide, setCurrentSlide] = useState(0);

  const tabs = ['Complot', 'Clara Barceló', 'Oklan', 'Rie'];
  const bannerProducts = products.filter(p => p.inBanner);

  useEffect(() => {
    if (bannerProducts.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % bannerProducts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [bannerProducts.length]);
 
  // Dummy filtering for demo, assuming brands or just rotating products
  const displayedProducts = products.slice(0, 4); 

  const handleAddToCart = (product) => {
    addToCart(product, 1, 'M', 'Único');
    alert('Añadido al carrito con éxito');
  };

  return (
    <div className="home-vintage-layout animate-fade-in">
      
      {/* 1. Hero Banner */}
      <section className="hero-banner-box">
        <div className="hero-inner-frame">
          {bannerProducts.length > 0 ? (
            <div className="banner-slider">
              {bannerProducts.map((p, idx) => (
                <div key={p.id} className="banner-slide" style={{ display: idx === currentSlide ? 'block' : 'none' }}>
                  <div className="hero-content">
                    <div className="banner-img-container">
                      <img src={p.image} alt={p.name} className="banner-product-img" />
                    </div>
                    <div className="banner-text">
                      <span className="banner-tag">Destacado</span>
                      <h2>{p.name}</h2>
                      <p>{p.category}</p>
                      <Link to={`/product/${p.id}`} className="btn-rustic">Ver Detalle</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="hero-content">
              <h2>RAMONA - COLECCIÓN 2026</h2>
              <Link to="/catalog" className="btn-rustic">Ver Más</Link>
            </div>
          )}
        </div>
        <div className="leaf-decor leaf-top-left"></div>
        <div className="leaf-decor leaf-bottom-right"></div>
      </section>

      {/* 2. Lookbook & Novedades Split */}
      <section className="lookbook-promos-split">
        <div className="lookbook-panel box-rustic">
          <h3 className="section-title">Lookbook RAMONA</h3>
          <div className="lookbook-images">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=300" alt="Look 1" />
            <img src="https://images.unsplash.com/photo-1434389678059-e1ae67a14e10?auto=format&fit=crop&q=80&w=300" alt="Look 2" />
            <img src="https://images.unsplash.com/photo-1485230895905-ef4edcf8c306?auto=format&fit=crop&q=80&w=300" alt="Look 3" />
          </div>
          <Link to="/outfit-builder" className="btn-rustic-solid">Ver Lookbook</Link>
        </div>

        <div className="promos-panel">
          <h3 className="section-title">Novedades & Ofertas</h3>
          <div className="promos-grid">
            <div className="promo-card box-rustic">
              <h4>Promo Especial</h4>
              <p>Llevando 3 prendas tenés 15% de descuento en el total de tu compra.</p>
              <Link to="/catalog" className="link-rustic">Ver más &gt;</Link>
            </div>
            <div className="promo-card box-rustic">
              <h4>Promo Especial</h4>
              <p>Hasta 3 cuotas sin interés con todas las tarjetas en toda la tienda.</p>
              <Link to="/catalog" className="link-rustic">Ver más &gt;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Categories Grid */}
      <section className="categories-grid">
        <Link to="/catalog" className="category-banner box-rustic">
          <img src="https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&q=80&w=400" alt="Ropa" className="bg-img" />
          <span className="cat-label">Ropa</span>
        </Link>
        <Link to="/catalog" className="category-banner box-rustic">
          <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=400" alt="Calzado" className="bg-img" />
          <span className="cat-label">Calzado</span>
        </Link>
        <Link to="/catalog" className="category-banner box-rustic">
          <img src="https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=400" alt="Accesorios & Hogar" className="bg-img" />
          <span className="cat-label">Accesorios & Hogar</span>
        </Link>
        <Link to="/hogar" className="category-banner box-rustic">
          <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400" alt="Hogar" className="bg-img" />
          <span className="cat-label">Hogar</span>
        </Link>
      </section>

      {/* 4. Main Content Split */}
      <section className="main-content-split">
        {/* Left: Catalog */}
        <div className="catalog-area box-rustic">
          <div className="catalog-header-decor">
            <h3 className="section-title">Nuestro Catálogo</h3>
          </div>
          
          <div className="catalog-tabs">
            {tabs.map(tab => (
              <button 
                key={tab} 
                className={`tab-rustic ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="vintage-products-grid">
            {displayedProducts.map((product, idx) => (
              <div key={product.id} className="vintage-product-card box-rustic">
                <div className="card-top-label">{idx % 2 === 0 ? 'Compra Inmediata' : 'Pedidos con Seña'}</div>
                <div className="card-image-box">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="card-details">
                  <p className="item-refs">Vestido S - Precio ${product.price.toLocaleString()}</p>
                  <h4 className="item-name">{product.name}</h4>
                  <p className="item-brand">{activeTab}</p>
                  
                  <div className="item-options">
                    <label className="checkbox-rustic"><input type="checkbox" defaultChecked /> <Check size={14}/> M</label>
                    <label className="checkbox-rustic"><input type="checkbox" /> <Check size={14}/> L</label>
                  </div>
                  
                  <button className="btn-rustic-solid full-width" onClick={() => handleAddToCart(product)}>
                    {idx % 2 === 0 ? 'Añadir al carrito' : 'Reservar con Seña'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Sidebar Form & Outfit */}
        <div className="sidebar-area">
          <div className="request-form-box box-rustic">
            <h3 className="section-title">Solicitar Producto</h3>
            <p className="form-subtitle">¿Buscás algo especial?</p>
            <form onSubmit={e => { e.preventDefault(); alert('Solicitud enviada'); }} className="rustic-form">
              <input type="text" placeholder="Nombre:" required />
              <input type="email" placeholder="Email:" required />
              <textarea placeholder="Descripción del Producto:" rows="4" required></textarea>
              <button type="submit" className="btn-rustic-solid centered">Enviar Solicitud</button>
            </form>
          </div>

          <div className="outfit-teaser box-rustic">
            <img src="https://images.unsplash.com/photo-1550614000-4b95d4ebf08e?auto=format&fit=crop&q=80&w=400" alt="Arma tu outfit" className="mannequin-img" />
          </div>
        </div>
      </section>

    </div>
  );
}
