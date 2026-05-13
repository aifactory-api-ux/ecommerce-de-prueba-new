import React, { useEffect } from 'react';
import { tokens } from '../styles/tokens';
import { useProducts } from '../hooks/useProducts';
import { CardDeProducto } from '../components/ui/CardDeProducto';

export function Inicio() {
  const { products, loading, error, fetchProducts } = useProducts();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: tokens.colors.background,
    fontFamily: tokens.typography.font_family,
  };

  const heroStyle: React.CSSProperties = {
    backgroundColor: tokens.colors.primary_light,
    padding: `${tokens.spacing.xxl} ${tokens.spacing.lg}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1280px',
    margin: '0 auto',
    gap: tokens.spacing.xl,
  };

  const heroContentStyle: React.CSSProperties = {
    flex: 1,
  };

  const heroTitleStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h1.size,
    fontWeight: tokens.typography.headings.h1.weight,
    lineHeight: tokens.typography.headings.h1.line_height,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.md,
  };

  const heroSubtitleStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h2.size,
    fontWeight: tokens.typography.headings.h2.weight,
    lineHeight: tokens.typography.headings.h2.line_height,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.md,
  };

  const heroCopyStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.large.size,
    color: tokens.colors.text_secondary,
    marginBottom: tokens.spacing.lg,
    lineHeight: tokens.typography.body.large.line_height,
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: 'flex',
    gap: tokens.spacing.md,
  };

  const primaryButtonStyle: React.CSSProperties = {
    padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
    backgroundColor: tokens.colors.primary,
    color: tokens.colors.text_on_primary,
    border: 'none',
    borderRadius: tokens.border_radius.medium,
    fontSize: tokens.typography.button.size,
    fontWeight: tokens.typography.button.weight,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease-in-out',
  };

  const secondaryButtonStyle: React.CSSProperties = {
    padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
    backgroundColor: tokens.colors.surface,
    color: tokens.colors.primary_dark,
    border: 'none',
    borderRadius: tokens.border_radius.medium,
    fontSize: tokens.typography.button.size,
    fontWeight: tokens.typography.button.weight,
    cursor: 'pointer',
    transition: 'all 0.3s ease-in-out',
  };

  const heroImageStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const heroImagePlaceholderStyle: React.CSSProperties = {
    width: '430px',
    height: '300px',
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.border_radius.large,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const sectionStyle: React.CSSProperties = {
    padding: `${tokens.spacing.xl} ${tokens.spacing.lg}`,
    maxWidth: '1280px',
    margin: '0 auto',
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h2.size,
    fontWeight: tokens.typography.headings.h2.weight,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.sm,
  };

  const sectionSubtitleStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    color: tokens.colors.text_secondary,
    marginBottom: tokens.spacing.lg,
  };

  const categoryGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
    gap: tokens.spacing.lg,
  };

  const categoryCardStyle: React.CSSProperties = {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.border_radius.large,
    padding: tokens.spacing.lg,
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing.md,
    transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
    cursor: 'pointer',
    boxShadow: tokens.shadows.card,
  };

  const categoryIconStyle: React.CSSProperties = {
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
  };

  const categoryInfoStyle: React.CSSProperties = {
    flex: 1,
  };

  const categoryNameStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h4.size,
    fontWeight: tokens.typography.headings.h4.weight,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.xs,
  };

  const categoryDescStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.small.size,
    color: tokens.colors.text_secondary,
    marginBottom: tokens.spacing.xs,
  };

  const categoryCtaStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.small.size,
    color: tokens.colors.primary_dark,
    fontWeight: 600,
  };

  const productGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: tokens.spacing.lg,
  };

  const categories = [
    { name: 'Alimento', description: 'Comida premium para gatos', icon: '🍖', color: tokens.colors.primary_light },
    { name: 'Juguetes', description: 'Diversión asegurada', icon: '🎾', color: tokens.colors.secondary_light },
    { name: 'Higiene', description: 'Cuidado y limpieza', icon: '🧴', color: '#E8F5E9' },
    { name: 'Descanso', description: 'Camas y rascadores', icon: '🛏️', color: '#FCE4EC' },
  ];

  const handleAddToCart = (productId: number) => {
    console.log('Added to cart:', productId);
  };

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <div style={heroContentStyle}>
          <h1 style={heroTitleStyle}>Encuentra lo mejor para tu gato</h1>
          <p style={heroSubtitleStyle}>Productos especializados para el cuidado de tu felino</p>
          <p style={heroCopyStyle}>
            Descubre nuestra selección de productos de alta calidad, desde alimentos premium
            hasta juguetes interactivos y accesorios de higiene.
          </p>
          <div style={buttonGroupStyle}>
            <button style={primaryButtonStyle}>Ver catálogo</button>
            <button style={secondaryButtonStyle}>Más información</button>
          </div>
        </div>
        <div style={heroImageStyle}>
          <div style={heroImagePlaceholderStyle}>
            <span style={{ fontSize: '48px' }}>🐱</span>
          </div>
        </div>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Categorías</h2>
        <p style={sectionSubtitleStyle}>Explora nuestra selección por categoría</p>
        <div style={categoryGridStyle}>
          {categories.map((cat, index) => (
            <div
              key={index}
              style={categoryCardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = tokens.shadows.dropdown;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = tokens.shadows.card;
              }}
            >
              <div style={{ ...categoryIconStyle, backgroundColor: cat.color }}>
                {cat.icon}
              </div>
              <div style={categoryInfoStyle}>
                <div style={categoryNameStyle}>{cat.name}</div>
                <div style={categoryDescStyle}>{cat.description}</div>
                <span style={categoryCtaStyle}>Ver productos →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Productos Populares</h2>
        <p style={sectionSubtitleStyle}>Los favoritos de nuestros clientes</p>
        <div style={buttonGroupStyle} style={{ marginBottom: tokens.spacing.lg }}>
          <button style={secondaryButtonStyle}>Ver todo el catálogo</button>
        </div>

        {loading && (
          <div data-testid="loading-indicator" style={{ textAlign: 'center', padding: tokens.spacing.xl }}>
            Cargando productos...
          </div>
        )}

        {error && (
          <div data-testid="error-message" style={{ textAlign: 'center', padding: tokens.spacing.xl, color: tokens.colors.error }}>
            Error al cargar productos: {error}
          </div>
        )}

        {!loading && !error && (
          <div style={productGridStyle} data-testid="featured-products-section">
            {products.slice(0, 4).map((product) => (
              <CardDeProducto
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}