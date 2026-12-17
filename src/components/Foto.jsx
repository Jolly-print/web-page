import { FOTOS } from '../data/fotos';

const Foto = ({ id }) => {
  const foto = FOTOS[id];
  if (!foto.lista) return null;
  return <img className="foto" src={`/fotos/${foto.archivo}`} alt={foto.alt} width={foto.ancho} height={foto.alto} loading="lazy" />;
};

export default Foto;
