import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { InputDeFormulario } from '../../../src/components/ui/InputDeFormulario';

describe('InputDeFormulario', () => {
  it('renders_input_with_label_and_placeholder', () => {
    render(
      <InputDeFormulario
        label="Correo electrónico"
        value=""
        onChange={vi.fn()}
        placeholder="Ingresa tu correo"
      />
    );
    expect(screen.getByRole('textbox', { name: /correo electrónico/i })).toBeTruthy();
    expect(screen.getByText('Correo electrónico')).toBeTruthy();
  });

  it('calls_onChange_with_new_value', () => {
    const mockFn = vi.fn();
    render(<InputDeFormulario label="Nombre" value="" onChange={mockFn} />);
    const input = screen.getByRole('textbox', { name: /nombre/i });
    fireEvent.change(input, { target: { value: 'Nuevo valor' } });
    expect(mockFn).toHaveBeenCalled();
  });

  it('shows_error_message_when_error_prop_provided', () => {
    render(<InputDeFormulario label="Contraseña" value="" onChange={vi.fn()} error="Campo requerido" />);
    expect(screen.getByText('Campo requerido')).toBeTruthy();
  });

  it('renders_as_password_input_when_type_password', () => {
    render(<InputDeFormulario label="Contraseña" type="password" value="" onChange={vi.fn()} />);
    expect(screen.getByRole('textbox', { name: /contraseña/i })).toHaveAttribute('type', 'password');
  });
});