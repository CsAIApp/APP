import React, { useState } from 'react';
import { Text, StyleSheet, ViewStyle, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { Tokens } from '@/theme';

interface BadgeProps {
    label: string;
    variant?: 'orange' | 'yellow' | 'red' | 'default' | 'skill' | 'outline' | 'category';
    style?: ViewStyle;
    onPress?: () => void;
}

export const Badge = ({ label, variant = 'orange', style, onPress }: BadgeProps) => {
    const [isPressed, setIsPressed] = useState(false);

    let baseStyle: any;
    let textStyle: any;
    let glowColor: string;

    switch (variant) {
        case 'yellow':
            baseStyle = styles.tagYellow;
            textStyle = styles.textYellow;
            glowColor = Tokens.accent.yellowGlow;
            break;
        case 'red':
            baseStyle = styles.tagRed;
            textStyle = styles.textRed;
            glowColor = Tokens.accent.redGlow;
            break;
        case 'orange':
        case 'skill':
        case 'category':
        default:
            baseStyle = styles.tagOrange;
            textStyle = styles.textOrange;
            glowColor = Tokens.accent.orangeGlow;
            break;
    }

    // According to prompt: scale(1.05) and border opacity increase on hover/press
    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: withTiming(isPressed ? 1.05 : 1, { duration: 150, easing: Easing.out(Easing.ease) }) }
            ],
            borderColor: withTiming(isPressed ? glowColor : baseStyle.borderColor, { duration: 150 }),
        };
    });

    return (
        <Pressable 
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            disabled={!onPress} // Only active if onPress is provided to prevent unnecessary touches
        >
            <Animated.View style={[styles.tag, baseStyle, animatedStyle, style]}>
                <Text style={[styles.text, textStyle]}>{label}</Text>
            </Animated.View>
        </Pressable>
    );
};

export const CategoryBadge = ({ category }: { category: string }) => {
    return <Badge label={category} variant="orange" />;
};

const styles = StyleSheet.create({
    tag: {
        borderRadius: Tokens.r.pill,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderWidth: 0.5,
    },
    text: {
        fontFamily: 'DMSans-Medium',
        fontSize: 10,
        fontWeight: '600',
        letterSpacing: 0.6,
        textTransform: 'uppercase',
    },
    tagOrange: {
        backgroundColor: Tokens.accent.orangeDim,
        borderColor: 'rgba(249,115,22,0.30)',
    },
    textOrange: { color: Tokens.accent.orange },

    tagYellow: {
        backgroundColor: Tokens.accent.yellowDim,
        borderColor: 'rgba(234,179,8,0.30)',
    },
    textYellow: { color: Tokens.accent.yellow },

    tagRed: {
        backgroundColor: Tokens.accent.redDim,
        borderColor: 'rgba(239,68,68,0.30)',
    },
    textRed: { color: Tokens.accent.red },
});
