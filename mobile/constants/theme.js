/**
 * Global Theme Configuration
 * Addresses P1-2: Font scale and standard button heights (min 48dp)
 * 
 * Following roadmap: Theme Provider with color palette, font scale, and standard button heights
 */

import { normalize, normalizeFont, normalizeWidth, normalizeHeight, spacing as responsiveSpacing, fontSize as responsiveFontSize } from '../utils/responsive';

// Base theme structure (shared between light and dark)
const createBaseTheme = () => ({
  // Typography Scale (fixing P1-2)
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      semibold: 'System',
      bold: 'System',
    },
    
    // Font sizes (responsive - scaled appropriately for mobile)
    fontSize: {
      xs: responsiveFontSize.xs,
      sm: responsiveFontSize.sm,
      base: responsiveFontSize.base,
      lg: responsiveFontSize.lg,
      xl: responsiveFontSize.xl,
      '2xl': responsiveFontSize['2xl'],
      '3xl': responsiveFontSize['3xl'],
    },

    // Font weights
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },

    // Line heights
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  // Spacing Scale (responsive - scaled appropriately for mobile)
  spacing: {
    xs: responsiveSpacing.xs,
    sm: responsiveSpacing.sm,
    md: responsiveSpacing.md,
    lg: responsiveSpacing.lg,
    xl: responsiveSpacing.xl,
    '2xl': responsiveSpacing['2xl'],
    '3xl': responsiveSpacing['3xl'],
  },

  // Button Heights (responsive - fixing P1-2 - min 48dp)
  button: {
    minHeight: normalize(48),
    padding: {
      horizontal: normalize(16),
      vertical: normalize(12),
    },
    borderRadius: normalize(8),
  },

  // Navigation (responsive)
  navigation: {
    height: normalize(58),
    iconSize: normalize(20),
    fontSize: normalizeFont(12),
  },

  // Border Radius (responsive - in dp)
  borderRadius: {
    sm: normalize(4),
    md: normalize(8),
    lg: normalize(12),
    xl: normalize(16),
    '2xl': normalize(20),
    full: 9999,
  },

  // Responsive helpers (for use in StyleSheets)
  responsive: {
    normalize,
    normalizeFont,
    normalizeWidth,
    normalizeHeight,
  },

  // Shadows (iOS and Android)
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1, // Android
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  },
});

// Light theme colors
export const lightColors = {
  primary: '#2563EB', // Primary Blue - Main brand color
  deepForest: '#1E40AF', // Darker blue - Top navigation bars and Headers
  softMint: '#DBEAFE', // Light blue - Background for chat bubbles and card surfaces
  charcoal: '#1E293B', // Slate - Main body text to maintain high contrast
  safetyRed: '#DC2626', // Safety Red - "Leave Community" and "Cancel" buttons
  background: '#F8FAFC', // Cool off-white for screen backgrounds
  backgroundSecondary: '#F1F5F9',
  surface: '#FFFFFF', // White for card surfaces
  surfaceSecondary: '#DBEAFE', // Light blue for secondary card surfaces
  text: '#1E293B', // Slate for main text
  textSecondary: '#64748B',
  textTertiary: '#94A3B8',
  border: '#CBD5E1',
  borderDark: '#1E293B',
  success: '#10B981', // Emerald green for success
  error: '#DC2626', // Red for error/leave actions
  warning: '#F59E0B',
  info: '#2563EB', // Primary blue for info (consistent palette)
  // Gradient colors - all based on primary blue
  gradientLight: '#3B82F6', // Medium blue for gradients
  gradientSecondary: '#60A5FA', // Light blue for gradients
  // Tint colors for backgrounds - all blue variations
  tintBlue: '#DBEAFE', // Light blue tint
  tintPink: '#FEE2E2', // Light pink/red tint
  tintYellow: '#FEF3C7', // Light yellow tint (for location icons)
  tintSky: '#EFF6FF', // Very light blue tint
  tintSlate: '#F8FAFC', // Light slate tint
  tintIndigo: '#EFF6FF', // Very light blue tint (same as tintSky)
  tintGreen: '#DCFCE7', // Light green tint (for clock icons)
  // Legacy support - using primary blue variations
  secondary: '#3B82F6', // Medium blue
  accent: '#2563EB', // Primary blue
};

// Dark theme colors
export const darkColors = {
  primary: '#3B82F6', // Lighter blue for dark mode
  deepForest: '#1E40AF', // Darker blue - Top navigation bars and Headers
  softMint: '#1E3A8A', // Dark blue - Background for chat bubbles and card surfaces
  charcoal: '#E2E8F0', // Light text for dark backgrounds
  safetyRed: '#EF4444', // Slightly lighter red
  background: '#0F172A', // Very dark blue-gray
  backgroundSecondary: '#1E293B', // Dark slate
  surface: '#1E293B', // Dark surface for cards
  surfaceSecondary: '#1E3A8A', // Dark blue for secondary card surfaces
  text: '#F1F5F9', // Light text
  textSecondary: '#CBD5E1', // Medium light text
  textTertiary: '#94A3B8', // Muted text
  border: '#334155', // Dark border
  borderDark: '#475569',
  success: '#10B981', // Same green (works in dark mode)
  error: '#EF4444', // Slightly lighter red
  warning: '#F59E0B', // Same orange
  info: '#3B82F6', // Primary blue for info (consistent palette)
  // Gradient colors (dark mode variants) - all based on primary blue
  gradientLight: '#2563EB', // Medium blue for gradients
  gradientSecondary: '#1E40AF', // Darker blue for gradients
  // Tint colors for backgrounds (dark mode variants) - all blue variations
  tintBlue: '#1E3A8A', // Dark blue tint
  tintPink: '#7F1D1D', // Dark red tint
  tintYellow: '#78350F', // Dark yellow tint (for location icons)
  tintSky: '#1E3A8A', // Dark blue tint
  tintSlate: '#1E293B', // Dark slate tint
  tintIndigo: '#1E3A8A', // Dark blue tint (same as tintSky)
  tintGreen: '#064E3B', // Dark green tint (for clock icons)
  // Legacy support - using primary blue variations
  secondary: '#60A5FA', // Medium blue
  accent: '#3B82F6', // Primary blue
};

// Light theme
export const lightTheme = {
  ...createBaseTheme(),
  colors: lightColors,
  isDark: false,
};

// Dark theme
export const darkTheme = {
  ...createBaseTheme(),
  colors: darkColors,
  isDark: true,
};

// Default export (light theme for backward compatibility)
export const theme = lightTheme;

export default theme;
