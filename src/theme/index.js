import { Platform } from 'react-native';

// ============================================
// 1. COLORS (나중에 채우기)
// ============================================
const palette = {
  // TODO: 브랜드 색상 정하면 채우기
  primary: '#000000',
  secondary: '#000000',

  // Semantic (공통)
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',

  white: '#ffffff',
  black: '#000000',
};

export const lightColors = {
  ...palette,
  background: '#ffffff',
  surface: '#f5f5f5',
  textPrimary: '#111111',
  textSecondary: '#666666',
  border: '#e0e0e0',
};

export const darkColors = {
  ...palette,
  background: '#111111',
  surface: '#1e1e1e',
  textPrimary: '#ffffff',
  textSecondary: '#999999',
  border: '#333333',
};

// ============================================
// 2. TYPOGRAPHY
// ============================================
export const typography = {
  fontFamily: {
    regular: 'System',  // TODO: 커스텀 폰트 적용시 변경
    medium: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
  },
};

// ============================================
// 3. SPACING (4px 기반)
// ============================================
export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
};

// ============================================
// 4. RADIUS
// ============================================
export const radius = {
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  full: 9999,
};

// ============================================
// 5. SHADOWS
// ============================================
export const shadows = {
  sm: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 },
    android: { elevation: 2 },
  }),
  md: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6 },
    android: { elevation: 4 },
  }),
  lg: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 15 },
    android: { elevation: 8 },
  }),
};

// ============================================
// 6. Z-INDEX
// ============================================
export const zIndex = {
  dropdown: 40,
  modal: 50,
  toast: 60,
};

// ============================================
// THEME 통합
// ============================================
export const theme = {
  colors: lightColors,
  typography,
  spacing,
  radius,
  shadows,
  zIndex,
};
