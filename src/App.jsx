import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import { WhatsAppFloat } from './components/Sections';
import Landing from './pages/Landing';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import Servicios from './pages/Servicios';
import Estados from './pages/Estados';
import EstadoLanding from './pages/EstadoLanding';
import CiudadLanding from './pages/CiudadLanding';
import AvisoPrivacidad from './pages/AvisoPrivacidad';
import ServicePage from './pages/ServicePage';
import Guias from './pages/Guias';
import GuiaPage from './pages/GuiaPage';
import { servicePages } from './data/servicePages';
import NotFound from './pages/NotFound';
import { CartProvider } from './context/CartContext';
import { useRouteMeta } from './hooks/usePageMeta';

const RouteMeta = () => {
  useRouteMeta();
  return null;
};

function App() {
  return (
    <CartProvider>
      <ScrollManager />
      <RouteMeta />
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/carrito" element={<Cart />} />
            <Route path="/estados" element={<Estados />} />
            <Route path="/estados/:slug" element={<EstadoLanding />} />
            <Route path="/estados/:slug/:ciudad" element={<CiudadLanding />} />
            <Route path="/aviso-de-privacidad" element={<AvisoPrivacidad />} />
            {servicePages.map((p) => (
              <Route key={p.slug} path={`/${p.slug}`} element={<ServicePage key={p.slug} page={p} />} />
            ))}
            <Route path="/guias" element={<Guias />} />
            <Route path="/guias/:slug" element={<GuiaPage />} />
            <Route path="/catalog" element={<Navigate to="/catalogo" replace />} />
            <Route path="/cart" element={<Navigate to="/carrito" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </CartProvider>
  );
}

export default App;
