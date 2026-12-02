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

const ICON_WIDTH = 42;
const CLOSED_HEIGHT = 42;
const OPEN_HEIGHT = 50;
const DOT_SIZE = 7.5;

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
    // 1. Container stretches downward from square (42x42) to vertical rectangle (42x50)
    const containerAnimStyle = useAnimatedStyle(() => {
        const h = interpolate(
            progress.value,
            [0, 1],
            [CLOSED_HEIGHT, OPEN_HEIGHT],
            Extrapolation.CLAMP
        );
        return {
            width: ICON_WIDTH,
            height: h,
        };
    });

    // 2. Top-Row Dots in Closed State (Orange & Yellow) slide DOWN to bottom row in Open State
    const orangeDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [9, 34.5], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [7, 10], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    const yellowDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [9, 34.5], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [27.5, 24.5], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    // 3. Bottom-Row Dots in Closed State (Navy & Blue) slide UP to top row in Open State
    const navyDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [25.5, 7.5], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [7, 7], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    const blueDotStyle = useAnimatedStyle(() => {
        const topY = interpolate(progress.value, [0, 1], [25.5, 7.5], Extrapolation.CLAMP);
        const leftX = interpolate(progress.value, [0, 1], [27.5, 27.5], Extrapolation.CLAMP);
        return {
            transform: [{ translateX: leftX }, { translateY: topY }],
        };
    });

    // 4. Two horizontal gray lines converge to vertical center and rotate into an "X"
    const line1Style = useAnimatedStyle(() => {
        const centerY = interpolate(progress.value, [0, 1], [12, 24.2], Extrapolation.CLAMP);
        const rotateDeg = interpolate(progress.value, [0, 1], [0, 34], Extrapolation.CLAMP);
        const lineW = interpolate(progress.value, [0, 1], [9, 14], Extrapolation.CLAMP);
        return {
            width: lineW,
            transform: [
                { translateX: (ICON_WIDTH - lineW) / 2 },
                { translateY: centerY },
                { rotateZ: `${rotateDeg}deg` },
            ],
        };
    });

    const line2Style = useAnimatedStyle(() => {
        const centerY = interpolate(progress.value, [0, 1], [28.5, 24.2], Extrapolation.CLAMP);
        const rotateDeg = interpolate(progress.value, [0, 1], [0, -34], Extrapolation.CLAMP);
        const lineW = interpolate(progress.value, [0, 1], [9, 14], Extrapolation.CLAMP);
        return {
            width: lineW,
            transform: [
                { translateX: (ICON_WIDTH - lineW) / 2 },
                { translateY: centerY },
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
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.touchTarget}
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
        height: 1.6,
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
