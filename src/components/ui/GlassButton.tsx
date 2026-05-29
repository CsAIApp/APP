import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Tokens } from '@/theme/Tokens';

interface GlassButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
    style?: any;
    disabled?: boolean;
    loading?: boolean;
    icon?: string;
    textStyle?: any;
}

export function GlassButton({ title, onPress, variant = 'primary', style, textStyle, disabled, loading }: GlassButtonProps) {
    const isPrimary = variant === 'primary';

    if (isPrimary) {
        return (
            <TouchableOpacity 
                activeOpacity={0.97} 
                onPress={onPress} 
                disabled={disabled || loading}
                style={[styles.primaryContainer, disabled && { opacity: 0.5 }, style]}
            >
                <LinearGradient
                    colors={Tokens.gradient.cta}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.primaryGradient}
                >
                    {loading ? (
                        <ActivityIndicator color={Tokens.text.primary} />
                    ) : (
                        <Text style={[styles.primaryText, textStyle]}>{title}</Text>
                    )}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity 
            activeOpacity={0.97} 
            onPress={onPress} 
            disabled={disabled || loading}
            style={[styles.secondaryContainer, disabled && { opacity: 0.5 }, style]}
        >
            {loading ? (
                <ActivityIndicator color={Tokens.text.primary} />
            ) : (
                <Text style={[styles.secondaryText, textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    primaryContainer: {
        height: 54,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 0.5,
        borderColor: 'rgba(249,115,22,0.4)',
        ...Tokens.shadow.cta,
    },
    primaryGradient: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryText: {
        fontFamily: 'Syne-Bold',
        fontSize: 16,
        color: Tokens.text.primary,
    },
    secondaryContainer: {
        height: 54,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Tokens.bg.surface1,
        borderWidth: 0.5,
        borderColor: 'rgba(249,115,22,0.20)',
    },
    secondaryText: {
        fontFamily: 'Syne-Bold',
        fontSize: 16,
        color: Tokens.text.primary,
    }
});
