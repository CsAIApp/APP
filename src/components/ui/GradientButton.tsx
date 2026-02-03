/**
 * GradientButton Component - PREMIUM EDITION
 * 
 * Turuncu-altın gradient ile premium CTA butonu.
 * Hover efekti, loading state, glow ve ikon desteği ile.
 * UPDATED: More vibrant, with borders, padding, and press effects
 */

import React, { useState } from 'react';
import {
    TouchableOpacity,
    Pressable,
    Text,
    StyleSheet,
    View,
    ActivityIndicator,
    ViewStyle,
    StyleProp,
    Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Gradients, Typography, BorderRadius, Shadows, ComponentSize, Spacing } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

interface GradientButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    icon?: IconName;
    iconPosition?: 'left' | 'right';
    loading?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    style?: StyleProp<ViewStyle>;
}

export function GradientButton({
    title,
    onPress,
    variant = 'primary',
    size = 'lg',
    icon,
    iconPosition = 'right',
    loading = false,
    disabled = false,
    fullWidth = true,
    style,
}: GradientButtonProps) {
    const [isPressed, setIsPressed] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const heights = {
        sm: ComponentSize.buttonSmall,
        md: ComponentSize.buttonMedium,
        lg: ComponentSize.buttonLarge,
        xl: ComponentSize.buttonXLarge,
    };

    const fontSizes = {
        sm: 14,
        md: 16,
        lg: 18,
        xl: 20,
    };

    const iconSizes = {
        sm: 18,
        md: 20,
        lg: 24,
        xl: 28,
    };

    const paddings = {
        sm: Spacing.base,
        md: Spacing.lg,
        lg: Spacing.xl,
        xl: Spacing['2xl'],
    };

    const isDisabled = disabled || loading;
    const textColor = variant === 'primary' ? Colors.powerDark : Colors.powerOrange;

    const renderContent = () => (
        <View style={styles.contentContainer}>
            {loading ? (
                <ActivityIndicator
                    color={textColor}
                    size="small"
                />
            ) : (
                <>
                    {icon && iconPosition === 'left' && (
                        <Ionicons
                            name={icon}
                            size={iconSizes[size]}
                            color={textColor}
                            style={styles.iconLeft}
                        />
                    )}
                    <Text
                        style={[
                            styles.text,
                            {
                                fontSize: fontSizes[size],
                                color: textColor,
                                letterSpacing: 1.5,
                            },
                        ]}
                    >
                        {title.toUpperCase()}
                    </Text>
                    {icon && iconPosition === 'right' && (
                        <Ionicons
                            name={icon}
                            size={iconSizes[size]}
                            color={textColor}
                            style={styles.iconRight}
                        />
                    )}
                </>
            )}
        </View>
    );

    // Event handlers for web hover
    const webEvents = Platform.OS === 'web' ? {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    } : {};

    if (variant === 'primary') {
        return (
            <Pressable
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                disabled={isDisabled}
                {...webEvents}
                style={[
                    styles.buttonWrapper,
                    fullWidth && styles.fullWidth,
                    isDisabled && styles.disabled,
                    isHovered && styles.buttonHovered,
                    isPressed && styles.buttonPressed,
                    style,
                ]}
            >
                <LinearGradient
                    colors={isPressed ? Gradients.accentReverse : Gradients.accent}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[
                        styles.gradientButton,
                        {
                            height: heights[size],
                            paddingHorizontal: paddings[size],
                        },
                        isPressed && styles.gradientPressed,
                    ]}
                >
                    {/* Inner glow effect */}
                    <View style={styles.innerGlow} />
                    {renderContent()}
                </LinearGradient>
            </Pressable>
        );
    }

    // Outline variant - more prominent border
    if (variant === 'outline') {
        return (
            <Pressable
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                disabled={isDisabled}
                {...webEvents}
                style={[
                    styles.outlineButton,
                    { height: heights[size], paddingHorizontal: paddings[size] },
                    fullWidth && styles.fullWidth,
                    isDisabled && styles.disabled,
                    isHovered && styles.outlineHovered,
                    isPressed && styles.outlinePressed,
                    style,
                ]}
            >
                {renderContent()}
            </Pressable>
        );
    }

    // Glass variant - new premium glass effect
    if (variant === 'glass') {
        return (
            <Pressable
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                disabled={isDisabled}
                {...webEvents}
                style={[
                    styles.glassButton,
                    { height: heights[size], paddingHorizontal: paddings[size] },
                    fullWidth && styles.fullWidth,
                    isDisabled && styles.disabled,
                    isHovered && styles.glassHovered,
                    isPressed && styles.glassPressed,
                    style,
                ]}
            >
                {renderContent()}
            </Pressable>
        );
    }

    // Ghost and secondary variants
    return (
        <Pressable
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            disabled={isDisabled}
            {...webEvents}
            style={[
                styles.buttonBase,
                { height: heights[size], paddingHorizontal: paddings[size] },
                variant === 'ghost' && styles.ghostButton,
                variant === 'secondary' && styles.secondaryButton,
                fullWidth && styles.fullWidth,
                isDisabled && styles.disabled,
                isHovered && styles.secondaryHovered,
                isPressed && styles.secondaryPressed,
                style,
            ]}
        >
            {renderContent()}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    buttonWrapper: {
        ...Shadows.button,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
    },
    buttonHovered: {
        ...Shadows.buttonHover,
        transform: [{ scale: 1.02 }],
    },
    buttonPressed: {
        transform: [{ scale: 0.98 }],
    },
    fullWidth: {
        width: '100%',
        alignSelf: 'stretch',
    },
    gradientButton: {
        borderRadius: BorderRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.25)',
    },
    gradientPressed: {
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },
    innerGlow: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
    },
    buttonBase: {
        borderRadius: BorderRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 3,
        borderColor: Colors.powerOrange,
        borderRadius: BorderRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.sm,
    },
    outlineHovered: {
        backgroundColor: Colors.interactive.hover,
        borderColor: Colors.powerGold,
        ...Shadows.glow,
    },
    outlinePressed: {
        backgroundColor: Colors.interactive.active,
        transform: [{ scale: 0.98 }],
    },
    glassButton: {
        backgroundColor: Colors.glass.background,
        borderWidth: 2,
        borderColor: Colors.glass.borderLight,
        borderRadius: BorderRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.glass,
    },
    glassHovered: {
        backgroundColor: Colors.glass.backgroundHover,
        borderColor: Colors.powerOrange,
        ...Shadows.cardHover,
    },
    glassPressed: {
        backgroundColor: Colors.glass.backgroundActive,
        transform: [{ scale: 0.98 }],
    },
    ghostButton: {
        backgroundColor: 'transparent',
    },
    secondaryButton: {
        backgroundColor: Colors.glass.background,
        borderWidth: 2,
        borderColor: Colors.glass.border,
        ...Shadows.sm,
    },
    secondaryHovered: {
        backgroundColor: Colors.glass.backgroundHover,
        borderColor: Colors.glass.borderLight,
    },
    secondaryPressed: {
        backgroundColor: Colors.glass.backgroundActive,
        transform: [{ scale: 0.98 }],
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
    },
    text: {
        ...Typography.button,
        color: Colors.powerDark,
        fontWeight: '800',
    },
    iconLeft: {
        marginRight: 12,
    },
    iconRight: {
        marginLeft: 12,
    },
    disabled: {
        opacity: 0.4,
    },
});
