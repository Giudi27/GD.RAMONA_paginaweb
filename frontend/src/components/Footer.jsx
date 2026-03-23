import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h3>RAMONA</h3>
          <p>Tu boutique bohemia. Ropa, calzado, accesorios y hogar con un estilo único y cálido.</p>
        </div>
        <div className="footer-links">
          <h4>Explorar</h4>
          <Link to="/">Inicio</Link>
          <Link to="/catalog">Catálogo</Link>
          <Link to="/lookbook">Lookbook</Link>
          <Link to="/outfit-builder">Arma tu Outfit</Link>
        </div>
        <div className="footer-contact">
          <h4>Contacto y Local</h4>
          <p><MapPin size={16} /> Calle Principal 123, Ciudad</p>
          <p><Phone size={16} /> +54 9 11 1234-5678</p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={24} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} RAMONA Boutique. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
