import { useCart } from '../context/CartContext';
import { ESCALONES, escalonDe, piezasMayoreo, siguienteEscalon } from '../utils/precios';
import './Mayoreo.css';

const Mayoreo = () => {
  const { cart } = useCart();
  const piezas = piezasMayoreo(cart);
  const actual = escalonDe(piezas);
  const siguiente = siguienteEscalon(piezas);
  const faltan = siguiente && siguiente.desde - piezas;

  return (
    <div className="mayoreo">
      <p className="mayoreo-titulo">Mientras más prendas agregas, menos pagas por cada una</p>
      <p role="status">
        {piezas === 0 && `Combina prendas, tallas y colores: el precio baja desde ${ESCALONES[1].desde} piezas.`}
        {piezas > 0 && siguiente && <>Llevas {piezas}. <strong>Agrega {faltan} más y baja el precio de todas.</strong></>}
        {!siguiente && <>Llevas {piezas}. <strong>Ya tienes nuestro mejor precio en todas.</strong></>}
      </p>
      <ol>
        {ESCALONES.map((e) => (
          <li key={e.desde} className={piezas >= e.desde ? 'is-listo' : ''} aria-current={piezas > 0 && e === actual ? 'step' : undefined}>
            {e.desde === 1 ? '1 pieza' : `${e.desde}+`}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Mayoreo;
