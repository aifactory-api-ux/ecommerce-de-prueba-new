import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { tokens } from './styles/tokens';
import { NavbarPrincipal } from './components/ui/NavbarPrincipal';
import { Footer } from './components/ui/Footer';
import { Inicio } from './pages/Inicio';
import { CatalogoDeProductos } from './pages/CatalogoDeProductos';
import { DetalleDeProducto } from './pages/DetalleDeProducto';
import { CarritoDeCompras } from './pages/CarritoDeCompras';
import { useAuth } from './hooks/useAuth';

const appStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: tokens.colors.background,
  fontFamily: tokens.typography.font_family,
};

const contentStyle: React.CSSProperties = {
  flex: 1,
};

function App() {
  const { user, logout } = useAuth();

  return (
    <BrowserRouter>
      <div style={appStyle}>
        <NavbarPrincipal user={user} onLogout={logout} />
        <div style={contentStyle}>
          <Routes>
            <Route path="/" element={<Inicio data-testid="inicio-page" />} />
            <Route path="/productos" element={<CatalogoDeProductos data-testid="catalogo-page" />} />
            <Route path="/productos/:id" element={<DetalleDeProducto />} />
            <Route path="/carrito" element={<CarritoDeCompras />} />
            <Route path="/404" element={<div data-testid="not-found-page">404 - Página no encontrada</div>} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;