import React from 'react';
import { Product } from '../../types';
import { tokens } from '../../styles/tokens';
import { CTAButton } from './CTAButton';

interface CardDeProductoProps {
  product: Product;
  onAddToCart: (productId: number) => void;
}

export function CardDeProducto({ product, onAddToCart }: CardDeProductoProps) {
  const cardStyle: React.CSSProperties = {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.border_radius.large,
    boxShadow: tokens.shadows.card,
    overflow: 'hidden',
    transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
    cursor: 'pointer',
    fontFamily: tokens.typography.font_family,
  };

  const imageContainerStyle: React.CSSProperties = {
    width: '100%',
    height: '152px',
    backgroundColor: '#FAFAFA',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative' as const,
  };

  const productImageStyle: React.CSSProperties = {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain' as const,
  };

  const contentStyle: React.CSSProperties = {
    padding: tokens.spacing.md,
  };

  const categoryStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.small.size,
    color: tokens.colors.text_secondary,
    marginBottom: tokens.spacing.xs,
  };

  const nameStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h4.size,
    fontWeight: tokens.typography.headings.h4.weight,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.sm,
    lineHeight: tokens.typography.headings.h4.line_height,
  };

  const ratingStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.small.size,
    color: tokens.colors.text_secondary,
    marginBottom: tokens.spacing.sm,
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing.xs,
  };

  const priceStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 600,
    color: tokens.colors.primary_dark,
    marginBottom: tokens.spacing.md,
  };

  const isOutOfStock = product.stock === 0;

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = tokens.shadows.dropdown;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = tokens.shadows.card;
      }}
    >
      <div style={imageContainerStyle}>
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            style={productImageStyle}
          />
        ) : (
          <div
            style={{
              width: '104px',
              height: '80px',
              backgroundColor: tokens.colors.primary_light,
              borderRadius: '50%',
            }}
          />
        )}
        {isOutOfStock && (
          <div
            style={{
              position: 'absolute',
              top: tokens.spacing.sm,
              right: tokens.spacing.sm,
              backgroundColor: tokens.colors.error,
              color: tokens.colors.text_on_primary,
              padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
              borderRadius: tokens.border_radius.small,
              fontSize: tokens.typography.body.small.size,
              fontWeight: 600,
            }}
          >
            Agotado
          </div>
        )}
      </div>

      <div style={contentStyle}>
        <div style={categoryStyle}>{product.category}</div>
        <h3 style={nameStyle}>{product.name}</h3>
        <div style={ratingStyle}>
          <span>★</span>
          <span>{product.rating.toFixed(1)}</span>
          <span style={{ marginLeft: tokens.spacing.sm }}>
            En stock: {product.stock}
          </span>
        </div>
        <div style={priceStyle}>${product.price.toFixed(2)}</div>
        <CTAButton
          variant="primary"
          size="medium"
          disabled={isOutOfStock}
          onClick={() => onAddToCart(product.id)}
        >
          Añadir al carrito
        </CTAButton>
      </div>
    </div>
  );
}