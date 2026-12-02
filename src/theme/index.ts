/**
 * TeamLink - Theme Index
 */

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './Tokens';
export * from './makeStyles';

import { Palette, Gradients, Colors, getColors } from './colors';
import { Typography, FontFamily } from './typography';
import { Spacing, BorderRadius, Shadows, ComponentSize, ScreenPadding, AnimationDuration } from './spacing';
import { Tokens } from './Tokens';

export const theme = {
    colors: Colors,
    palette: Palette,
    gradients: Gradients,
    typography: Typography,
    fonts: FontFamily,
    spacing: Spacing,
    radius: BorderRadius,
    shadows: Shadows,
    components: ComponentSize,
    screen: ScreenPadding,
    animations: AnimationDuration,
    getColors,
    tokens: Tokens,
} as const;

export type Theme = typeof theme;
