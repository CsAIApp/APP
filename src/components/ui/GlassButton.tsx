import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ViewStyle, StyleProp } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Tokens } from '../../theme';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

interface Props {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
    style?: StyleProp<ViewStyle>;
    icon?: keyof typeof Ionicons.glyphMap;
    fullWidth?: boolean;
}

export const GlassButton = ({ title, onPress, variant = 'primary', style, icon, fullWidth = true }: Props) => {
    const [isPressed, setIsPressed] = useState(false);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: withSpring(isPressed ? 0.97 : 1, { damping: 12, stiffness: 200 }) }],
        };
    });

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
    };

    if (variant === 'primary') {
        return (
            <Animated.View style={[{ width: fullWidth ? '100%' : 'auto' }, animatedStyle, style]}>
                <Pressable
                    onPress={handlePress}
                    onPressIn={() => setIsPressed(true)}
                    onPressOut={() => setIsPressed(false)}
                    style={styles.primaryButtonWrapper}
                >
                    <LinearGradient
                        colors={Tokens.gradient.cta}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.primaryGradient}
                    >
                        {icon && <Ionicons name={icon} size={20} color={Tokens.text.primary} style={styles.icon} />}
                        <Text style={styles.primaryText}>{title}</Text>
                    </LinearGradient>
                </Pressable>
            </Animated.View>
        );
    }

    return (
        <Animated.View style={[{ width: fullWidth ? '100%' : 'auto' }, animatedStyle, style]}>
            <Pressable
                onPress={handlePress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                style={[
                    styles.secondaryButtonWrapper, 
                    isPressed && { backgroundColor: Tokens.bg.surface2, borderColor: Tokens.border.glow }
                ]}
            >
                <BlurView intensity={12} tint="dark" style={StyleSheet.absoluteFill} />
                <View style={styles.contentRow}>
                    {icon && <Ionicons name={icon} size={20} color={Tokens.text.body} style={styles.icon} />}
                    <Text style={styles.secondaryText}>{title}</Text>
                </View>
            </Pressable>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    primaryButtonWrapper: {
        borderRadius: Tokens.r.md,
        overflow: 'hidden',
        ...Tokens.shadow.cta,
    },
    primaryGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 24,
    },
    primaryText: {
        color: Tokens.text.primary,
        fontFamily: 'Syne-Bold',
        fontWeight: '800',
        fontSize: 16,
    },
    secondaryButtonWrapper: {
        borderRadius: Tokens.r.md,
        overflow: 'hidden',
        borderWidth: 0.5,
        borderColor: Tokens.border.faint,
        backgroundColor: Tokens.bg.surface1,
    },
    contentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 24,
        zIndex: 1,
    },
    secondaryText: {
        color: Tokens.text.body,
        fontFamily: 'DMSans-Medium',
        fontWeight: '500',
        fontSize: 16,
    },
    icon: {
        marginRight: 8,
    }
});
