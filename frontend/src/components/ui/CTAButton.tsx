import React from 'react';
import { tokens } from '../../styles/tokens';

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export function CTAButton({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  onClick,
}: CTAButtonProps) {
  const baseStyle: React.CSSProperties = {
    fontFamily: tokens.typography.font_family,
    fontSize: tokens.typography.button.size,
    fontWeight: tokens.typography.button.weight,
    borderRadius: tokens.border_radius.medium,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease-in-out',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacing.sm,
    border: 'none',
    outline: 'none',
    opacity: disabled ? 0.6 : 1,
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    small: { padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`, fontSize: '14px' },
    medium: { padding: `${tokens.spacing.sm} ${tokens.spacing.md}`, fontSize: '16px' },
    large: { padding: `${tokens.spacing.md} ${tokens.spacing.lg}`, fontSize: '18px' },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.text_on_primary,
      boxShadow: tokens.shadows.button,
    },
    secondary: {
      backgroundColor: tokens.colors.secondary,
      color: tokens.colors.text_on_primary,
      boxShadow: tokens.shadows.button,
    },
    outline: {
      backgroundColor: 'transparent',
      color: tokens.colors.primary_dark,
      border: `2px solid ${tokens.colors.primary}`,
    },
  };

  const spinnerStyle: React.CSSProperties = {
    width: '16px',
    height: '16px',
    border: '2px solid transparent',
    borderTopColor: 'currentColor',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  };

  const style: React.CSSProperties = {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <button
      style={style}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {loading && <div style={spinnerStyle} role="progressbar" />}
      {children}
    </button>
  );
}