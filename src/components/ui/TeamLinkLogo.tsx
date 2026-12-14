import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
    SharedValue,
    useAnimatedStyle,
    interpolate,
    Extrapolation,
} from 'react-native-reanimated';
import { Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface TeamLinkLogoProps {
    /**
     * Reanimated shared value: 0 = Closed (Menu Icon), 1 = Open (Logo)
     */
    progress: SharedValue<number>;
    /**
     * Press handler (e.g. toggleDrawer)
     */
    onPress?: () => void;
    /**
     * Whether drawer is currently expanded (for accessibilityState)
     */
    expanded?: boolean;
    /**
     * 'header': shows animated icon + TEAMLINK text that fades out as drawer opens
     * 'drawer': shows animated icon + TEAMLINK brand title that fades in inside drawer header
     */
    variant?: 'header' | 'drawer';
    /**
     * Optional tagline in drawer mode
     */
    showSubtitle?: boolean;
    /**
     * Render the wordmark in a light color, for headers that sit on a photo
     * or a dark banner regardless of the active theme.
     */
    onMedia?: boolean;
}

const ICON_SIZE = 42;
const DOT_SIZE = 7.5;
const LINE_THICKNESS = 2;

/*
 * Geometry from the TeamLink logo sketch, as fractions of the (square) icon box.
 * Closed (menu): two rows, a dot at each end and a bar between them
 *   orange — yellow
 *   navy   — blue
 * Open (logo): navy & blue on top, an X in the middle, orange & yellow below,
 * the bottom pair sitting closer to the centre than the top pair.
 */
const CLOSED_ROW_TOP = 0.375;
const CLOSED_ROW_BOTTOM = 0.625;
const CLOSED_DOT_LEFT = 0.19;
const CLOSED_DOT_RIGHT = 0.81;
const CLOSED_BAR_LENGTH = 0.38;

const OPEN_TOP_ROW = 0.22;
const OPEN_BOTTOM_ROW = 0.78;
const OPEN_TOP_LEFT = 0.26;
const OPEN_TOP_RIGHT = 0.74;
const OPEN_BOTTOM_LEFT = 0.37;
const OPEN_BOTTOM_RIGHT = 0.63;
const OPEN_X_LENGTH = 0.4;
const OPEN_X_ANGLE = 30;

/** Fraction of the box -> top/left offset of a dot whose centre sits there. */
const dotPos = (fraction: number) => fraction * ICON_SIZE - DOT_SIZE / 2;

// Dot offsets precomputed outside the worklets (worklets cannot call plain JS helpers)
const D_CLOSED_DOT_LEFT = dotPos(CLOSED_DOT_LEFT);
const D_CLOSED_DOT_RIGHT = dotPos(CLOSED_DOT_RIGHT);
const D_CLOSED_ROW_BOTTOM = dotPos(CLOSED_ROW_BOTTOM);
const D_CLOSED_ROW_TOP = dotPos(CLOSED_ROW_TOP);
const D_OPEN_BOTTOM_LEFT = dotPos(OPEN_BOTTOM_LEFT);
const D_OPEN_BOTTOM_RIGHT = dotPos(OPEN_BOTTOM_RIGHT);
const D_OPEN_BOTTOM_ROW = dotPos(OPEN_BOTTOM_ROW);
const D_OPEN_TOP_LEFT = dotPos(OPEN_TOP_LEFT);
const D_OPEN_TOP_RIGHT = dotPos(OPEN_TOP_RIGHT);
const D_OPEN_TOP_ROW = dotPos(OPEN_TOP_ROW);

export const TeamLinkLogo: React.FC<TeamLinkLogoProps> = ({
    progress,
    onPress,
    expanded = false,
    variant = 'header',
    showSubtitle = false,
    onMedia = false,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
    // 1. The icon box stays square; only its contents move
    const containerAnimStyle = useAnimatedStyle(() => ({
        width: ICON_SIZE,
        height: ICON_SIZE,
    }));

    // 2. Top-Row Dots in Closed State (Orange & Yellow) slide DOWN to bottom row in Open State
    const orangeDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [D_CLOSED_ROW_TOP, D_OPEN_BOTTOM_ROW], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [D_CLOSED_DOT_LEFT, D_OPEN_BOTTOM_LEFT], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    const yellowDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [D_CLOSED_ROW_TOP, D_OPEN_BOTTOM_ROW], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [D_CLOSED_DOT_RIGHT, D_OPEN_BOTTOM_RIGHT], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    // 3. Bottom-Row Dots in Closed State (Navy & Blue) slide UP to top row in Open State
    const navyDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [D_CLOSED_ROW_BOTTOM, D_OPEN_TOP_ROW], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [D_CLOSED_DOT_LEFT, D_OPEN_TOP_LEFT], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    const blueDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [D_CLOSED_ROW_BOTTOM, D_OPEN_TOP_ROW], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [D_CLOSED_DOT_RIGHT, D_OPEN_TOP_RIGHT], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    // 4. Two horizontal gray lines converge to vertical center and rotate into an "X"
    const line1Style = useAnimatedStyle(() => {
        const centerY = interpolate(progress.value, [0, 1], [CLOSED_ROW_TOP * ICON_SIZE, 0.5 * ICON_SIZE], Extrapolation.CLAMP);
        const rotateDeg = interpolate(progress.value, [0, 1], [0, OPEN_X_ANGLE], Extrapolation.CLAMP);
        const lineW = interpolate(progress.value, [0, 1], [CLOSED_BAR_LENGTH, OPEN_X_LENGTH], Extrapolation.CLAMP) * ICON_SIZE;
        return {
            width: lineW,
            transform: [
                { translateX: (ICON_SIZE - lineW) / 2 },
                { translateY: centerY - LINE_THICKNESS / 2 },
                { rotateZ: `${rotateDeg}deg` },
            ],
        };
    });

    const line2Style = useAnimatedStyle(() => {
        const centerY = interpolate(progress.value, [0, 1], [CLOSED_ROW_BOTTOM * ICON_SIZE, 0.5 * ICON_SIZE], Extrapolation.CLAMP);
        const rotateDeg = interpolate(progress.value, [0, 1], [0, -OPEN_X_ANGLE], Extrapolation.CLAMP);
        const lineW = interpolate(progress.value, [0, 1], [CLOSED_BAR_LENGTH, OPEN_X_LENGTH], Extrapolation.CLAMP) * ICON_SIZE;
        return {
            width: lineW,
            transform: [
                { translateX: (ICON_SIZE - lineW) / 2 },
                { translateY: centerY - LINE_THICKNESS / 2 },
                { rotateZ: `${rotateDeg}deg` },
            ],
        };
    });

    // 5. Brand Text Opacity & subtle vertical slide
    const headerTextAnimStyle = useAnimatedStyle(() => {
        if (variant === 'header') {
            return {
                opacity: interpolate(progress.value, [0, 0.45], [1, 0], Extrapolation.CLAMP),
                transform: [
                    {
                        translateY: interpolate(
                            progress.value,
                            [0, 0.45],
                            [0, 6],
                            Extrapolation.CLAMP
                        ),
                    },
                ],
            };
        }
        return {
            opacity: interpolate(progress.value, [0.35, 1], [0, 1], Extrapolation.CLAMP),
            transform: [
                {
                    translateY: interpolate(
                        progress.value,
                        [0.35, 1],
                        [-6, 0],
                        Extrapolation.CLAMP
                    ),
                },
            ],
        };
    });

    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            accessibilityRole="button"
            accessibilityLabel="Menüyü aç/kapat"
            accessibilityState={{ expanded }}
            // Android'de yalnızca ikon kısmı dokunmaya cevap veriyordu: logonun yazısı dahil
            // geniş bir alanı dokunulabilir yap
            hitSlop={{ top: 10, bottom: 10, left: 10, right: variant === 'header' ? 24 : 8 }}
            style={[styles.touchTarget, variant === 'header' && { paddingRight: 8, minHeight: 48 }]}
        >
            <Animated.View style={[styles.iconBox, containerAnimStyle]}>
                {/* Line 1 (Top horizontal bar -> \ of X) */}
                <Animated.View style={[styles.grayLine, line1Style]} />

                {/* Line 2 (Bottom horizontal bar -> / of X) */}
                <Animated.View style={[styles.grayLine, line2Style]} />

                {/* Orange Dot (Closed: top-left -> Open: bottom-left) */}
                <Animated.View
                    style={[
                        styles.dot,
                        { backgroundColor: tokens.logo.orange },
                        orangeDotStyle,
                    ]}
                />

                {/* Yellow Dot (Closed: top-right -> Open: bottom-right) */}
                <Animated.View
                    style={[
                        styles.dot,
                        { backgroundColor: tokens.logo.yellow },
                        yellowDotStyle,
                    ]}
                />

                {/* Navy Dot (Closed: bottom-left -> Open: top-left) */}
                <Animated.View
                    style={[
                        styles.dot,
                        { backgroundColor: tokens.logo.navy },
                        navyDotStyle,
                    ]}
                />

                {/* Blue Dot (Closed: bottom-right -> Open: top-right) */}
                <Animated.View
                    style={[
                        styles.dot,
                        { backgroundColor: tokens.logo.blue },
                        blueDotStyle,
                    ]}
                />
            </Animated.View>

            <Animated.View style={[styles.textColumn, headerTextAnimStyle]}>
                <Text style={[styles.brandWordmark, onMedia && { color: tokens.text.onMedia }]}>TEAMLINK</Text>
                {showSubtitle && (
                    <Text style={styles.brandSubtitle}>Geleceği Birlikte İnşa Et</Text>
                )}
            </Animated.View>
        </Pressable>
    );
};

const useStyles = makeStyles((tokens) => ({
    touchTarget: {
        minWidth: 44,
        minHeight: 44,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBox: {
        backgroundColor: tokens.logo.containerBg,
        borderColor: tokens.logo.containerBorder,
        borderWidth: 1.2,
        borderRadius: 11,
        position: 'relative',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.18,
        shadowRadius: 4,
        elevation: 3,
    },
    dot: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
    },
    grayLine: {
        position: 'absolute',
        top: 0,
        left: 0,
        height: LINE_THICKNESS,
        borderRadius: 1,
        backgroundColor: tokens.logo.lineGray,
    },
    textColumn: {
        justifyContent: 'center',
    },
    brandWordmark: {
        ...Typography.cardTitle,
        letterSpacing: 1.2,
        color: tokens.text.primary,
    },
    brandSubtitle: {
        ...Typography.caption,
        color: tokens.text.muted,
        marginTop: 2,
    },
}));
