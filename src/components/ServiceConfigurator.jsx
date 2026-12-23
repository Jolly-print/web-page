import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Check, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPesos, formatQty } from '../config';
import { avisoMetros, precioMetro } from '../utils/precios';
import './ServiceConfigurator.css';

const ServiceConfigurator = ({ service, reverse }) => {
  const { addToCart } = useCart();
  const [choices, setChoices] = useState(() =>
    Object.fromEntries(service.fields.map((f) => [f.label, f.options[0]]))
  );
  const [qty, setQty] = useState(service.unit === 'm' ? 1 : 10);
  const [added, setAdded] = useState(false);

  const options = service.unit === 'm' ? { Ancho: '58 cm', ...choices } : choices;

  const handleAdd = () => {
    addToCart({ id: service.id, name: service.cartName, img: service.img, unit: service.unit }, options, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <article id={service.id} className={`svc tone-${service.tone} ${reverse ? 'is-reverse' : ''}`}>
      <div className="svc-media">
        <img src={service.img} alt={service.name} loading="lazy" />
      </div>

      <div className="svc-body">
        <span className="svc-tagline">{service.tagline}</span>
        <h2>{service.name}</h2>
        <p className="svc-short">{service.short}</p>

        <ul className="svc-features">
          {service.features.map((f) => <li key={f}><Check size={16} strokeWidth={3} /> {f}</li>)}
        </ul>

        {service.fields.map((field) => (
          <div key={field.label} className="svc-field">
            <span className="svc-label">{field.label}</span>
            <div className="svc-options" role="radiogroup" aria-label={field.label}>
              {field.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={choices[field.label] === opt}
                  className={`svc-option ${choices[field.label] === opt ? 'is-active' : ''}`}
                  onClick={() => setChoices((c) => ({ ...c, [field.label]: opt }))}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}

        {service.unit === 'm' && (
          <p className="svc-precio" role="status">
            <strong>{formatPesos(qty * precioMetro(qty))} más IVA</strong> por {formatQty(qty, 'm')}, a {formatPesos(precioMetro(qty))} el metro. {avisoMetros(qty)}
          </p>
        )}

        <div className="svc-buy">
          <div className="svc-qty">
            <span className="svc-label">{service.qtyLabel}</span>
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Menos"><Minus size={16} /></button>
              <input
                type="number"
                inputMode="numeric"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value, 10) || 1))}
                aria-label={service.qtyLabel}
              />
              <button onClick={() => setQty((q) => q + 1)} aria-label="Más"><Plus size={16} /></button>
            </div>
          </div>
          <button className={`btn btn-lg ${added ? 'btn-outline' : 'btn-dark'} svc-add`} onClick={handleAdd}>
            {added ? <><Check size={18} /> Agregado</> : <><Plus size={18} /> Agregar {formatQty(qty, service.unit)}</>}
          </button>
        </div>
        {added && <Link to="/carrito" className="svc-go-cart">Ver carrito</Link>}

        <p className="svc-note"><Info size={16} /> {service.note}</p>
      </div>
    </article>
  );
};

export default ServiceConfigurator;
