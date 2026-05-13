import React from 'react';
import { tokens } from '../../styles/tokens';

interface SocialLink {
  platform: string;
  url: string;
}

interface FooterProps {
  socialLinks?: SocialLink[];
}

export function Footer({ socialLinks = [] }: FooterProps) {
  const footerStyle: React.CSSProperties = {
    backgroundColor: tokens.colors.surface,
    borderTop: `1px solid ${tokens.colors.border}`,
    padding: `${tokens.spacing.lg} ${tokens.spacing.xl}`,
    fontFamily: tokens.typography.font_family,
  };

  const contentStyle: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.lg,
  };

  const topSectionStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: tokens.spacing.lg,
  };

  const logoSectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.md,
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

  const linksSectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.sm,
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    fontWeight: 600,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.xs,
  };

  const linkStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    color: tokens.colors.text_secondary,
    textDecoration: 'none',
    transition: 'color 0.3s ease-in-out',
  };

  const socialLinksStyle: React.CSSProperties = {
    display: 'flex',
    gap: tokens.spacing.md,
  };

  const socialIconStyle: React.CSSProperties = {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: tokens.colors.primary_light,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: tokens.colors.primary_dark,
    textDecoration: 'none',
    transition: 'background-color 0.3s ease-in-out',
  };

  const bottomSectionStyle: React.CSSProperties = {
    borderTop: `1px solid ${tokens.colors.border}`,
    paddingTop: tokens.spacing.md,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: tokens.spacing.md,
  };

  const copyrightStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.small.size,
    color: tokens.colors.text_secondary,
  };

  const legalLinksStyle: React.CSSProperties = {
    display: 'flex',
    gap: tokens.spacing.lg,
  };

  const defaultLinks = [
    { text: 'Política de privacidad', href: '/privacidad' },
    { text: 'Términos de servicio', href: '/terminos' },
    { text: 'Contacto', href: '/contacto' },
  ];

  return (
    <footer style={footerStyle} role="contentinfo" aria-label="Pie de página">
      <div style={contentStyle}>
        <div style={topSectionStyle}>
          <div style={logoSectionStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: tokens.spacing.sm }}>
              <div style={logoMarkStyle}>C</div>
              <span style={logoTextStyle}>CatShop</span>
            </div>
            <p style={{ fontSize: tokens.typography.body.regular.size, color: tokens.colors.text_secondary, maxWidth: '300px' }}>
              Tu tienda especializada en productos para gatos. Todo lo que tu felino necesita.
            </p>
          </div>

          <div style={linksSectionStyle}>
            <span style={sectionTitleStyle}>Navegación</span>
            <a href="/" style={linkStyle}>Inicio</a>
            <a href="/productos" style={linkStyle}>Productos</a>
            <a href="/carrito" style={linkStyle}>Carrito</a>
          </div>

          <div style={linksSectionStyle}>
            <span style={sectionTitleStyle}>Legal</span>
            <a href="/privacidad" style={linkStyle}>Política de privacidad</a>
            <a href="/terminos" style={linkStyle}>Términos de servicio</a>
            <a href="/contacto" style={linkStyle}>Contacto</a>
          </div>

          {socialLinks.length > 0 && (
            <div style={linksSectionStyle}>
              <span style={sectionTitleStyle}>Síguenos</span>
              <div style={socialLinksStyle}>
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={socialIconStyle}
                    aria-label={link.platform}
                  >
                    {link.platform.charAt(0).toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={bottomSectionStyle}>
          <span style={copyrightStyle}>© 2024 CatShop. Todos los derechos reservados.</span>
          <div style={legalLinksStyle}>
            {defaultLinks.map((link, index) => (
              <a key={index} href={link.href} style={linkStyle}>
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}