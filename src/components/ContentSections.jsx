import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { findServicePage } from '../data/servicePages';
import { findGuia } from '../data/guias';
import './ContentSections.css';
import { lowerFirst } from '../utils/text';
import { BUSINESS, QUOTE_INTRO, whatsappUrl } from '../config';

const ContentSections = ({ sections }) => (
  <div className="prose">
    {sections.map((s, i) => {
      const guide = s.guide && findGuia(s.guide);
      const service = s.link && findServicePage(s.link);
      return (
        <section key={s.h2 || i}>
          {s.h2 && <h2>{s.h2}</h2>}
          {s.p?.map((t) => <p key={t}>{t}</p>)}
          {s.list && (
            <ul>
              {s.list.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {s.contacto && (
            <ul>
              <li>Llamadas: <a href={`tel:+${BUSINESS.telefono}`}>{BUSINESS.telefonoDisplay}</a></li>
              <li>WhatsApp: <a href={whatsappUrl(`${QUOTE_INTRO}.`)} target="_blank" rel="noreferrer">{BUSINESS.whatsappDisplay}</a></li>
            </ul>
          )}
          {s.items?.map((it) => (
            <div key={it.h3}>
              <h3>{it.h3}</h3>
              <p>{it.p}</p>
            </div>
          ))}
          {s.table && (
            <div className="prose-table">
              <table>
                <thead>
                  <tr>{s.table.head.map((h) => <th key={h || 'x'} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {s.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, j) => (j === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.nota && <p>{s.nota}</p>}
          {s.catalog && (
            <Link className="prose-link" to={typeof s.catalog === 'string' ? `/catalogo?categoria=${s.catalog}` : '/catalogo'}>
              Ver modelos en el catálogo
            </Link>
          )}
          {guide && (
            <Link className="prose-guide" to={`/guias/${guide.slug}`}>
              <BookOpen size={18} /> <span>Guía: {guide.h1}</span>
            </Link>
          )}
          {s.enlace && <Link className="prose-link" to={s.enlace.to}>{s.enlace.texto}</Link>}
          {service && (
            <Link className="prose-link" to={`/${service.slug}`}>
              Conoce nuestro servicio de {lowerFirst(service.nav)}
            </Link>
          )}
        </section>
      );
    })}
  </div>
);

export default ContentSections;
