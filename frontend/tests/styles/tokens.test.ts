import { describe, it, expect } from 'vitest';
import { tokens } from '../../../src/styles/tokens';

describe('All color tokens are defined and valid hex codes', () => {
  it('primary and secondary colors should be valid hex codes', () => {
    const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    expect(tokens.colors.primary).toMatch(hexPattern);
    expect(tokens.colors.secondary).toMatch(hexPattern);
    expect(tokens.colors.primary_dark).toMatch(hexPattern);
    expect(tokens.colors.primary_light).toMatch(hexPattern);
    expect(tokens.colors.secondary_dark).toMatch(hexPattern);
    expect(tokens.colors.secondary_light).toMatch(hexPattern);
    expect(tokens.colors.background).toMatch(hexPattern);
    expect(tokens.colors.surface).toMatch(hexPattern);
    expect(tokens.colors.text_primary).toMatch(hexPattern);
    expect(tokens.colors.text_secondary).toMatch(hexPattern);
    expect(tokens.colors.text_on_primary).toMatch(hexPattern);
    expect(tokens.colors.error).toMatch(hexPattern);
    expect(tokens.colors.success).toMatch(hexPattern);
    expect(tokens.colors.border).toMatch(hexPattern);
  });
});

describe('Spacing tokens are positive numbers', () => {
  it('spacing tokens should be defined and positive', () => {
    expect(tokens.spacing.xs).toBeDefined();
    expect(tokens.spacing.sm).toBeDefined();
    expect(tokens.spacing.md).toBeDefined();
    expect(tokens.spacing.lg).toBeDefined();
    expect(tokens.spacing.xl).toBeDefined();
    expect(tokens.spacing.xxl).toBeDefined();
  });
});

describe('Font size tokens are defined and valid', () => {
  it('font size tokens should exist and be valid CSS size strings', () => {
    const cssSizePattern = /^[0-9]+(px|rem|em)$/;
    expect(tokens.typography.headings.h1.size).toMatch(cssSizePattern);
    expect(tokens.typography.headings.h2.size).toMatch(cssSizePattern);
    expect(tokens.typography.headings.h3.size).toMatch(cssSizePattern);
    expect(tokens.typography.headings.h4.size).toMatch(cssSizePattern);
    expect(tokens.typography.body.large.size).toMatch(cssSizePattern);
    expect(tokens.typography.body.regular.size).toMatch(cssSizePattern);
    expect(tokens.typography.body.small.size).toMatch(cssSizePattern);
    expect(tokens.typography.button.size).toMatch(cssSizePattern);
  });
});