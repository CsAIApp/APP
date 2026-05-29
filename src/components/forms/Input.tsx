import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { Tokens } from '@/theme/Tokens';
import { useTheme } from '@/context';

interface InputProps {
    label?: string;
    placeholder?: string;
    type?: 'email' | 'password' | 'text';
    value: string;
    onChangeText: (text: string) => void;
    error?: string;
    hint?: string;
    leftIcon?: string;
    secureTextEntry?: boolean;
    keyboardType?: any;
    autoCapitalize?: any;
}

export function Input({ label, placeholder, type = 'text', value, onChangeText, error, hint, secureTextEntry, keyboardType, autoCapitalize }: InputProps) {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password' || secureTextEntry;

    // Theme awareness
    let isDark = true;
    try {
        const theme = useTheme();
        isDark = theme.isDarkMode;
    } catch {
        isDark = true;
    }

    // Dynamic colors
    const wrapperBg = isDark ? 'rgba(255,255,255,0.05)' : '#F8FAFC';
    const wrapperBorder = isDark ? 'rgba(255,255,255,0.10)' : '#E2E8F0';
    const labelColor = isDark ? Tokens.text.body : '#475569';
    const inputColor = isDark ? Tokens.text.primary : '#0F172A';
    const placeholderColor = isDark ? Tokens.text.muted : '#94A3B8';
    const hintColor = isDark ? Tokens.text.muted : '#94A3B8';
    const iconColor = isFocused ? Tokens.accent.orange : (isDark ? 'rgba(241,245,249,0.35)' : '#94A3B8');
    const eyeColor = isDark ? 'rgba(241,245,249,0.30)' : '#94A3B8';

    const renderIcon = () => {
        if (type === 'email') {
            return (
                <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={iconColor} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <Rect x="1.5" y="4" width="17" height="13" rx="2" />
                    <Path d="M1.5 6.5l8.5 5.5 8.5-5.5" />
                </Svg>
            );
        }
        if (type === 'password' || secureTextEntry) {
            return (
                <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={iconColor} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <Rect x="3" y="9" width="14" height="10" rx="2" />
                    <Path d="M6 9V6a4 4 0 018 0v3" />
                    <Circle cx="10" cy="14" r="1.2" fill={iconColor} stroke="none" />
                </Svg>
            );
        }
        return null;
    };

    return (
        <View style={styles.container}>
            {label && <Text style={[styles.label, { color: labelColor }]}>{label}</Text>}
            <View style={[
                styles.inputWrapper, 
                { backgroundColor: wrapperBg, borderColor: wrapperBorder },
                isFocused && styles.inputFocused, 
                error && styles.errorWrapper
            ]}>
                <View style={styles.leftIcon}>{renderIcon()}</View>
                <TextInput
                    style={[styles.input, { color: inputColor }]}
                    placeholder={placeholder}
                    placeholderTextColor={placeholderColor}
                    secureTextEntry={isPassword && !showPassword}
                    keyboardType={keyboardType || (type === 'email' ? 'email-address' : 'default')}
                    autoCapitalize={autoCapitalize || 'none'}
                    autoCorrect={false}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                />
                {isPassword && (
                    <TouchableOpacity 
                        style={styles.rightIcon} 
                        onPress={() => setShowPassword(!showPassword)}
                    >
                        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={eyeColor} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                            {showPassword ? (
                                <Path d="M2.5 10s3-5.5 7.5-5.5S17.5 10 17.5 10s-3 5.5-7.5 5.5S2.5 10 2.5 10z M1 1l18 18 M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                            ) : (
                                <Path d="M2.5 10s3-5.5 7.5-5.5S17.5 10 17.5 10s-3 5.5-7.5 5.5S2.5 10 2.5 10z M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                            )}
                        </Svg>
                    </TouchableOpacity>
                )}
            </View>
            {hint && <Text style={{ fontFamily: 'DMSans-Regular', fontSize: 12, color: hintColor, marginTop: 4, marginLeft: 4 }}>{hint}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginBottom: 16, zIndex: 1 },
    label: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
        marginBottom: 8,
        marginLeft: 4,
        letterSpacing: 0.5,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 52,
        borderWidth: 1,
        borderRadius: 14,
    },
    inputFocused: {
        borderColor: Tokens.accent.orange,
    },
    errorWrapper: {
        borderColor: Tokens.accent.red,
    },
    leftIcon: {
        paddingLeft: 16,
        paddingRight: 12,
    },
    input: {
        flex: 1,
        height: '100%',
        fontFamily: 'DMSans-Regular',
        fontSize: 16,
        paddingRight: 16
    },
    rightIcon: {
        paddingRight: 16,
        paddingLeft: 12,
        height: '100%',
        justifyContent: 'center',
    }
});
