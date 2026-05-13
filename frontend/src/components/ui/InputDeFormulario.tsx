import React, { useState } from 'react';
import { tokens } from '../../styles/tokens';

interface InputDeFormularioProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
}

export function InputDeFormulario({
  label,
  value,
  onChange,
  type = 'text',
  error,
  disabled = false,
  placeholder,
}: InputDeFormularioProps) {
  const [isFocused, setIsFocused] = useState(false);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.xs,
    fontFamily: tokens.typography.font_family,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.regular.size,
    fontWeight: 500,
    color: error ? tokens.colors.error : tokens.colors.text_primary,
    transition: 'color 0.3s ease-in-out',
  };

  const inputStyle: React.CSSProperties = {
    padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
    fontSize: tokens.typography.body.regular.size,
    borderRadius: tokens.border_radius.medium,
    border: `1px solid ${error ? tokens.colors.error : isFocused ? tokens.colors.primary : tokens.colors.border}`,
    backgroundColor: disabled ? '#F5F5F5' : tokens.colors.surface,
    color: tokens.colors.text_primary,
    outline: 'none',
    transition: 'border-color 0.3s ease-in-out, background-color 0.3s ease-in-out',
    fontFamily: tokens.typography.font_family,
  };

  const errorMessageStyle: React.CSSProperties = {
    fontSize: tokens.typography.body.small.size,
    color: tokens.colors.error,
    marginTop: tokens.spacing.xs,
  };

  return (
    <div style={containerStyle}>
      <label style={labelStyle} htmlFor={label}>
        {label}
      </label>
      <input
        id={label}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        style={inputStyle}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        aria-invalid={!!error}
        aria-describedby={error ? `${label}-error` : undefined}
      />
      {error && (
        <span style={errorMessageStyle} id={`${label}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}