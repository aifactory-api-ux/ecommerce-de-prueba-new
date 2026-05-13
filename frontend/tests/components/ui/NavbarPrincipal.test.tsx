import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { NavbarPrincipal } from '../../../src/components/ui/NavbarPrincipal';
import { User } from '../../../src/types';

const mockUser: User = {
  id: 1,
  email: 'user@test.com',
  name: 'Test User',
  avatar_url: 'https://example.com/avatar.png',
};

describe('NavbarPrincipal', () => {
  it('renders_navbar_with_logo_and_links', () => {
    render(<NavbarPrincipal user={null} onLogout={vi.fn()} />);
    expect(screen.getByRole('img', { name: /logo/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /inicio/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /productos/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /carrito/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /mi cuenta/i })).toBeTruthy();
  });

  it('shows_user_avatar_when_logged_in', () => {
    render(<NavbarPrincipal user={mockUser} onLogout={vi.fn()} />);
    expect(screen.getByRole('img', { name: /test user/i })).toBeTruthy();
  });

  it('shows_login_button_when_no_user', () => {
    render(<NavbarPrincipal user={null} onLogout={vi.fn()} />);
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeTruthy();
  });

  it('highlights_active_link_based_on_route', () => {
    render(<NavbarPrincipal user={null} onLogout={vi.fn()} />);
    const productosLink = screen.getByRole('link', { name: /productos/i });
    expect(productosLink).toHaveAttribute('aria-current', 'page');
  });
});