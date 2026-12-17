import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BUSINESS, ENTREGA_TEXTO, whatsappUrl } from '../config';
import { leerRegreso } from '../utils/pago';
import './Cart.css';

const Pedido = () => {
  const { clearCart, loaded } = useCart();
  const [pago, setPago] = useState(null);

  // Se lee al montar para que el primer render coincida con el HTML generado en el build.
  useEffect(() => {
    // eslint-disable-next-line react/set-state-in-effect
    setPago(leerRegreso(window.location.search));
  }, []);

  const aprobado = pago?.resultado === 'aprobado';
  useEffect(() => {
    if (loaded && aprobado) clearCart();
    // eslint-disable-next-line react/exhaustive-deps
  }, [loaded, aprobado]);

  if (!pago) return <div className="cart container"><div className="cart-empty"><h1>Tu pedido</h1></div></div>;

  if (pago.resultado === 'sin-pago') {
    return (
      <div className="cart container">
        <div className="cart-empty">
          <h1>El pago no se completó</h1>
          <p>Tu carrito sigue guardado. Puedes intentar otra vez o mandárnoslo por WhatsApp.</p>
          <Link to="/carrito" className="btn btn-primary btn-lg">Volver al carrito</Link>
        </div>
      </div>
    );
  }

  const mensaje = [
    aprobado ? 'Pagué DTF por metro en su página.' : 'Pedí DTF por metro en su página y mi pago está pendiente.',
    '',
    `Pedido: ${pago.folio}`,
    `Operación de Mercado Pago: ${pago.operacion}`,
    '',
    'Adjunto mi archivo en este chat.',
  ].join('\n');

  return (
    <div className="cart container">
      <div className="cart-empty">
        <h1>{aprobado ? 'Pago recibido' : 'Tu pago está pendiente'}</h1>
        <p>Pedido <strong>{pago.folio}</strong></p>
        <p>
          {aprobado
            ? 'Falta tu archivo: mándalo por WhatsApp para empezar a imprimir.'
            : 'Empezamos a imprimir cuando Mercado Pago confirme el pago. Mientras, puedes mandarnos tu archivo.'}
        </p>
        <a href={whatsappUrl(mensaje)} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">Mandar mi archivo por WhatsApp</a>
        <p>{ENTREGA_TEXTO} Recoges en {BUSINESS.address.join(', ')}.</p>
      </div>
    </div>
  );
};

export default Pedido;
