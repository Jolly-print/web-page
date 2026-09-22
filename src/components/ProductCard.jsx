import { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [size, setSize] = useState('M');
  const [technique, setTechnique] = useState('Sin Personalizar (Lisa)');
  const [color, setColor] = useState('Blanco');
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, size, technique, color, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card glass-panel flex flex-col">
      <div className="product-image-container">
        <img src={product.img} alt={product.name} className="product-img" />
        <div className="category-badge">{product.category}</div>
      </div>
      <div className="product-info flex flex-col" style={{ flex: 1, padding: '1.25rem' }}>
        <h3 className="product-name">{product.name}</h3>
        <p className="text-secondary text-sm">Sujeto a cotización de mayoreo/menudeo</p>
        
        <div className="options-container mt-4" style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
          <div>
            <label className="text-sm text-secondary" style={{display: 'block', marginBottom: '0.25rem'}}>Talla:</label>
            <select 
              className="product-select" 
              value={size} 
              onChange={(e) => setSize(e.target.value)}
              style={{ width: '100%', padding: '0.4rem', borderRadius: '4px', background: 'var(--bg-primary)', color: 'white', border: '1px solid var(--border-color)'}}
            >
              <option value="XS">XS (Extra Chico)</option>
              <option value="S">S (Chico)</option>
              <option value="M">M (Mediano)</option>
              <option value="L">L (Grande)</option>
              <option value="XL">XL (Extra Grande)</option>
              <option value="XXL">XXL (Doble XL)</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-secondary" style={{display: 'block', marginBottom: '0.25rem'}}>Técnica:</label>
            <select 
              className="product-select" 
              value={technique} 
              onChange={(e) => setTechnique(e.target.value)}
              style={{ width: '100%', padding: '0.4rem', borderRadius: '4px', background: 'var(--bg-primary)', color: 'white', border: '1px solid var(--border-color)'}}
            >
              <option value="Sin Personalizar (Lisa)">Ninguna (Prenda Lisa)</option>
              <option value="DTF">Impresión DTF</option>
              <option value="Bordado">Bordado Computarizado</option>
              <option value="Sublimación">Sublimación</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-secondary" style={{display: 'block', marginBottom: '0.25rem'}}>Color:</label>
            <select 
              className="product-select" 
              value={color} 
              onChange={(e) => setColor(e.target.value)}
              style={{ width: '100%', padding: '0.4rem', borderRadius: '4px', background: 'var(--bg-primary)', color: 'white', border: '1px solid var(--border-color)'}}
            >
              <option value="Blanco">Blanco</option>
              <option value="Negro">Negro</option>
              <option value="Verde">Verde</option>
              <option value="Rojo">Rojo</option>
              <option value="Azul">Azul</option>
              <option value="Amarillo">Amarillo</option>
            </select>
          </div>
        </div>

        <div className="product-bottom" style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <button 
            className={`add-to-cart-btn ${added ? 'added' : ''}`} 
            onClick={handleAddToCart}
            title="Configurar y añadir"
            style={{ 
              background: added ? 'var(--brand-cyan)' : 'var(--bg-surface-elevated)',
              color: added ? '#000' : 'var(--text-primary)'
            }}
          >
            {added ? <Check size={20} /> : <ShoppingBag size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
