import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Footer } from '../../../src/components/ui/Footer';

describe('Footer', () => {
  it('renders_footer_with_copyright_and_links', () => {
    render(<Footer />);
    expect(screen.getByText('©')).toBeTruthy();
    expect(screen.getByRole('link', { name: /política de privacidad/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /términos de servicio/i })).toBeTruthy();
  });

  it('renders_social_media_icons_when_provided', () => {
    const socialLinks = [
      { platform: 'twitter', url: 'https://twitter.com/test' },
      { platform: 'facebook', url: 'https://facebook.com/test' },
    ];
    render(<Footer socialLinks={socialLinks} />);
    expect(screen.getByRole('link', { name: /twitter/i })).toHaveAttribute('href', 'https://twitter.com/test');
    expect(screen.getByRole('link', { name: /facebook/i })).toHaveAttribute('href', 'https://facebook.com/test');
  });

  it('renders_default_links_when_no_props', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: /política de privacidad/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /términos de servicio/i })).toBeTruthy();
  });

  it('renders_accessibility_attributes', () => {
    render(<Footer />);
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveAttribute('aria-label', 'Pie de página');
  });
});