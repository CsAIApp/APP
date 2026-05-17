import React, { useState } from 'react';
import { StyleSheet, Pressable, ViewStyle, StyleProp } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Tokens } from '../../theme';

interface GlassCardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    onPress?: () => void;
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export const GlassCard = ({ children, style, onPress, padding = 'md' }: GlassCardProps) => {
    const [isPressed, setIsPressed] = useState(false);

    const paddingValue = {
        none: 0,
        sm: 12,
        md: 16,
        lg: 20,
        xl: 24,
    }[padding];

    const animatedStyle = useAnimatedStyle(() => {
        return {
            borderColor: withSpring(isPressed ? Tokens.border.glow : Tokens.border.faint, { damping: 15 }),
        };
    });

    const Container = onPress ? Pressable : Animated.View;
    const containerProps = onPress ? {
        onPress,
        onPressIn: () => setIsPressed(true),
        onPressOut: () => setIsPressed(false),
        style: [{ padding: paddingValue }, style] as any
    } : {
        style: [{ padding: paddingValue }, style]
    };

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
            <Container {...containerProps}>
                {children}
            </Container>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Tokens.bg.surface1,
        borderWidth: 0.5,
        borderColor: Tokens.border.faint,
        borderRadius: Tokens.r.xl,
        overflow: 'hidden',
        ...Tokens.shadow.card,
    }
});
