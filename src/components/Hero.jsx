import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="glow glow-cyan"></div>
        <div className="glow glow-magenta"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">
          Estilo y Calidad en <br />
          <span className="text-gradient">Alta Resolución</span>
        </h1>
        <p className="hero-subtitle">
          Especialistas en DTF, Bordados y Sublimación Textil. Lleva tu marca al siguiente nivel con acabados premium y durabilidad insuperable.
        </p>
        <div className="hero-buttons">
          <Link to="/catalog" className="btn btn-primary">Ver Catálogo</Link>
          <a href="#services" className="btn btn-secondary">Nuestros Servicios</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
