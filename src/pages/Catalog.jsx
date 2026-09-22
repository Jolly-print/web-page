import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { productsData } from '../data/products';
import './Catalog.css';

const Catalog = () => {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const filters = ['Todos', 'Playeras', 'Gorras', 'Sudaderas', 'Camisas'];

  const filteredProducts = activeFilter === 'Todos' 
    ? productsData 
    : productsData.filter(p => p.category === activeFilter);

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1 className="catalog-title">Catálogo Textil</h1>
        <p className="catalog-subtitle">Prendas premium exclusivas. Añade la técnica de impresión según lo que buscas.</p>
        
        <div className="services-pricing glass-panel">
          <h3>Personalización a tu Medida</h3>
          <p className="pricing-note text-secondary text-sm" style={{marginBottom: '1rem'}}>
            Los costos de personalización varían por tamaño y cantidad. Además hay <strong>costo único de digitalización o ponchado</strong> necesario para procesar tu diseño.
          </p>
          <div className="pricing-pills">
            <span className="pill pill-cyan"><strong>Impresión DTF</strong></span>
            <span className="pill pill-magenta"><strong>Bordado</strong></span>
            <span className="pill pill-yellow"><strong>Sublimación</strong> (Textil claro)</span>
          </div>
        </div>
      </div>

      <div className="filters-container">
        {filters.map(filter => (
          <button 
            key={filter} 
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Catalog;
