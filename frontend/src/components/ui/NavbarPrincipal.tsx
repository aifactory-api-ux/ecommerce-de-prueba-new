import React, { useState } from 'react';
import { User } from '../../types';
import { tokens } from '../../styles/tokens';

interface NavbarPrincipalProps {
  user: User | null;
  onLogout: () => void;
}

export function NavbarPrincipal({ user, onLogout }: NavbarPrincipalProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
    backgroundColor: tokens.colors.surface,
    borderBottom: `1px solid ${tokens.colors.border}`,
    fontFamily: tokens.typography.font_family,
  };

  const logoContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing.sm,
  };

  const logoMarkStyle: React.CSSProperties = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: tokens.colors.primary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: tokens.colors.text_on_primary,
    fontWeight: 700,
    fontSize: '18px',
  };

  const logoTextStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h4.size,
    fontWeight: tokens.typography.headings.h4.weight,
    color: tokens.colors.text_primary,
  };

  const navLinksStyle: React.CSSProperties = {
    display: 'flex',
    gap: tokens.spacing.lg,
    alignItems: 'center',
  };

  const linkStyle: React.CSSProperties = {
    textDecoration: 'none',
    color: tokens.colors.text_primary,
    fontSize: tokens.typography.body.regular.size,
    fontWeight: 500,
    transition: 'color 0.3s ease-in-out',
  };

  const activeLinkStyle: React.CSSProperties = {
    ...linkStyle,
    color: tokens.colors.primary_dark,
  };

  const searchInputStyle: React.CSSProperties = {
    padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
    borderRadius: tokens.border_radius.medium,
    border: `1px solid ${tokens.colors.border}`,
    fontSize: tokens.typography.body.regular.size,
    backgroundColor: tokens.colors.surface,
    width: '170px',
    outline: 'none',
    transition: 'border-color 0.3s ease-in-out',
  };

  const cartButtonStyle: React.CSSProperties = {
    padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
    backgroundColor: tokens.colors.primary,
    color: tokens.colors.text_on_primary,
    border: 'none',
    borderRadius: tokens.border_radius.medium,
    fontSize: tokens.typography.button.size,
    fontWeight: tokens.typography.button.weight,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease-in-out',
  };

  const userSectionStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing.md,
  };

  const avatarStyle: React.CSSProperties = {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover' as const,
  };

  return (
    <nav style={navStyle} data-testid="navbar">
      <div style={logoContainerStyle}>
        <div style={logoMarkStyle}>C</div>
        <span style={logoTextStyle}>CatShop</span>
      </div>

      <div style={navLinksStyle} className="nav-links">
        <a href="/" style={linkStyle}>Inicio</a>
        <a href="/productos" style={activeLinkStyle} aria-current="page">Productos</a>
        <a href="/carrito" style={linkStyle}>Carrito</a>
        {user ? (
          <a href="/perfil" style={linkStyle}>Mi cuenta</a>
        ) : (
          <span />
        )}
      </div>

      <div style={userSectionStyle}>
        <input
          type="search"
          placeholder="Buscar productos..."
          style={searchInputStyle}
          aria-label="Buscar productos"
        />

        <button style={cartButtonStyle} aria-label="Ver carrito">
          Carrito
        </button>

        {user ? (
          <>
            {user.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={user.name}
                style={avatarStyle}
              />
            ) : (
              <div
                style={{
                  ...avatarStyle,
                  backgroundColor: tokens.colors.primary_light,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <button onClick={onLogout} style={{ ...linkStyle, cursor: 'pointer' }}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <a href="/login">
            <button style={cartButtonStyle}>Iniciar sesión</button>
          </a>
        )}
      </div>
    </nav>
  );
}