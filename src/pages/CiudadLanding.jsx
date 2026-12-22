import { Link, useParams } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import ServicePage from './ServicePage';
import NotFound from './NotFound';
import { ciudades, ciudadesDe, findCiudad } from '../data/ciudades';
import { ciudadPage } from '../data/ciudadPages';
import './EstadoLanding.css';

const CiudadLanding = () => {
  const { slug, ciudad: ciudadSlug } = useParams();
  const ciudad = findCiudad(slug, ciudadSlug);
  if (!ciudad) return <NotFound />;

  return (
    <ServicePage key={ciudad.path} page={ciudadPage(ciudad, ciudades.indexOf(ciudad))}>
      <section className="section nearby">
        <div className="container">
          <h2 className="nearby-title">Uniformes con DTF en otras ciudades de {ciudad.estado.name}</h2>
          <div className="nearby-list">
            {ciudadesDe(slug).filter((c) => c !== ciudad).map((c) => (
              <Link key={c.slug} to={c.path} className="chip"><MapPin size={14} /> {c.name}</Link>
            ))}
            <Link to={`/estados/${slug}`} className="chip chip-dark">Ver {ciudad.estado.name}</Link>
          </div>
        </div>
      </section>
    </ServicePage>
  );
};

export default CiudadLanding;
