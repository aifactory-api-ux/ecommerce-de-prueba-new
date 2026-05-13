import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../../../src/App';
import { BrowserRouter } from 'react-router-dom';

describe('App', () => {
  it('renders_navigation_and_routes_to_inicio_by_default', () => {
    render(<BrowserRouter><App /></BrowserRouter>);
    expect(screen.getByTestId('navbar')).toBeTruthy();
    expect(screen.getByTestId('inicio-page')).toBeTruthy();
  });

  it('navigates_to_catalogo_page_on_catalogo_link_click', () => {
    render(<BrowserRouter><App /></BrowserRouter>);
    fireEvent.click(screen.getByRole('link', { name: /catálogo/i }));
    expect(screen.getByTestId('catalogo-page')).toBeTruthy();
  });

  it('shows_404_page_for_unknown_route', () => {
    render(<BrowserRouter><App /></BrowserRouter>);
    fireEvent.click(screen.getByRole('link', { name: /unknown/i }));
    expect(screen.getByTestId('not-found-page')).toBeTruthy();
  });
});