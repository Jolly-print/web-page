import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SIZES, TECHNIQUES, coloresDe } from '../data/products';
import './ProductCard.css';

const ProductCard = ({ product, plegada = false }) => {
  const { addToCart } = useCart();
  const [size, setSize] = useState('M');
  const [technique, setTechnique] = useState(TECHNIQUES[1].value);
  const [color, setColor] = useState(product.color.name);
  const [added, setAdded] = useState(false);
  const [abierta, setAbierta] = useState(!plegada);

  const handleAdd = () => {
    addToCart(product, { Talla: size, Color: color, Técnica: technique }, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className={`product-card ${plegada ? 'es-plegable' : ''} ${plegada && abierta ? 'es-abierta' : ''}`}>
      <div className="product-media">
        <img src={product.img} alt={product.name} loading="lazy" />
        {!plegada && <span className="product-badge">{product.category}</span>}
      </div>

      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        {product.credito && (
          <p className="product-credito">
            Foto: <a href={product.credito.url} target="_blank" rel="noreferrer">{product.credito.autor}</a>,{' '}
            <a href="https://creativecommons.org/licenses/by/2.0/deed.es" target="_blank" rel="noreferrer">CC BY 2.0</a>, recortada.
          </p>
        )}

        {plegada && (
          <button type="button" className="btn btn-outline product-elegir" aria-expanded={abierta} onClick={() => setAbierta((a) => !a)}>
            {abierta ? 'Cerrar opciones' : 'Elegir opciones'}
            <span className="sr-only"> de {product.name}</span>
          </button>
        )}

        {abierta && <>
        <div className="product-field">
          <span className="product-label">Color: <strong>{color}</strong></span>
          <div className="swatches" role="radiogroup" aria-label="Color">
            {coloresDe(product).map((c) => (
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
          {color !== product.color.name && (
            <p className="product-referencia" role="status">La foto es de referencia: muestra la prenda en {product.color.name.toLowerCase()}.</p>
          )}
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
          <button className={`btn ${added ? 'btn-outline' : 'btn-dark'} btn-block`} onClick={handleAdd}>
            {added ? <><Check size={18} /> Agregado</> : <><Plus size={18} /> Agregar a cotización</>}
          </button>
          {added && <Link to="/carrito" className="product-go-cart">Ver mi cotización</Link>}
        </div>
        </>}
      </div>
    </article>
  );
};

export default ProductCard;
