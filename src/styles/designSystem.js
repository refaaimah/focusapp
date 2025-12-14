import { Platform } from 'react-native';
import { colors } from './colors';

// Consistent Spacing Scale (8px base unit)
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

// Typography System
export const typography = {
  h1: { fontSize: 32, fontWeight: '900', lineHeight: 38 },
  h2: { fontSize: 26, fontWeight: '900', lineHeight: 32 },
  h3: { fontSize: 20, fontWeight: '800', lineHeight: 26 },
  h4: { fontSize: 18, fontWeight: '800', lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '500', lineHeight: 22 },
  bodyBold: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  caption: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  captionSmall: { fontSize: 12, fontWeight: '600', lineHeight: 16 },
  label: { fontSize: 13, fontWeight: '700', lineHeight: 18, textTransform: 'uppercase', letterSpacing: 0.5 },
};

// Shadow System
export const shadows = {
  sm: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4 },
    android: { elevation: 2 },
  }),
  md: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
    android: { elevation: 4 },
  }),
  lg: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 16 },
    android: { elevation: 8 },
  }),
};

// Border Radius
export const borderRadius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 9999,
};

// Shared Component Styles
export const componentStyles = {
  // Card
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  
  // Grid Item
  gridItem: {
    minWidth: '45%',
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  
  gridItemActive: {
    borderColor: colors.primary,
    borderWidth: 2,
    backgroundColor: colors.primary,
  },
  
  // Button
  buttonBase: {
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    ...shadows.sm,
  },
  
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  
  buttonSecondary: {
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  
  buttonDanger: {
    backgroundColor: colors.danger,
  },
  
  buttonText: {
    ...typography.captionSmall,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  
  // Input
  input: {
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: 0,
    fontSize: 16,
    color: colors.text,
  },
};

export const layout = {
  screenPaddingH: spacing.lg,
  screenPaddingV: spacing.md,
  screenPaddingBottom: 80,
  gap: spacing.md,
  gap_lg: spacing.lg,
};
