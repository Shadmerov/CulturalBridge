import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 12/13/14 - 390x844)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

// Calculate scale factors
const widthScale = SCREEN_WIDTH / BASE_WIDTH;
const heightScale = SCREEN_HEIGHT / BASE_HEIGHT;

// Normalize function - scales dimensions based on screen width
export const normalize = (size) => {
  const scale = widthScale;
  const newSize = size * scale;
  
  // Round to prevent sub-pixel rendering issues
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Normalize width - scales based on screen width
export const normalizeWidth = (size) => {
  return normalize(size);
};

// Normalize height - scales based on screen height (use sparingly)
export const normalizeHeight = (size) => {
  const scale = heightScale;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Normalize font - scales fonts appropriately
export const normalizeFont = (size) => {
  const scale = widthScale;
  const newSize = size * scale;
  
  // Cap font scaling to prevent text from being too large on tablets
  const maxScale = Platform.OS === 'ios' ? 1.2 : 1.15;
  const minScale = 0.85;
  const adjustedScale = Math.min(Math.max(scale, minScale), maxScale);
  
  return Math.round(PixelRatio.roundToNearestPixel(size * adjustedScale));
};

// Get responsive dimension based on screen width categories
export const getResponsiveValue = (small, medium, large) => {
  if (SCREEN_WIDTH < 375) {
    // Small phones (iPhone SE, etc.)
    return small;
  } else if (SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414) {
    // Medium phones (iPhone 12/13/14, etc.)
    return medium;
  } else {
    // Large phones and tablets
    return large;
  }
};

// Check if device is small
export const isSmallDevice = SCREEN_WIDTH < 375;

// Check if device is tablet or large phone
export const isTablet = SCREEN_WIDTH >= 768 || (SCREEN_WIDTH >= 414 && SCREEN_HEIGHT >= 896);

// Screen dimensions
export const screenData = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  scale: widthScale,
  fontScale: PixelRatio.getFontScale(),
};

// Responsive spacing - maintains consistent spacing across devices
export const spacing = {
  xs: normalize(4),
  sm: normalize(8),
  md: normalize(16),
  lg: normalize(24),
  xl: normalize(32),
  '2xl': normalize(48),
  '3xl': normalize(64),
};

// Responsive font sizes
export const fontSize = {
  xs: normalizeFont(12),
  sm: normalizeFont(14),
  base: normalizeFont(16),
  lg: normalizeFont(18),
  xl: normalizeFont(20),
  '2xl': normalizeFont(24),
  '3xl': normalizeFont(30),
  '4xl': normalizeFont(36),
};

export default {
  normalize,
  normalizeWidth,
  normalizeHeight,
  normalizeFont,
  getResponsiveValue,
  isSmallDevice,
  isTablet,
  screenData,
  spacing,
  fontSize,
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
};

