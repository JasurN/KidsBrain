// KidsBrain App - Font System
// TZ asosida fontlar

export const Fonts = {
  // Font Families
  families: {
    header: 'Baloo2-Bold',
    body: 'Nunito-Medium',
    button: 'Nunito-Bold',
  },

  // Font Sizes
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    title: 28,
    header: 24,
  },

  // Font Weights
  weights: {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },

  // Line Heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
};

// Typography presets
export const Typography = {
  header: {
    fontFamily: Fonts.families.header,
    fontSize: Fonts.sizes.header,
    fontWeight: Fonts.weights.bold,
  },
  title: {
    fontFamily: Fonts.families.header,
    fontSize: Fonts.sizes.title,
    fontWeight: Fonts.weights.bold,
  },
  body: {
    fontFamily: Fonts.families.body,
    fontSize: Fonts.sizes.md,
    fontWeight: Fonts.weights.medium,
  },
  bodyLarge: {
    fontFamily: Fonts.families.body,
    fontSize: Fonts.sizes.lg,
    fontWeight: Fonts.weights.medium,
  },
  button: {
    fontFamily: Fonts.families.button,
    fontSize: Fonts.sizes.lg,
    fontWeight: Fonts.weights.bold,
  },
  caption: {
    fontFamily: Fonts.families.body,
    fontSize: Fonts.sizes.sm,
    fontWeight: Fonts.weights.regular,
  },
  label: {
    fontFamily: Fonts.families.body,
    fontSize: Fonts.sizes.xs,
    fontWeight: Fonts.weights.medium,
  },
};

export default Fonts;
