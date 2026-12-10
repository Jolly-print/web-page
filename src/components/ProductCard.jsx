import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SIZES, TECHNIQUES, COLORS } from '../data/products';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [size, setSize] = useState('M');
  const [technique, setTechnique] = useState(TECHNIQUES[1].value);
  const [color, setColor] = useState(COLORS[0].name);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, { Talla: size, Color: color, Técnica: technique }, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.img} alt={product.name} loading="lazy" />
        <span className="product-badge">{product.category}</span>
      </div>

      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-field">
          <span className="product-label">Color: <strong>{color}</strong></span>
          <div className="swatches" role="radiogroup" aria-label="Color">
            {COLORS.map((c) => (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={color === c.name}
                aria-label={c.name}
                title={c.name}
                className={`swatch ${color === c.name ? 'is-active' : ''}`}
                style={{ background: c.hex }}
                onClick={() => setColor(c.name)}
              />
            ))}
          </div>
        </div>

        <div className="product-field">
          <span className="product-label">Talla</span>
          <div className="sizes">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className={`size ${size === s ? 'is-active' : ''}`}
                onClick={() => setSize(s)}
                aria-pressed={size === s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <label className="product-field">
          <span className="product-label">Técnica</span>
          <select value={technique} onChange={(e) => setTechnique(e.target.value)} className="product-select">
            {TECHNIQUES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </label>

        <div className="product-actions">
          <button className={`btn ${added ? 'btn-whatsapp' : 'btn-dark'} btn-block`} onClick={handleAdd}>
            {added ? <><Check size={18} /> Agregado</> : <><Plus size={18} /> Agregar a cotización</>}
          </button>
          {added && <Link to="/carrito" className="product-go-cart">Ver mi cotización →</Link>}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
