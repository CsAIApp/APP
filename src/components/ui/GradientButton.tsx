/**
 * GradientButton Component
 * 
 * Turuncu-altın gradient ile premium CTA butonu.
 * Hover efekti, loading state ve ikon desteği ile.
 */

import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    View,
    ActivityIndicator,
    ViewStyle,
    StyleProp,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Gradients, Typography, BorderRadius, Shadows, ComponentSize } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

interface GradientButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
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
    const heights = {
        sm: ComponentSize.buttonSmall,
        md: ComponentSize.buttonMedium,
        lg: ComponentSize.buttonLarge,
        xl: ComponentSize.buttonXLarge,
    };

    const fontSizes = {
        sm: 14,
        md: 15,
        lg: 17,
        xl: 18,
    };

    const iconSizes = {
        sm: 16,
        md: 18,
        lg: 20,
        xl: 22,
    };

    const isDisabled = disabled || loading;

    const renderContent = () => (
        <View style={styles.contentContainer}>
            {loading ? (
                <ActivityIndicator
                    color={variant === 'primary' ? Colors.powerDark : Colors.powerOrange}
                    size="small"
                />
            ) : (
                <>
                    {icon && iconPosition === 'left' && (
                        <Ionicons
                            name={icon}
                            size={iconSizes[size]}
                            color={variant === 'primary' ? Colors.powerDark : Colors.powerOrange}
                            style={styles.iconLeft}
                        />
                    )}
                    <Text
                        style={[
                            styles.text,
                            {
                                fontSize: fontSizes[size],
                                color: variant === 'primary' ? Colors.powerDark : Colors.powerOrange,
                            },
                        ]}
                    >
                        {title}
                    </Text>
                    {icon && iconPosition === 'right' && (
                        <Ionicons
                            name={icon}
                            size={iconSizes[size]}
                            color={variant === 'primary' ? Colors.powerDark : Colors.powerOrange}
                            style={styles.iconRight}
                        />
                    )}
                </>
            )}
        </View>
    );

    if (variant === 'primary') {
        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={isDisabled}
                activeOpacity={0.9}
                style={[
                    styles.buttonWrapper,
                    fullWidth && styles.fullWidth,
                    isDisabled && styles.disabled,
                    style,
                ]}
            >
                <LinearGradient
                    colors={Gradients.accent}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[
                        styles.gradientButton,
                        { height: heights[size] },
                    ]}
                >
                    {renderContent()}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    // Outline, ghost, secondary variants
    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isDisabled}
            activeOpacity={0.8}
            style={[
                styles.buttonBase,
                { height: heights[size] },
                variant === 'outline' && styles.outlineButton,
                variant === 'ghost' && styles.ghostButton,
                variant === 'secondary' && styles.secondaryButton,
                fullWidth && styles.fullWidth,
                isDisabled && styles.disabled,
                style,
            ]}
        >
            {renderContent()}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    buttonWrapper: {
        ...Shadows.button,
    },
    fullWidth: {
        width: '100%',
    },
    gradientButton: {
        borderRadius: BorderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    buttonBase: {
        borderRadius: BorderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: Colors.powerOrange,
    },
    ghostButton: {
        backgroundColor: 'transparent',
    },
    secondaryButton: {
        backgroundColor: Colors.glass.background,
        borderWidth: 1,
        borderColor: Colors.glass.border,
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        ...Typography.button,
        color: Colors.powerDark,
    },
    iconLeft: {
        marginRight: 8,
    },
    iconRight: {
        marginLeft: 8,
    },
    disabled: {
        opacity: 0.5,
    },
});
