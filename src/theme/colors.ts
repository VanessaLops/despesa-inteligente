
export const COLORS = {
  primary: '#2ECC71',
  primaryDark: '#27AE60',
  primaryLight: '#52BE80',

  alert: '#E74C3C',
  danger: '#C0392B',
  warning: '#F39C12',

  secondary: '#3498DB',
  secondaryDark: '#2980B9',
  secondaryLight: '#5DADE2',

  white: '#FFFFFF',
  black: '#1A1A1A',
  gray100: '#F8F9FA',
  gray200: '#E9ECEF',
  gray300: '#DEE2E6',
  gray400: '#CED4DA',
  gray500: '#ADB5BD',
  gray600: '#6C757D',
  gray700: '#495057',
  gray800: '#343A40',

  transparent: 'rgba(0, 0, 0, 0)',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const STATUS_COLORS = {
  valido: COLORS.primary,
  proximoVencimento: COLORS.warning,
  vencido: COLORS.danger,
  acabou: COLORS.alert,
};
