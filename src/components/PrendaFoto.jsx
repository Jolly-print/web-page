import { COLORS, coloresDe, estampadoDe, tintaDe } from '../data/products';
import './PrendaFoto.css';

// Foto de la prenda en el color elegido; si es el de la foto, no se pinta nada.
// conLogo: le pone encima el logo de Jolly Print como ejemplo de impresión.
const PrendaFoto = ({ product, color, conLogo = false, className = '' }) => {
  // COLORS al final: carritos guardados con el nombre anterior de la gorra trucker ("Rojo").
  const tono = color !== product.color.name && [...coloresDe(product), ...COLORS].find((c) => c.name === color);
  const capa = `url(${tintaDe(product.img)})`;
  return (
    <span className={`prenda-foto ${className}`}>
      <img src={product.img} alt={tono ? `${product.name}, color ${color.toLowerCase()}` : product.name} loading="lazy" />
      {tono && (
        <span
          className="prenda-tinta"
          aria-hidden="true"
          style={{ backgroundColor: tono.tinte || tono.hex, backgroundImage: capa, maskImage: capa, WebkitMaskImage: capa }}
        />
      )}
      {conLogo && <img src={estampadoDe(product.img)} alt="" loading="lazy" className="prenda-logo" />}
    </span>
  );
};

export default PrendaFoto;
