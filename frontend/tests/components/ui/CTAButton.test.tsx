import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CTAButton } from '../../../src/components/ui/CTAButton';

describe('CTAButton', () => {
  it('renders_button_with_text_and_click_handler', () => {
    const mockFn = vi.fn();
    render(<CTAButton onClick={mockFn}>Comprar ahora</CTAButton>);
    const button = screen.getByRole('button', { name: /comprar ahora/i });
    expect(button).toBeTruthy();
    fireEvent.click(button);
    expect(mockFn).toHaveBeenCalled();
  });

  it('renders_disabled_button_when_disabled_prop_true', () => {
    render(<CTAButton disabled>Añadir al carrito</CTAButton>);
    const button = screen.getByRole('button', { name: /añadir al carrito/i });
    expect(button).toBeDisabled();
  });

  it('does_not_call_onClick_when_disabled', () => {
    const mockFn = vi.fn();
    render(<CTAButton disabled onClick={mockFn}>Comprar ahora</CTAButton>);
    const button = screen.getByRole('button', { name: /comprar ahora/i });
    fireEvent.click(button);
    expect(mockFn).not.toHaveBeenCalled();
  });

  it('renders_loading_spinner_when_loading_prop_true', () => {
    render(<CTAButton loading>Cargando...</CTAButton>);
    expect(screen.getByRole('progressbar')).toBeTruthy();
  });
});