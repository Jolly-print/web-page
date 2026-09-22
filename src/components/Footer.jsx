import { MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '3rem 2rem',
      background: 'var(--bg-surface-elevated)',
      borderTop: '1px solid var(--border-color)',
      color: 'var(--text-secondary)',
      marginTop: 'auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        <a href="https://www.facebook.com/JollyPrintDTF" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> 
          <span>Facebook</span>
        </a>
        <a href="https://www.instagram.com/jolly_print/" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E4405F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> 
          <span>Instagram</span>
        </a>
        <a href="https://wa.me/528130792643" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg> 
          <span>WhatsApp</span>
        </a>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <MapPin size={20} style={{ color: 'var(--brand-cyan)' }} />
        <h4 style={{ color: 'var(--text-primary)', margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>Punto de Recolección Física</h4>
      </div>
      <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.6' }}>
        C. Julian Villagran #469, Col. Centro<br />
        Monterrey, N.L., México. C.P. 64000
      </p>
      <div style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.5 }}>
        &copy; {new Date().getFullYear()} Jolly Print. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
