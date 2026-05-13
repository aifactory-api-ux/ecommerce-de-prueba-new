import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import main from '../../../src/main';
import App from '../../../src/App';

describe('main', () => {
  it('mounts_app_component_to_dom', () => {
    const root = document.createElement('div');
    root.id = 'root';
    document.body.appendChild(root);
    render(<App />);
    expect(document.getElementById('root')?.children.length).toBeGreaterThan(0);
  });

  it('renders_app_without_crashing', () => {
    expect(() => render(<App />)).not.toThrow();
  });

  it('shows_error_boundary_on_render_error', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const ErrorBoundary = class extends React.Component {
      componentDidCatch() {
        return <div data-testid="error-boundary">Error Boundary</div>;
      }
      render() {
        return this.props.children;
      }
    };
    render(<ErrorBoundary><App /></ErrorBoundary>);
    expect(screen.getByTestId('error-boundary')).toBeTruthy();
  });
});