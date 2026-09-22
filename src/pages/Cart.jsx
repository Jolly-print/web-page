import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartBaseSubtotal } = useCart();

  const handleDecrement = (index, currentVal) => {
    updateQuantity(index, currentVal - 1);
  };

  const handleIncrement = (index, currentVal) => {
    updateQuantity(index, currentVal + 1);
  };

  const handleQuantityChange = (index, val) => {
    updateQuantity(index, parseInt(val) || 1);
  };

  const handleWhatsAppCheckout = () => {
    // México lada 52 + número proporcionado
    const phoneNumber = "528130792643"; 
    
    let message = "¡Hola Jolly-print! 👋\nMe gustaría solicitar una cotización para los siguientes artículos:\n\n";
    
    cart.forEach(item => {
      message += `🛒 *${item.quantity}x ${item.name}*\n`;
      message += `   • Talla: ${item.size} | Color: ${item.color}\n`;
      message += `   • Técnica: ${item.technique}\n\n`;
    });
    
    message += `⚠️ *Nota:* Estoy consciente de que las impresiones requieren un cobro extra y único por concepto de digitalización / ponchado / matriz.\n\n`;
    message += `Quedo a la espera de la cotización final personalizada. ¡Muchas gracias!`;
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="cart-page">
      <h1 className="cart-title">Tu Carrito de Cotización</h1>
      
      <div className="cart-content">
        <div className="cart-items">
          {cart.length > 0 ? (
            cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="cart-item glass-panel">
                <img src={item.img} alt={item.name} className="cart-item-img" />
                
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <div className="text-sm text-secondary mb-1">
                    Talla: <strong className="text-primary">{item.size}</strong> | Color: <strong className="text-primary">{item.color}</strong> | Técnica: <strong className="text-cyan">{item.technique}</strong>
                  </div>
                </div>

                <div className="cart-item-quantity">
                  <button className="qty-btn" onClick={() => handleDecrement(index, item.quantity)}><Minus size={16} /></button>
                  <input 
                    type="number" 
                    value={item.quantity} 
                    onChange={(e) => handleQuantityChange(index, e.target.value)} 
                    className="qty-input"
                    min="1"
                    style={{
                      width: '40px', textAlign: 'center', background: 'var(--bg-primary)', 
                      color: 'var(--text-primary)', border: '1px solid var(--border-color)', 
                      borderRadius: '4px', padding: '0.25rem', appearance: 'textfield',
                    }}
                  />
                  <button className="qty-btn" onClick={() => handleIncrement(index, item.quantity)}><Plus size={16} /></button>
                </div>

                <button className="remove-btn" onClick={() => removeFromCart(index)}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          ) : (
            <div className="empty-cart flex flex-col items-center">
              <p style={{fontSize: '1.25rem', marginBottom: '1rem'}}>Tu carrito está vacío</p>
              <Link to="/catalog" className="btn btn-primary mt-4">Explorar Productos</Link>
            </div>
          )}
        </div>

        <div className="cart-summary glass-panel">
          <h2 className="summary-title">Resumen</h2>
          <div className="summary-row border-bottom" style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <span>Prendas en Carrito</span>
            <span>{cart.reduce((tot, i) => tot + i.quantity, 0)} unidades</span>
          </div>
          
          <p className="cart-disclaimer" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '1.5rem', lineHeight: '1.4' }}>
            * Enviaremos estos datos a nuestro WhatsApp para calcular los costos precisos en base a tu requerimiento.
          </p>
          
          <div style={{ background: 'rgba(255, 0, 255, 0.1)', border: '1px solid rgba(255, 0, 255, 0.3)', padding: '1rem', borderRadius: 'var(--radius-md)', marginTop: '1rem' }}>
            <p className="text-secondary" style={{ fontSize: '0.85rem', margin: 0, color: '#e5e7eb' }}>
              <strong>⚠️ IMPORTANTE:</strong> Cualquier técnica de personalización (Bordado, DTF, Sublimación) requiere un cobro adicional <strong>único</strong> indispensable por concepto de <strong>digitalización / ponchado</strong> de tu diseño, el cual se verá reflejado en la cotización.
            </p>
          </div>
          
          <button 
            className="btn btn-primary w-full mt-6 flex-center" 
            disabled={cart.length === 0} 
            style={{ opacity: cart.length === 0 ? 0.5 : 1, background: '#25D366', color: '#fff' }}
            onClick={handleWhatsAppCheckout}
          >
            Solicitar Cotización <ArrowRight size={18} className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
