export const colors = {
  // Primary colors
  primary: '#6366F1', // Indigo
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',
  
  // Secondary colors
  secondary: '#8B5CF6', // Purple
  secondaryLight: '#A78BFA',
  secondaryDark: '#7C3AED',
  
  // Background colors
  background: '#0F0F23', // Very dark blue
  backgroundSecondary: '#1A1A2E',
  backgroundTertiary: '#16213E',
  
  // Surface colors
  surface: '#1E1E2E',
  surfaceSecondary: '#2A2A3E',
  surfaceTertiary: '#3A3A4E',
  
  // Text colors
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B8',
  textTertiary: '#6B7280',
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Gradients
  gradientPrimary: ['#6366F1', '#8B5CF6'],
  gradientSecondary: ['#8B5CF6', '#EC4899'],
  gradientBackground: ['#0F0F23', '#1A1A2E'],
  gradientDisabled: ['#4B5563', '#6B7280'],
  
  // Borders and dividers
  border: '#2A2A3E',
  borderLight: '#3A3A4E',
  divider: '#1A1A2E',
};

export const gradients = {
  primary: {
    colors: colors.gradientPrimary,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  secondary: {
    colors: colors.gradientSecondary,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  background: {
    colors: colors.gradientBackground,
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: 'normal',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: 16,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
}; 