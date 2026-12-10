// Set in Vercel → Settings → Environment Variables (inactive until present):
//   VITE_GOOGLE_TAG_ID          e.g. AW-1234567890 or G-XXXXXXX
//   VITE_GOOGLE_ADS_CONVERSION  e.g. AW-1234567890/AbCdEfGh (conversion "send_to")
const TAG_ID = import.meta.env.VITE_GOOGLE_TAG_ID;
const ADS_CONVERSION = import.meta.env.VITE_GOOGLE_ADS_CONVERSION;

export const initAnalytics = () => {
  if (!TAG_ID) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(TAG_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', TAG_ID);

  // Every WhatsApp link on the site is a lead (cart checkout, floating button, CTAs).
  document.addEventListener(
    'click',
    (e) => {
      const link = e.target.closest?.('a[href^="https://wa.me/"]');
      if (!link) return;
      const fromCart = window.location.pathname === '/carrito';
      window.gtag('event', 'generate_lead', { method: 'whatsapp', source: fromCart ? 'carrito' : 'contacto' });
      if (ADS_CONVERSION) window.gtag('event', 'conversion', { send_to: ADS_CONVERSION });
    },
    true
  );
};
