/**
 * ProjectMatch - Theme Index
 * 
 * Tüm tema dosyalarını tek noktadan export eder.
 */

export * from './colors';
export * from './typography';
export * from './spacing';

// Convenience re-exports
import { Colors, Gradients, getColors, Neutral, Orange, Blue, Gold } from './colors';
import { Typography, FontFamily, FontSize } from './typography';
import { Spacing, BorderRadius, Shadows, ComponentSize, ScreenPadding, AnimationDuration } from './spacing';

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
    animations: AnimationDuration,
    scales: {
        neutral: Neutral,
        orange: Orange,
        blue: Blue,
        gold: Gold,
    },
    getColors,
} as const;

export type Theme = typeof theme;
