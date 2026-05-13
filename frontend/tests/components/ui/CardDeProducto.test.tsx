import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CardDeProducto } from '../../../src/components/ui/CardDeProducto';
import { Product } from '../../../src/types';

const mockProduct: Product = {
  id: 1,
  name: 'Camiseta',
  description: 'Camiseta de algodón',
  price: 25.5,
  image_url: 'https://example.com/camiseta.png',
  rating: 4.5,
  stock: 10,
  category: 'Ropa',
};

const outOfStockProduct: Product = {
  id: 2,
  name: 'Pantalón',
  description: 'Pantalón de mezclilla',
  price: 40,
  image_url: 'https://example.com/pantalon.png',
  rating: 4,
  stock: 0,
  category: 'Ropa',
};

const noImageProduct: Product = {
  id: 3,
  name: 'Zapatos',
  description: 'Zapatos deportivos',
  price: 60,
  image_url: '',
  rating: 3.5,
  stock: 5,
  category: 'Calzado',
};

describe('CardDeProducto', () => {
  it('renders_product_card_with_all_fields', () => {
    render(<CardDeProducto product={mockProduct} onAddToCart={vi.fn()} />);
    expect(screen.getByRole('img', { name: /camiseta/i })).toBeTruthy();
    expect(screen.getByText('Camiseta')).toBeTruthy();
    expect(screen.getByText('$25.50')).toBeTruthy();
    expect(screen.getByText('4.5')).toBeTruthy();
    expect(screen.getByText(/en stock: 10/i)).toBeTruthy();
  });

  it('shows_out_of_stock_label_when_stock_zero', () => {
    render(<CardDeProducto product={outOfStockProduct} onAddToCart={vi.fn()} />);
    expect(screen.getByText(/agotado/i)).toBeTruthy();
  });

  it('renders_default_image_when_image_url_missing', () => {
    render(<CardDeProducto product={noImageProduct} onAddToCart={vi.fn()} />);
    const img = screen.getByRole('img', { name: /zapatos/i });
    expect(img).toHaveAttribute('src', 'default-product.png');
  });

  it('calls_onAddToCart_when_add_button_clicked', () => {
    const mockFn = vi.fn();
    const product = { ...mockProduct, id: 4, name: 'Gorra' };
    render(<CardDeProducto product={product} onAddToCart={mockFn} />);
    fireEvent.click(screen.getByRole('button', { name: /agregar al carrito/i }));
    expect(mockFn).toHaveBeenCalledWith(4);
  });
});