// src/theme/colors.js
import { Platform } from 'react-native';

export const colors = {
  // Dark theme
  background: '#0A0A0A',
  surface: '#1A1A1A',
  surfaceLight: '#252525',
  primary: '#6C63FF',
  primaryDark: '#5548E8',
  accent: '#FF6584',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textTertiary: '#707070',
  border: '#2A2A2A',
  error: '#FF5252',
  success: '#4CAF50',
  gradient1: '#6C63FF',
  gradient2: '#A855F7',
  whatsapp: '#25D366',
  sms: '#4A90E2',
};

export const fonts = {
  regular: Platform.select({
    ios: 'Satoshi-Regular',
    android: 'Satoshi-Regular',
    default: 'System',
  }),
  medium: Platform.select({
    ios: 'Satoshi-Medium',
    android: 'Satoshi-Medium',
    default: 'System',
  }),
  bold: Platform.select({
    ios: 'Satoshi-Bold',
    android: 'Satoshi-Bold',
    default: 'System',
  }),
  black: Platform.select({
    ios: 'Satoshi-Black',
    android: 'Satoshi-Black',
    default: 'System',
  }),
};

// Debug function
export const logFontStatus = () => {
  console.log('🔤 Font Configuration:', fonts);
  console.log('📱 Platform:', Platform.OS);
};