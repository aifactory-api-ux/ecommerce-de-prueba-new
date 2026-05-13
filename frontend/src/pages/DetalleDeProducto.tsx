import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { tokens } from '../styles/tokens';
import { useProducts } from '../hooks/useProducts';
import { CTAButton } from '../components/ui/CTAButton';

export function DetalleDeProducto() {
  const { id } = useParams<{ id: string }>();
  const { selectedProduct, loading, error, fetchProductById } = useProducts();

  useEffect(() => {
    if (id) {
      fetchProductById(parseInt(id, 10));
    }
  }, [id, fetchProductById]);

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: tokens.colors.background,
    fontFamily: tokens.typography.font_family,
    padding: `${tokens.spacing.xl} ${tokens.spacing.lg}`,
  };

  const contentStyle: React.CSSProperties = {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'flex',
    gap: tokens.spacing.xl,
    flexWrap: 'wrap',
  };

  const imageSectionStyle: React.CSSProperties = {
    flex: '1 1 400px',
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.border_radius.large,
    padding: tokens.spacing.lg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
  };

  const detailsSectionStyle: React.CSSProperties = {
    flex: '1 1 400px',
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.md,
  };

  const categoryStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    color: tokens.colors.text_secondary,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h1.size,
    fontWeight: tokens.typography.headings.h1.weight,
    color: tokens.colors.text_primary,
    lineHeight: tokens.typography.headings.h1.line_height,
  };

  const priceStyle: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: 700,
    color: tokens.colors.primary_dark,
  };

  const ratingStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing.sm,
    fontSize: tokens.typography.body.regular.size,
    color: tokens.colors.text_secondary,
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.large.size,
    color: tokens.colors.text_primary,
    lineHeight: tokens.typography.body.large.line_height,
  };

  const stockStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    color: tokens.colors.text_secondary,
  };

  const placeholderImageStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '400px',
    height: '300px',
    backgroundColor: tokens.colors.primary_light,
    borderRadius: tokens.border_radius.medium,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '64px',
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ textAlign: 'center', padding: tokens.spacing.xxl }}>
          Cargando producto...
        </div>
      </div>
    );
  }

  if (error || !selectedProduct) {
    return (
      <div style={containerStyle}>
        <div data-testid="not-found-message" style={{ textAlign: 'center', padding: tokens.spacing.xxl }}>
          Producto no encontrado
        </div>
      </div>
    );
  }

  const isOutOfStock = selectedProduct.stock === 0;

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <div style={imageSectionStyle}>
          {selectedProduct.image_url ? (
            <img
              src={selectedProduct.image_url}
              alt={selectedProduct.name}
              style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }}
            />
          ) : (
            <div style={placeholderImageStyle}>🐱</div>
          )}
        </div>

        <div style={detailsSectionStyle}>
          <span style={categoryStyle}>{selectedProduct.category}</span>
          <h1 data-testid="product-name" style={titleStyle}>
            {selectedProduct.name}
          </h1>
          <div style={ratingStyle}>
            <span>★</span>
            <span>{selectedProduct.rating.toFixed(1)}</span>
            <span>({selectedProduct.stock} disponibles)</span>
          </div>
          <div style={priceStyle}>${selectedProduct.price.toFixed(2)}</div>
          <p data-testid="product-description" style={descriptionStyle}>
            {selectedProduct.description}
          </p>
          <div style={stockStyle}>
            {isOutOfStock ? (
              <span style={{ color: tokens.colors.error }}>Agotado</span>
            ) : (
              <span>En stock: {selectedProduct.stock} unidades</span>
            )}
          </div>
          <div style={{ marginTop: tokens.spacing.md }}>
            <CTAButton
              variant="primary"
              size="large"
              disabled={isOutOfStock}
              data-testid="add-to-cart-button"
              onClick={() => console.log('Added to cart:', selectedProduct.id)}
            >
              {isOutOfStock ? 'Agotado' : 'Añadir al carrito'}
            </CTAButton>
          </div>
        </div>
      </div>
    </div>
  );
}