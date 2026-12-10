import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <p className="not-found-code text-gradient">404</p>
      <h1 className="not-found-title">Página no encontrada</h1>
      <p className="not-found-subtitle text-secondary">
        La página que buscas no existe o fue movida.
      </p>
      <div className="not-found-buttons">
        <Link to="/" className="btn btn-primary">Volver al Inicio</Link>
        <Link to="/catalog" className="btn btn-secondary">Ver Catálogo</Link>
      </div>
    </div>
  );
};

export default NotFound;
