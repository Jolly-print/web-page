import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, AlertCircle, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { buildCartMessage, cartTotals, formatPesos, formatQty, whatsappUrl } from '../config';
import { estados } from '../data/estados';
import { SIN_PERSONALIZAR, productsData } from '../data/products';
import { cotizarCarrito } from '../utils/precios';
import Mayoreo from '../components/Mayoreo';
import { Llamar } from '../components/Sections';
import PrendaFoto from '../components/PrendaFoto';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, estado, setEstado } = useCart();
  const totals = cartTotals(cart);
  const [showPreview, setShowPreview] = useState(false);

  const cotizacion = cotizarCarrito(cart);
  const message = buildCartMessage(cart, estado, cotizacion);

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
            <Llamar />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart container">
      <Link to="/catalogo" className="cart-back"><ArrowLeft size={18} /> Seguir agregando prendas</Link>
      <h1 className="cart-title">Carrito</h1>
      <Mayoreo />

      <div className="cart-layout">
        <ul className="cart-items">
          {cart.map((item, index) => {
            const prenda = productsData.find((p) => p.id === item.id);
            return (
            <li key={item.key} className="cart-item">
              {prenda
                ? <PrendaFoto product={prenda} color={item.options.Color} conLogo={item.options.Técnica !== SIN_PERSONALIZAR} className="cart-item-img" />
                : <img src={item.img} alt={item.name} className="cart-item-img" />}
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <div className="cart-item-tags">
                  {Object.entries(item.options).map(([k, v]) => (
                    <span key={k} className={k === 'Técnica' ? 'tag-technique' : ''} title={k}>
                      {k === 'Talla' ? `Talla ${v}` : v}
                    </span>
                  ))}
                </div>
                <p className="cart-item-precio">
                  {cotizacion.unitarios[index] ? (
                    <>
                      {cotizacion.unitarios[index] < prenda?.precio && <><span className="sr-only">Antes </span><s>${prenda.precio}</s> </>}
                      ${cotizacion.unitarios[index]} {item.unit === 'm' ? 'por metro' : 'c/u'} · <strong>{formatPesos(cotizacion.unitarios[index] * item.quantity)}</strong>
                    </>
                  ) : 'Precio por cotizar'}
                </p>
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
            );
          })}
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

          {cotizacion.ahorro > 0 && (
            <div className="summary-row summary-ahorro">
              <span>Ahorras por mayoreo</span>
              <strong>{formatPesos(cotizacion.ahorro)}</strong>
            </div>
          )}
          {cotizacion.total > 0 && (
            <div className="summary-row summary-total">
              <span>Total estimado, más IVA{cotizacion.porCotizar && ' y lo que falta cotizar'}</span>
              <strong>{formatPesos(cotizacion.total)}</strong>
            </div>
          )}

          <label className="summary-field">
            <span>Estado de envío (opcional)</span>
            <select value={estado} onChange={(e) => setEstado(e.target.value)}>
              <option value="">Selecciona tu estado</option>
              {estados.map((e) => <option key={e.slug} value={e.name}>{e.name}</option>)}
            </select>
          </label>

          <div className="summary-alert">
            <AlertCircle size={18} />
            <p>
              Toda personalización (DTF, bordado o sublimación) lleva un <strong>cobro único de digitalización / ponchado</strong> de tu diseño, incluido en el precio que te damos.
            </p>
          </div>

          <a
            href={whatsappUrl(message)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-lg btn-block"
          >
            Enviar carrito por WhatsApp
          </a>
          <p className="summary-hint">Se abrirá WhatsApp con tu pedido listo para enviar.</p>
          <Llamar className="btn btn-outline btn-block" />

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
