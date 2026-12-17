import { BUSINESS, QUOTE_INTRO, whatsappUrl } from '../config';
import './AvisoPrivacidad.css';

const AvisoPrivacidad = () => (
  <div className="aviso container">
    <span className="eyebrow">Legal</span>
    <h1>Aviso de privacidad</h1>
    <p className="aviso-date">Última actualización: diciembre de 2026</p>

    <h2>Responsable</h2>
    <p>
      {BUSINESS.name}, con domicilio en {BUSINESS.address[0]}, {BUSINESS.address[1]}, es responsable del
      tratamiento de los datos personales que nos proporcionas.
    </p>

    <h2>Datos que recabamos</h2>
    <ul>
      <li>Los que nos compartes por WhatsApp para cotizar o hacer un pedido: nombre, teléfono, dirección de envío y los diseños o logotipos que nos envías.</li>
      <li>Datos de navegación de este sitio, como páginas visitadas y clics, mediante herramientas de medición de Google (Google Analytics / Google Ads), cuando están activas.</li>
    </ul>
    <p>No recabamos datos personales sensibles ni datos financieros a través de este sitio. Si pagas en línea, los datos de tu tarjeta los capturas en Mercado Pago y nosotros no los vemos; solo recibimos la confirmación de tu pago y tus datos de contacto.</p>

    <h2>Para qué usamos tus datos</h2>
    <p><strong>Finalidades necesarias:</strong> calcular el precio de tu pedido, producir y entregar tu pedido, y comunicarnos contigo sobre él.</p>
    <p>
      <strong>Finalidades secundarias:</strong> medir el desempeño del sitio y de nuestra publicidad, y enviarte promociones.
      Puedes pedirnos en cualquier momento que no usemos tus datos para estas finalidades; esto no afecta tu pedido.
    </p>

    <h2>Con quién los compartimos</h2>
    <p>
      Solo con empresas de paquetería cuando necesitas envío, con Mercado Pago cuando pagas en línea, y con los proveedores de las herramientas de medición
      mencionadas. No vendemos ni rentamos tus datos.
    </p>

    <h2>Almacenamiento en tu navegador</h2>
    <p>
      Tu carrito se guarda en tu propio navegador (almacenamiento local) para que no se pierda al
      recargar la página. Las herramientas de Google pueden usar cookies; puedes borrarlas o bloquearlas desde la
      configuración de tu navegador.
    </p>

    <h2>Tus derechos (ARCO)</h2>
    <p>
      Puedes solicitar el acceso, rectificación, cancelación u oposición al uso de tus datos, o revocar tu
      consentimiento, escribiéndonos por{' '}
      <a href={whatsappUrl(`${QUOTE_INTRO}. Además quiero ejercer mis derechos ARCO.`)} target="_blank" rel="noreferrer">
        WhatsApp al {BUSINESS.whatsappDisplay}
      </a>
      . Te responderemos en un plazo máximo de 20 días hábiles.
    </p>

    <h2>Cambios a este aviso</h2>
    <p>Cualquier cambio a este aviso de privacidad se publicará en esta misma página.</p>
  </div>
);

export default AvisoPrivacidad;
