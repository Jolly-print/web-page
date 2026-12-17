import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, AlertCircle, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { buildCartMessage, cartTotals, formatQty, whatsappUrl } from '../config';
import PagarEnLinea from '../components/PagarEnLinea';
import { sePuedePagar } from '../utils/pago';
import { estados } from '../data/estados';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, estado, setEstado } = useCart();
  const totals = cartTotals(cart);
  const [showPreview, setShowPreview] = useState(false);

  const pagable = sePuedePagar(cart, estado);

  const message = buildCartMessage(cart, estado);

  if (cart.length === 0) {
    return (
      <div className="cart container">
        <div className="cart-empty">
          <div className="cart-empty-icon"><ShoppingBag size={40} /></div>
          <h1>Tu carrito está vacío</h1>
          <p>Agrega prendas, DTF por metro o personalización para tus propias prendas, y te enviamos el precio por WhatsApp.</p>
          <div className="cart-empty-actions">
            <Link to="/catalogo" className="btn btn-primary btn-lg">Ver prendas</Link>
            <Link to="/servicios" className="btn btn-outline btn-lg">DTF y servicios</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart container">
      <Link to="/catalogo" className="cart-back"><ArrowLeft size={18} /> Seguir agregando prendas</Link>
      <h1 className="cart-title">Carrito</h1>

      <div className="cart-layout">
        <ul className="cart-items">
          {cart.map((item, index) => (
            <li key={item.key} className="cart-item">
              <img src={item.img} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <div className="cart-item-tags">
                  {Object.entries(item.options).map(([k, v]) => (
                    <span key={k} className={k === 'Técnica' ? 'tag-technique' : ''} title={k}>
                      {k === 'Talla' ? `Talla ${v}` : v}
                    </span>
                  ))}
                </div>
                <span className="cart-item-unit">{item.unit === 'm' ? 'Cantidad en metros' : 'Cantidad en piezas'}</span>
              </div>
              <div className="qty" aria-label="Cantidad">
                <button onClick={() => updateQuantity(index, item.quantity - 1)} aria-label="Quitar una"><Minus size={16} /></button>
                <input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(index, e.target.value)}
                  aria-label={`Cantidad de ${item.name}`}
                />
                <button onClick={() => updateQuantity(index, item.quantity + 1)} aria-label="Agregar una"><Plus size={16} /></button>
              </div>
              <button className="cart-remove" onClick={() => removeFromCart(index)} aria-label={`Eliminar ${item.name}`}>
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>Resumen</h2>
          <div className="summary-row">
            <span>Artículos</span>
            <strong>{cart.length}</strong>
          </div>
          {totals.piezas > 0 && (
            <div className="summary-row">
              <span>Total de piezas</span>
              <strong>{totals.piezas}</strong>
            </div>
          )}
          {totals.metros > 0 && (
            <div className="summary-row">
              <span>DTF por metro</span>
              <strong>{formatQty(totals.metros, 'm')}</strong>
            </div>
          )}

          <label className="summary-field">
            <span>Entrega</span>
            <select value={estado} onChange={(e) => setEstado(e.target.value)}>
              <option value="">Recoger en el taller, Monterrey</option>
              {estados.map((e) => <option key={e.slug} value={e.name}>Envío a {e.name}</option>)}
            </select>
          </label>

          {pagable ? <PagarEnLinea metros={totals.metros} /> : <div className="summary-alert">
            <AlertCircle size={18} />
            <p>
              Toda personalización (DTF, bordado o sublimación) lleva un <strong>cobro único de digitalización / ponchado</strong> de tu diseño, incluido en el precio que te damos.
            </p>
          </div>}

          <a
            href={whatsappUrl(message)}
            target="_blank"
            rel="noreferrer"
            className={`btn ${pagable ? 'btn-outline' : 'btn-primary'} btn-lg btn-block`}
          >
            Enviar carrito por WhatsApp
          </a>
          <p className="summary-hint">Se abrirá WhatsApp con tu pedido listo para enviar.</p>

          <button className="preview-toggle" onClick={() => setShowPreview((s) => !s)} aria-expanded={showPreview}>
            {showPreview ? 'Ocultar' : 'Ver'} mensaje <ChevronDown size={16} className={showPreview ? 'rot' : ''} />
          </button>
          {showPreview && <pre className="message-preview">{message}</pre>}
        </aside>
      </div>
    </div>
  );
};

export default Cart;
