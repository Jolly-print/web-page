import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './Breadcrumbs.css';

const Breadcrumbs = ({ items }) => (
  <nav className="breadcrumbs" aria-label="Ruta de navegación">
    <ol>
      {items.map((item, i) => (
        <li key={item.label}>
          {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
          {item.to && i < items.length - 1 ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumbs;
