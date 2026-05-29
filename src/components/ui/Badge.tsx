import React, { useState } from 'react';
import { View, Text, StyleSheet, ViewStyle, Pressable } from 'react-native';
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
            glowColor = 'rgba(234,179,8,0.5)';
            break;
        case 'red':
            baseStyle = styles.tagRed;
            textStyle = styles.textRed;
            glowColor = 'rgba(239,68,68,0.5)';
            break;
        case 'outline':
            baseStyle = styles.tagOutline;
            textStyle = styles.textOutline;
            glowColor = 'rgba(148,163,184,0.5)';
            break;
        case 'orange':
        case 'skill':
        case 'category':
        default:
            baseStyle = styles.tagOrange;
            textStyle = styles.textOrange;
            glowColor = 'rgba(249,115,22,0.5)';
            break;
    }

    return (
        <Pressable 
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            disabled={!onPress} // Only active if onPress is provided to prevent unnecessary touches
        >
            <View style={[styles.tag, baseStyle, style, isPressed && { transform: [{ scale: 1.05 }], borderColor: glowColor }]}>
                <Text style={[styles.text, textStyle]}>{label}</Text>
            </View>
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
        backgroundColor: 'rgba(249,115,22,0.1)',
        borderColor: 'rgba(249,115,22,0.30)',
    },
    textOrange: { color: Tokens.accent.orange },

    tagYellow: {
        backgroundColor: 'rgba(234,179,8,0.1)',
        borderColor: 'rgba(234,179,8,0.30)',
    },
    textYellow: { color: Tokens.accent.yellow },

    tagRed: {
        backgroundColor: 'rgba(239,68,68,0.1)',
        borderColor: 'rgba(239,68,68,0.30)',
    },
    textRed: { color: Tokens.accent.red },

    tagOutline: {
        backgroundColor: 'transparent',
        borderColor: 'rgba(148,163,184,0.30)',
    },
    textOutline: { color: 'rgba(148,163,184,1)' },
});
