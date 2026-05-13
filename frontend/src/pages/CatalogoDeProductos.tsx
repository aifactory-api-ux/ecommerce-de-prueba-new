import React, { useEffect, useState } from 'react';
import { tokens } from '../styles/tokens';
import { useProducts } from '../hooks/useProducts';
import { CardDeProducto } from '../components/ui/CardDeProducto';

export function CatalogoDeProductos() {
  const { products, loading, error, fetchProducts } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category) {
      fetchProducts({ category });
    } else {
      fetchProducts();
    }
  };

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: tokens.colors.background,
    fontFamily: tokens.typography.font_family,
    padding: `${tokens.spacing.xl} ${tokens.spacing.lg}`,
  };

  const headerStyle: React.CSSProperties = {
    maxWidth: '1280px',
    margin: '0 auto',
    marginBottom: tokens.spacing.xl,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: tokens.typography.headings.h1.size,
    fontWeight: tokens.typography.headings.h1.weight,
    color: tokens.colors.text_primary,
    marginBottom: tokens.spacing.md,
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.large.size,
    color: tokens.colors.text_secondary,
    marginBottom: tokens.spacing.lg,
  };

  const filtersStyle: React.CSSProperties = {
    display: 'flex',
    gap: tokens.spacing.md,
    flexWrap: 'wrap',
    marginBottom: tokens.spacing.lg,
  };

  const selectStyle: React.CSSProperties = {
    padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
    fontSize: tokens.typography.body.regular.size,
    borderRadius: tokens.border_radius.medium,
    border: `1px solid ${tokens.colors.border}`,
    backgroundColor: tokens.colors.surface,
    color: tokens.colors.text_primary,
    fontFamily: tokens.typography.font_family,
    cursor: 'pointer',
    minWidth: '200px',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: tokens.spacing.lg,
    maxWidth: '1280px',
    margin: '0 auto',
  };

  const noProductsStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: tokens.spacing.xxl,
    color: tokens.colors.text_secondary,
    fontSize: tokens.typography.body.large.size,
  };

  const handleAddToCart = (productId: number) => {
    console.log('Added to cart:', productId);
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Catálogo de Productos</h1>
        <p style={subtitleStyle}>
          Explora nuestra selección de productos para el cuidado y bienestar de tu gato.
        </p>

        <div style={filtersStyle}>
          <select
            style={selectStyle}
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            aria-label="Filtrar por categoría"
          >
            <option value="">Todas las categorías</option>
            <option value="Alimento">Alimento</option>
            <option value="Juguetes">Juguetes</option>
            <option value="Higiene">Higiene</option>
            <option value="Descanso">Descanso</option>
          </select>
        </div>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: tokens.spacing.xl }}>
          Cargando productos...
        </div>
      )}

      {error && (
        <div style={{ textAlign: 'center', padding: tokens.spacing.xl, color: tokens.colors.error }}>
          Error al cargar productos: {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div data-testid="no-products-message" style={noProductsStyle}>
          No se encontraron productos
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div data-testid="catalog-list" style={gridStyle}>
          {products.map((product) => (
            <CardDeProducto
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}