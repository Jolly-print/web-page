import { googleTagIds } from './config';

// Set in Vercel → Settings → Environment Variables (inactive until present):
//   VITE_GOOGLE_TAG_ID          e.g. G-XXXXXXX (GA4) or AW-1234567890
//   VITE_GOOGLE_ADS_CONVERSION  e.g. AW-1234567890/AbCdEfGh (conversion "send_to")
//   VITE_GOOGLE_ADS_CONVERSION_LLAMADA  same format, for calls; pending: calls send nothing until it is set
const TAG_ID = import.meta.env.VITE_GOOGLE_TAG_ID;
const ADS_CONVERSION = import.meta.env.VITE_GOOGLE_ADS_CONVERSION;
const ADS_LLAMADA = import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LLAMADA;

export const initAnalytics = () => {
  const ids = googleTagIds(TAG_ID, ADS_CONVERSION);
  if (!ids.length) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  ids.forEach((id) => window.gtag('config', id));

  // Every WhatsApp link on the site is a lead (cart checkout, floating button, CTAs).
  document.addEventListener(
    'click',
    (e) => {
      if (ADS_LLAMADA && e.target.closest?.('a[href^="tel:"]')) window.gtag('event', 'conversion', { send_to: ADS_LLAMADA });
      const link = e.target.closest?.('a[href^="https://wa.me/"]');
      if (!link) return;
      const fromCart = window.location.pathname === '/carrito';
      window.gtag('event', 'generate_lead', { method: 'whatsapp', source: fromCart ? 'carrito' : 'contacto' });
      if (ADS_CONVERSION) window.gtag('event', 'conversion', { send_to: ADS_CONVERSION });
    },
    true
  );
};
