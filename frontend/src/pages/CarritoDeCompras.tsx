import React, { useEffect } from 'react';
import { tokens } from '../styles/tokens';
import { useCart } from '../hooks/useCart';
import { CTAButton } from '../components/ui/CTAButton';

export function CarritoDeCompras() {
  const { cart, loading, error, fetchCart } = useCart();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: tokens.colors.background,
    fontFamily: tokens.typography.font_family,
    padding: `${tokens.spacing.xl} ${tokens.spacing.lg}`,
  };

  const contentStyle: React.CSSProperties = {
    maxWidth: '1280px',
    margin: '0 auto',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h1.size,
    fontWeight: tokens.typography.headings.h1.weight,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.xl,
  };

  const cartContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: tokens.spacing.xl,
    flexWrap: 'wrap',
  };

  const itemsSectionStyle: React.CSSProperties = {
    flex: '2 1 600px',
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.md,
  };

  const summarySectionStyle: React.CSSProperties = {
    flex: '1 1 300px',
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.border_radius.large,
    padding: tokens.spacing.lg,
    boxShadow: tokens.shadows.card,
    height: 'fit-content',
  };

  const itemCardStyle: React.CSSProperties = {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.border_radius.medium,
    padding: tokens.spacing.md,
    display: 'flex',
    gap: tokens.spacing.md,
    alignItems: 'center',
    boxShadow: tokens.shadows.card,
  };

  const itemImageStyle: React.CSSProperties = {
    width: '80px',
    height: '80px',
    backgroundColor: tokens.colors.primary_light,
    borderRadius: tokens.border_radius.small,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
  };

  const itemDetailsStyle: React.CSSProperties = {
    flex: 1,
  };

  const itemNameStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h4.size,
    fontWeight: tokens.typography.headings.h4.weight,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.xs,
  };

  const itemPriceStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    color: tokens.colors.text_secondary,
  };

  const quantityControlsStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing.sm,
  };

  const quantityButtonStyle: React.CSSProperties = {
    width: '32px',
    height: '32px',
    borderRadius: tokens.border_radius.small,
    border: `1px solid ${tokens.colors.border}`,
    backgroundColor: tokens.colors.surface,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const quantityStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    fontWeight: 600,
    minWidth: '24px',
    textAlign: 'center',
  };

  const removeButtonStyle: React.CSSProperties = {
    color: tokens.colors.error,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: tokens.typography.body.regular.size,
    textDecoration: 'underline',
  };

  const summaryTitleStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h3.size,
    fontWeight: tokens.typography.headings.h3.weight,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.md,
    paddingBottom: tokens.spacing.md,
    borderBottom: `1px solid ${tokens.colors.border}`,
  };

  const summaryRowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: tokens.spacing.sm,
    fontSize: tokens.typography.body.regular.size,
    color: tokens.colors.text_secondary,
  };

  const totalRowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: tokens.spacing.md,
    paddingTop: tokens.spacing.md,
    borderTop: `1px solid ${tokens.colors.border}`,
    fontSize: tokens.typography.headings.h3.size,
    fontWeight: tokens.typography.headings.h3.weight,
    color: tokens.colors.text_primary,
  };

  const emptyCartStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: tokens.spacing.xxl,
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.border_radius.large,
  };

  const emptyIconStyle: React.CSSProperties = {
    fontSize: '64px',
    marginBottom: tokens.spacing.md,
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ textAlign: 'center', padding: tokens.spacing.xxl }}>
          Cargando carrito...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={containerStyle}>
        <div data-testid="error-message" style={{ textAlign: 'center', padding: tokens.spacing.xxl, color: tokens.colors.error }}>
          Error al cargar el carrito: {error}
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div style={containerStyle}>
        <div style={contentStyle}>
          <h1 style={titleStyle}>Carrito de Compras</h1>
          <div data-testid="empty-cart-message" style={emptyCartStyle}>
            <div style={emptyIconStyle}>🛒</div>
            <h2 style={{ fontSize: tokens.typography.headings.h2.size, marginBottom: tokens.spacing.md }}>
              Tu carrito está vacío
            </h2>
            <p style={{ color: tokens.colors.text_secondary, marginBottom: tokens.spacing.lg }}>
              Agrega productos a tu carrito para continuar con la compra.
            </p>
            <CTAButton variant="primary" size="large">
              Ver productos
            </CTAButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h1 style={titleStyle}>Carrito de Compras</h1>

        <div style={cartContainerStyle}>
          <div style={itemsSectionStyle}>
            {cart.items.map((item) => (
              <div key={item.product_id} data-testid="cart-item" style={itemCardStyle}>
                <div style={itemImageStyle}>
                  {item.product.image_url ? (
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: tokens.border_radius.small }}
                    />
                  ) : (
                    '🐱'
                  )}
                </div>

                <div style={itemDetailsStyle}>
                  <div style={itemNameStyle}>{item.product.name}</div>
                  <div style={itemPriceStyle}>${item.product.price.toFixed(2)}</div>
                </div>

                <div style={quantityControlsStyle}>
                  <button style={quantityButtonStyle}>-</button>
                  <span style={quantityStyle}>{item.quantity}</span>
                  <button style={quantityButtonStyle}>+</button>
                </div>

                <div style={{ fontWeight: 600, minWidth: '80px', textAlign: 'right' }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>

                <button style={removeButtonStyle}>Eliminar</button>
              </div>
            ))}
          </div>

          <div style={summarySectionStyle}>
            <h3 style={summaryTitleStyle}>Resumen del pedido</h3>
            <div style={summaryRowStyle}>
              <span>Subtotal</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>
            <div style={summaryRowStyle}>
              <span>Envío</span>
              <span>Gratis</span>
            </div>
            <div data-testid="cart-total" style={totalRowStyle}>
              <span>Total</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>
            <div style={{ marginTop: tokens.spacing.lg }}>
              <CTAButton variant="primary" size="large" style={{ width: '100%' }}>
                Proceder al checkout
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}