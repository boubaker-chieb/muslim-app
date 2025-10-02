export const colors = {
  primary: '#1B5E20',
  primaryLight: '#4CAF50',
  primaryDark: '#0D4016',
  secondary: '#388E3C',
  secondaryLight: '#66BB6A',
  accent: '#FFC107',
  accentLight: '#FFD54F',
  background: '#F1F8E9',
  surface: '#FFFFFF',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',
  success: '#4CAF50',
  text: '#2E7D32',
  textSecondary: '#689F38',
  textLight: '#8BC34A',
  border: '#E8F5E8',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
  gradient: ['#1B5E20', '#388E3C', '#4CAF50'],
};

export const fonts = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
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
  xl: 24,
  round: 50,
};

export const shadows = {
  small: {
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5.46,
    elevation: 9,
  },
  large: {
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10.32,
    elevation: 16,
  },
};