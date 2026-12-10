import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import './NotFound.css';

const NotFound = () => {
  usePageMeta('Página no encontrada | Jolly Print');

  return (
    <div className="not-found container">
      <p className="not-found-code text-gradient">404</p>
      <h1>Página no encontrada</h1>
      <p className="not-found-text">La página que buscas no existe o fue movida.</p>
      <div className="not-found-buttons">
        <Link to="/" className="btn btn-primary">Volver al inicio</Link>
        <Link to="/catalogo" className="btn btn-outline">Ver catálogo</Link>
      </div>
    </div>
  );
};

export default NotFound;
