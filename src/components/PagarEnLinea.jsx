import { useEffect, useState } from 'react';
import { formatPesos } from '../config';
import { desglose } from '../utils/pago';

const PagarEnLinea = ({ metros }) => {
  const [estado, setEstado] = useState('listo');
  const { subtotal, iva, total } = desglose(metros);

  // Si el cliente regresa con el botón Atrás, el navegador restaura la página con el botón bloqueado.
  useEffect(() => {
    const desbloquear = () => setEstado('listo');
    window.addEventListener('pageshow', desbloquear);
    return () => window.removeEventListener('pageshow', desbloquear);
  }, []);

  const pagar = async () => {
    setEstado('abriendo');
    try {
      const respuesta = await fetch('/api/pagar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metros }),
      });
      if (!respuesta.ok) throw new Error(respuesta.status);
      window.location.assign((await respuesta.json()).url);
    } catch {
      setEstado('error');
    }
  };

  return (
    <>
      <div className="summary-row"><span>Subtotal</span><strong>{formatPesos(subtotal)}</strong></div>
      <div className="summary-row"><span>IVA</span><strong>{formatPesos(iva)}</strong></div>
      <div className="summary-row summary-total"><span>Total</span><strong>{formatPesos(total)}</strong></div>
      <button type="button" className="btn btn-primary btn-lg btn-block" onClick={pagar} disabled={estado === 'abriendo'}>
        {estado === 'abriendo' ? 'Abriendo Mercado Pago…' : `Pagar ${formatPesos(total)}`}
      </button>
      <p className="summary-hint" role="status">
        {estado === 'error'
          ? 'No se pudo abrir el pago y no se te cobró nada. Intenta otra vez o manda tu carrito por WhatsApp.'
          : 'Pagas en Mercado Pago. Después nos mandas tu archivo por WhatsApp.'}
      </p>
    </>
  );
};

export default PagarEnLinea;
