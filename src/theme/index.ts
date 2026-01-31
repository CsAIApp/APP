/**
 * ProjectMatch - Theme Index
 * 
 * Tüm tema dosyalarını tek noktadan export eder.
 */

export * from './colors';
export * from './typography';
export * from './spacing';

// Convenience re-exports
import { Colors, Gradients } from './colors';
import { Typography, FontFamily, FontSize } from './typography';
import { Spacing, BorderRadius, Shadows, ComponentSize, ScreenPadding } from './spacing';

export const theme = {
    colors: Colors,
    gradients: Gradients,
    typography: Typography,
    fonts: FontFamily,
    fontSizes: FontSize,
    spacing: Spacing,
    radius: BorderRadius,
    shadows: Shadows,
    components: ComponentSize,
    screen: ScreenPadding,
} as const;

export type Theme = typeof theme;
