import { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { envioMessage, whatsappUrl } from '../config';

const PRODUCTOS = ['DTF por metro', 'Prendas personalizadas', 'Bordado o estampado en mis prendas'];

const CotizarEnvio = () => {
  const [cp, setCp] = useState('');
  const [producto, setProducto] = useState(PRODUCTOS[0]);
  const [error, setError] = useState(false);
  const enlace = useRef(null);
  const valido = /^\d{5}$/.test(cp);

  // El envío siempre pasa por un enlace a wa.me: así se mide igual que los demás (ver analytics.js).
  const enviar = (e) => {
    e.preventDefault();
    if (valido) enlace.current.click();
    else setError(true);
  };

  return (
    <form id="cotizar-envio" className="envio-form" onSubmit={enviar} noValidate>
      <h2>Cotiza tu envío</h2>
      <label>
        <span>¿Qué vas a pedir?</span>
        <select value={producto} onChange={(e) => setProducto(e.target.value)}>
          {PRODUCTOS.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      <label>
        <span>Código postal</span>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          placeholder="Ej. 44100"
          value={cp}
          onChange={(e) => { setCp(e.target.value.replace(/\D/g, '')); setError(false); }}
          aria-invalid={error}
          aria-describedby="envio-ayuda"
        />
      </label>
      {valido ? (
        <a ref={enlace} href={whatsappUrl(envioMessage(producto, cp))} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
          <MessageCircle size={18} /> Cotizar por WhatsApp
        </a>
      ) : (
        <button type="submit" className="btn btn-primary btn-lg"><MessageCircle size={18} /> Cotizar por WhatsApp</button>
      )}
      <p id="envio-ayuda" role="status" className={error ? 'es-error' : ''}>
        {error ? 'Escribe los 5 números de tu código postal.' : 'Se abre el chat con tu código postal. Ahí nos dices cuánto necesitas.'}
      </p>
    </form>
  );
};

export default CotizarEnvio;
