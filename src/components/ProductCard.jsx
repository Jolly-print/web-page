import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SIN_PERSONALIZAR, SIZES, TECHNIQUES, coloresDe } from '../data/products';
import { CON_PRECIO, ESCALONES, escalonDe, piezasMayoreo, precioPieza } from '../utils/precios';
import PrendaFoto from './PrendaFoto';
import './ProductCard.css';

const ProductCard = ({ product, plegada = false }) => {
  const { cart, addToCart } = useCart();
  const piezas = piezasMayoreo(cart);
  const precio = precioPieza(product, piezas);
  const [size, setSize] = useState('M');
  const [technique, setTechnique] = useState(TECHNIQUES[1].value);
  const [color, setColor] = useState(product.color.name);
  const [added, setAdded] = useState(false);
  const [abierta, setAbierta] = useState(!plegada);

  const conLogo = technique !== SIN_PERSONALIZAR;

  const handleAdd = () => {
    addToCart(product, { Talla: size, Color: color, Técnica: technique }, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className={`product-card ${plegada ? 'es-plegable' : ''} ${plegada && abierta ? 'es-abierta' : ''}`}>
      <div className="product-media">
        <PrendaFoto product={product} color={color} conLogo={conLogo} className="product-foto" />
        {conLogo && <span className="product-ejemplo">Aquí va tu logo</span>}
        {!plegada && <span className="product-badge">{product.category}</span>}
      </div>

      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-precio">
          {precio < product.precio && <><span className="sr-only">Antes </span><s>${product.precio}</s> </>}
          <strong>${precio}</strong> + IVA, con impresión
          <span>{precio > product.minimo ? `Baja hasta $${product.minimo} en mayoreo` : 'Ya es precio de mayoreo'}</span>
        </p>
        <p className="product-desc">{product.description}</p>
        {product.credito && (
          <p className="product-credito">
            Foto: <a href={product.credito.url} target="_blank" rel="noreferrer">{product.credito.autor}</a>,{' '}
            <a href="https://creativecommons.org/licenses/by/2.0/deed.es" target="_blank" rel="noreferrer">CC BY 2.0</a>, recortada.
          </p>
        )}

        <div className="product-field">
          <span className="product-label">Color: <strong>{color}</strong></span>
          <div className="swatches" role="radiogroup" aria-label={`Color de ${product.name}`}>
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
            <p className="product-referencia" role="status">Vista aproximada: el tono de la tela puede variar.</p>
          )}
        </div>

        {plegada && (
          <button type="button" className="btn btn-outline product-elegir" aria-expanded={abierta} onClick={() => setAbierta((a) => !a)}>
            {abierta ? 'Cerrar opciones' : 'Elegir opciones'}
            <span className="sr-only"> de {product.name}</span>
          </button>
        )}

        {abierta && <>
        <div className="product-field">
          <span className="product-label">Precio por pieza según tu carrito</span>
          <ul className="product-escalones">
            {ESCALONES.map((e) => (
              <li key={e.desde} aria-current={e === escalonDe(piezas) ? 'true' : undefined}>
                <span>{e.desde === 1 ? '1 pieza' : `${e.desde}+`}</span> <strong>${precioPieza(product, e.desde)}</strong>
              </li>
            ))}
          </ul>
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
          {!CON_PRECIO.includes(technique) && <span className="product-referencia">Con esta opción el precio se cotiza por WhatsApp.</span>}
        </label>

        <div className="product-actions">
          <button className={`btn ${added ? 'btn-outline' : 'btn-dark'} btn-block`} onClick={handleAdd}>
            {added ? <><Check size={18} /> Agregado</> : <><Plus size={18} /> Agregar al carrito</>}
          </button>
          {added && <Link to="/carrito" className="product-go-cart">Ver carrito</Link>}
        </div>
        </>}
      </div>
    </article>
  );
};

export default ProductCard;
