import { Link, useSearchParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { productsData, CATEGORIES } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import './Catalog.css';

const Catalog = () => {
  const [params, setParams] = useSearchParams();
  const requested = params.get('categoria');
  const active = CATEGORIES.includes(requested) ? requested : 'Todos';

  usePageMeta(
    `Catálogo${active !== 'Todos' ? ` de ${active}` : ''} personalizables | Jolly Print`,
    'Playeras, sudaderas, gorras, camisas y uniformes listos para personalizar con DTF, bordado o sublimación.'
  );

  const products = active === 'Todos' ? productsData : productsData.filter((p) => p.category === active);

  const select = (cat) => setParams(cat === 'Todos' ? {} : { categoria: cat }, { replace: true });

  return (
    <div className="catalog">
      <header className="catalog-hero">
        <div className="container">
          <span className="eyebrow">Catálogo</span>
          <h1>Elige tus prendas</h1>
          <p>Configura color, talla y técnica en cada producto y agrégalo a tu cotización. Al final la enviamos por WhatsApp.</p>
        </div>
      </header>

      <div className="container">
        <div className="catalog-toolbar">
          <div className="filters" role="tablist" aria-label="Categorías">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                className={`filter ${active === cat ? 'is-active' : ''}`}
                onClick={() => select(cat)}
              >
                {cat}
                <span>{cat === 'Todos' ? productsData.length : productsData.filter((p) => p.category === cat).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="catalog-note">
          <Info size={20} />
          <p>
            El precio depende de la técnica, el tamaño del diseño y la cantidad. Toda personalización incluye un
            <strong> cobro único de digitalización o ponchado</strong> de tu diseño. ¿Ya tienes tus prendas o solo
            necesitas DTF? <Link to="/servicios">Ve DTF por metro y servicios →</Link>
          </p>
        </div>

        <div className="products-grid catalog-grid">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
