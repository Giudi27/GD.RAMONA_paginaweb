import { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import './AdminTableComps.css';

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', price: '', category: 'Vestidos', stock: '', image: '', isNew: false, inBanner: false
  });

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({ 
        ...product, 
        price: product.price.toString(), 
        stock: product.stock.toString(),
        inBanner: product.inBanner || false
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', price: '', category: 'Vestidos', stock: '', image: '', isNew: false, inBanner: false });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = { 
      ...formData, 
      price: Number(formData.price), 
      stock: Number(formData.stock),
      image: formData.image || 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&q=80&w=800'
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData);
    }
    handleCloseModal();
  };

  return (
    <div className="admin-page animate-fade-in">
      <div className="panel-header">
        <div>
          <h1>Gestión de Productos</h1>
          <p>Añade, edita y elimina productos del catálogo.</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Nuevo Producto
        </button>
      </div>

      <div className="glass-panel table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Banner</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td className="font-medium">{p.name}</td>
                <td>{p.category}</td>
                <td>${p.price.toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${p.stock > 10 ? 'success' : p.stock > 0 ? 'warning' : 'danger'}`}>
                    {p.stock} unid.
                  </span>
                </td>
                <td>
                  {p.inBanner ? <span className="status-badge success">Sí</span> : <span className="status-badge neutral">No</span>}
                </td>
                <td className="actions-cell">
                  <button className="icon-btn edit-btn" onClick={() => handleOpenModal(p)}><Edit2 size={16} /></button>
                  <button className="icon-btn delete-btn" onClick={() => { if(window.confirm('¿Eliminar producto?')) deleteProduct(p.id) }}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No hay productos en el catálogo</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="checkout-modal-overlay">
          <div className="checkout-modal glass-panel animate-fade-in" style={{ maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h2>
              <button onClick={handleCloseModal} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="checkout-form">
              <input type="text" placeholder="Nombre del producto" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="number" placeholder="Precio ($)" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
                <input type="number" placeholder="Stock" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
              </div>
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required>
                <option value="Vestidos">Vestidos</option>
                <option value="Remeras">Remeras</option>
                <option value="Pantalones">Pantalones</option>
                <option value="Abrigos">Abrigos</option>
                <option value="Calzado">Calzado</option>
                <option value="Accesorios">Accesorios</option>
                <option value="Hogar & Deco">Hogar & Deco</option>
              </select>
              
              <div className="file-upload-container" style={{ margin: '1rem 0' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Imagen del Producto:</label>
                <input type="file" accept="image/*" onChange={handleFileChange} style={{ marginBottom: '1rem' }} />
                {formData.image && (
                  <div className="image-preview" style={{ width: '100%', height: '200px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #ccc' }}>
                    <img src={formData.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={formData.isNew} onChange={e => setFormData({...formData, isNew: e.target.checked})} />
                  Es Novedad
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={formData.inBanner} onChange={e => setFormData({...formData, inBanner: e.target.checked})} />
                  Mostrar en Banner Principal
                </label>
              </div>
              
              <div className="modal-actions" style={{ marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancelar</button>
                <button type="submit" className="btn btn-primary">{editingProduct ? 'Guardar Cambios' : 'Crear Producto'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
