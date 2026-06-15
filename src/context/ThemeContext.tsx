import React, { createContext, useState, useContext } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export type Theme = 'dark' | 'light';

// Full color palette — mirrors the shape of COLORS in constants/colors.ts
export interface ThemeColors {
  background: string;
  surface: string;
  card: string;
  primary: string;
  primaryDark: string;
  textWhite: string;
  textPrimary: string;
  textSecondary: string;
  favorite: string;
  badge: string;
  border: string;
  inputBackground: string;
  overlay: string;
}

// ─── Palettes ─────────────────────────────────────────────────────────────────

const DARK: ThemeColors = {
  background:     '#1C1C1E',
  surface:        '#2C2C2E',
  card:           '#EDEDED',
  primary:        '#C67C4E',
  primaryDark:    '#A0522D',
  textWhite:      '#FFFFFF',
  textPrimary:    '#2F2D2C',
  textSecondary:  '#9B9B9B',
  favorite:       '#ED5151',
  badge:          '#F53D3D',
  border:         '#3A3A3C',
  inputBackground:'#2C2C2E',
  overlay:        'rgba(0,0,0,0.4)',
};

const LIGHT: ThemeColors = {
  background:     '#F2EDE8',
  surface:        '#FFFFFF',
  card:           '#EDEDED',
  primary:        '#C67C4E',
  primaryDark:    '#A0522D',
  // On a light background "white" text must become dark
  textWhite:      '#1C1C1E',
  textPrimary:    '#2F2D2C',
  textSecondary:  '#7A7A7A',
  favorite:       '#ED5151',
  badge:          '#F53D3D',
  border:         '#D8CFC8',
  inputBackground:'#EEE9E4',
  overlay:        'rgba(0,0,0,0.4)',
};

// ─── Context ──────────────────────────────────────────────────────────────────

interface ThemeContextValue {
  theme: Theme;
  colors: ThemeColors;
  toggleTheme: () => void;
}

// Default value used only if a component is rendered outside the provider
export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  colors: DARK,
  toggleTheme: () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  const colors = theme === 'dark' ? DARK : LIGHT;

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

// Convenience hook — avoids importing both useContext and ThemeContext everywhere
export const useTheme = () => useContext(ThemeContext);
