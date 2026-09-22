import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { productsData } from '../data/products';
import './Landing.css';
import { Layers, Image as ImageIcon, Scissors } from 'lucide-react';
import { Link } from 'react-router-dom';

const servicesList = [
  {
    title: 'Impresión DTF',
    description: 'Colores vibrantes y alta durabilidad para algodón y poliéster sin fondo ni bordes.',
    icon: <ImageIcon size={32} className="service-icon text-cyan" />
  },
  {
    title: 'Bordado Computarizado',
    description: 'Acabado premium y texturizado ideal para uniformes, gorras y prendas corporativas.',
    icon: <Scissors size={32} className="service-icon text-magenta" />
  },
  {
    title: 'Sublimación',
    description: 'Tinta fundida en la tela para prendas deportivas y gran formato, sin perder respirabilidad.',
    icon: <Layers size={32} className="service-icon text-yellow" />
  }
];

const Landing = () => {
  // Show first 3 products as featured
  const featuredProducts = productsData.slice(0, 3);

  return (
    <div className="landing-page">
      <Hero />
      <section id="services" className="services-section">
        <div className="services-container">
          <div className="services-header">
            <h2 className="section-title">Nuestros Servicios</h2>
            <p className="section-subtitle">Tecnología punta para cada tipo de prenda interior y exterior.</p>
          </div>
          <div className="services-grid">
            {servicesList.map((service, index) => (
              <div key={index} className="service-card glass-panel">
                <div className="icon-wrapper">
                  {service.icon}
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section" style={{ padding: '4rem 2rem 8rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="text-center" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title">Productos Destacados</h2>
          <p className="section-subtitle">Comienza a personalizar nuestras prendas más populares.</p>
        </div>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/catalog" className="btn btn-secondary">Ver Catálogo Completo</Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
