import { useNavigate } from 'react-router-dom';
import { MapPin, ChevronDown } from 'lucide-react';
import { estados, REGIONES } from '../data/estados';

const StateSwitcher = ({ current }) => {
  const navigate = useNavigate();
  return (
    <label className="state-switcher">
      <MapPin size={15} />
      <span>{current.name}, México</span>
      <ChevronDown size={15} />
      <select
        value={current.slug}
        onChange={(e) => navigate(`/estados/${e.target.value}`)}
        aria-label="Cambiar de estado"
      >
        {REGIONES.map((region) => (
          <optgroup key={region} label={region}>
            {estados.filter((e) => e.region === region).map((e) => (
              <option key={e.slug} value={e.slug}>{e.name}</option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
};

export default StateSwitcher;
