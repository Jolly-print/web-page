import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { filmMessage, formatPesos, QUOTE_INTRO, whatsappUrl } from '../config';
import { ANCHO_FILM, METROS_DIBUJADOS, acomodar, calcularFilm, leerNumero, textoResultado } from '../utils/film';
import { avisoMetros, precioMetro } from '../utils/precios';
import './FilmCalculator.css';

const TIPOS = ['image/png', 'image/jpeg', 'image/webp'];
const EJEMPLO = { url: '/logo.webp', nombre: '', proporcion: 451 / 512 };

const ERRORES = {
  datos: 'Escribe ancho, alto y piezas con números mayores a cero. Las piezas van completas.',
  ancho: `El ancho máximo es ${ANCHO_FILM} cm.`,
  archivo: 'No pudimos abrir ese archivo. Elige un PNG, JPG o WebP.',
};

const altoProporcional = (ancho, proporcion) => {
  const alto = leerNumero(ancho) * proporcion;
  return Number.isFinite(alto) ? String(Math.max(0.1, Math.round(alto * 10) / 10)) : '';
};

const numeros = ({ ancho, alto, piezas }) => ({ ancho: leerNumero(ancho), alto: leerNumero(alto), piezas: leerNumero(piezas) });

const INICIAL = { ancho: '10', alto: altoProporcional('10', EJEMPLO.proporcion), piezas: '50' };

const marcas = (hasta, paso) => Array.from({ length: Math.floor(hasta / paso) + 1 }, (_, i) => i * paso);

const FilmCalculator = ({ title }) => {
  const [logo, setLogo] = useState(EJEMPLO);
  const [campos, setCampos] = useState(INICIAL);
  // Última medida válida: el film no se vacía mientras la persona borra y vuelve a escribir.
  const [dibujo, setDibujo] = useState(() => numeros(INICIAL));
  const [errorArchivo, setErrorArchivo] = useState(false);

  useEffect(() => () => { if (logo !== EJEMPLO) URL.revokeObjectURL(logo.url); }, [logo]);

  const datos = numeros(campos);
  const resultado = calcularFilm(datos);

  const actualizar = (cambios) => {
    const nuevos = { ...campos, ...cambios };
    setCampos(nuevos);
    const n = numeros(nuevos);
    if (!calcularFilm(n).error) setDibujo(n);
  };

  const elegirArchivo = async (e) => {
    const input = e.target;
    const archivo = input.files[0];
    if (!archivo) return;
    const url = URL.createObjectURL(archivo);
    try {
      if (!TIPOS.includes(archivo.type)) throw new Error('tipo');
      const img = new Image();
      img.src = url;
      await img.decode();
      const proporcion = img.naturalHeight / img.naturalWidth;
      setLogo({ url, nombre: archivo.name, proporcion });
      actualizar({ alto: altoProporcional(campos.ancho, proporcion) });
      setErrorArchivo(false);
    } catch {
      URL.revokeObjectURL(url);
      setErrorArchivo(true);
    }
    input.value = '';
  };

  const film = calcularFilm(dibujo);
  const copias = acomodar(film, dibujo.piezas);
  const largo = Math.min(film.metros, METROS_DIBUJADOS) * 100;

  const campo = (nombre, etiqueta, inputMode, alCambiar) => (
    <label className="film-campo">
      <span>{etiqueta}</span>
      <input
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        maxLength={7}
        value={campos[nombre]}
        onChange={(e) => alCambiar(e.target.value)}
        aria-invalid={Boolean(resultado.error) && (resultado.error === 'ancho' ? nombre !== 'piezas' : !(datos[nombre] > 0) || (nombre === 'piezas' && !Number.isInteger(datos.piezas)))}
        aria-describedby="film-resultado"
      />
    </label>
  );

  return (
    <section className="film tapete">
      <div className="container film-grid">
        <div className="film-copy">
          <h1>{title}</h1>
          <p className="film-linea">Sube tu logo, pon la medida y mira cuántos metros de DTF necesitas.</p>

          <div className="film-archivo">
            <label className="btn film-subir">
              {logo === EJEMPLO ? 'Subir mi logo' : 'Cambiar mi logo'}
              <input type="file" accept={TIPOS.join(',')} onChange={elegirArchivo} aria-describedby="film-privado" />
            </label>
            <p id="film-privado">
              {logo.nombre && <span className="film-nombre">{logo.nombre}</span>}
              Tu archivo no se sube a ningún lado.
            </p>
          </div>
          <p className="film-error" role="alert">{errorArchivo && ERRORES.archivo}</p>

          <div className="film-campos">
            {campo('ancho', 'Ancho (cm)', 'decimal', (v) => actualizar({ ancho: v, alto: altoProporcional(v, logo.proporcion) }))}
            {campo('alto', 'Alto (cm)', 'decimal', (v) => actualizar({ alto: v }))}
            {campo('piezas', 'Piezas', 'numeric', (v) => actualizar({ piezas: v }))}
          </div>

          <div id="film-resultado" className="film-resultado" aria-live="polite">
            {resultado.error ? (
              <p className="film-texto">{ERRORES[resultado.error]}</p>
            ) : (
              <>
                <p className="film-texto">{textoResultado(datos, resultado)}</p>
                <p className="film-precio">Total: {formatPesos(resultado.metros * precioMetro(resultado.metros))} <span>+ IVA</span></p>
                <p>{resultado.girado && 'Van girados 90° para gastar menos film. '}{formatPesos(precioMetro(resultado.metros))} por metro, más IVA. El taller te confirma los metros.</p>
                {avisoMetros(resultado.metros) && <p><strong>{avisoMetros(resultado.metros)}</strong></p>}
              </>
            )}
          </div>

          <a
            href={whatsappUrl(resultado.error ? `${QUOTE_INTRO} DTF por metro.` : filmMessage(datos, resultado.metros))}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-lg"
          >
            {resultado.error ? 'Preguntar por WhatsApp' : 'Cotizar este pedido por WhatsApp'}
          </a>
          <p className="film-nota">Se abre el chat con tu medida. Ahí nos mandas el archivo.</p>
          <Link to="/catalogo" className="film-otro">Quiero prendas o bordado</Link>
        </div>

        <div className="film-mesa">
          <div
            className="film-tapete"
            style={{ '--largo': largo }}
            role="img"
            aria-label={`Film de ${ANCHO_FILM} cm de ancho: ${textoResultado(dibujo, film)}`}
          >
            {[...marcas(50, 10), ANCHO_FILM].map((n) => <span key={n} className="film-marca-x" style={{ '--n': n }}>{n}</span>)}
            {marcas(largo, largo / 10).map((n) => <span key={n} className="film-marca-y" style={{ '--n': n }}>{n}</span>)}
            <div className="film-hoja">
              {copias.map(({ x, y }, i) => (
                <img
                  key={i}
                  src={logo.url}
                  alt=""
                  style={{
                    '--x': film.girado ? x + dibujo.alto : x,
                    '--y': y,
                    '--w': dibujo.ancho,
                    '--h': dibujo.alto,
                    '--giro': film.girado ? '90deg' : '0deg',
                  }}
                />
              ))}
            </div>
          </div>
          {copias.length < dibujo.piezas && (
            <p className="film-parcial">
              Aquí ves {copias.length} de {dibujo.piezas.toLocaleString('es-MX')} piezas. El cálculo sí cuenta todas.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default FilmCalculator;
