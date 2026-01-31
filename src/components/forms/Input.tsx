/**
 * Input Component
 * 
 * Glass efektli premium input alanı.
 * İkon, label, hata durumu ve password toggle desteği.
 */

import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInputProps,
    ViewStyle,
    StyleProp,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, BorderRadius, Spacing } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

interface InputProps extends Omit<TextInputProps, 'style'> {
    label?: string;
    error?: string;
    hint?: string;
    leftIcon?: IconName;
    rightIcon?: IconName;
    onRightIconPress?: () => void;
    containerStyle?: StyleProp<ViewStyle>;
    size?: 'sm' | 'md' | 'lg';
}

export function Input({
    label,
    error,
    hint,
    leftIcon,
    rightIcon,
    onRightIconPress,
    containerStyle,
    size = 'md',
    secureTextEntry,
    ...props
}: InputProps) {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const heights = {
        sm: 40,
        md: 48,
        lg: 56,
    };

    const isPassword = secureTextEntry !== undefined;
    const showPassword = isPassword && isPasswordVisible;

    return (
        <View style={[styles.container, containerStyle]}>
            {label && (
                <Text style={styles.label}>{label}</Text>
            )}

            <View
                style={[
                    styles.inputContainer,
                    { height: heights[size] },
                    isFocused && styles.inputFocused,
                    error && styles.inputError,
                ]}
            >
                {leftIcon && (
                    <View style={styles.leftIconContainer}>
                        <Ionicons
                            name={leftIcon}
                            size={20}
                            color={isFocused ? Colors.powerOrange : Colors.text.muted}
                        />
                    </View>
                )}

                <TextInput
                    style={[
                        styles.input,
                        leftIcon && styles.inputWithLeftIcon,
                        (rightIcon || isPassword) && styles.inputWithRightIcon,
                    ]}
                    placeholderTextColor={Colors.text.muted}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    secureTextEntry={isPassword && !showPassword}
                    {...props}
                />

                {isPassword && (
                    <TouchableOpacity
                        style={styles.rightIconContainer}
                        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    >
                        <Ionicons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={Colors.text.muted}
                        />
                    </TouchableOpacity>
                )}

                {rightIcon && !isPassword && (
                    <TouchableOpacity
                        style={styles.rightIconContainer}
                        onPress={onRightIconPress}
                        disabled={!onRightIconPress}
                    >
                        <Ionicons
                            name={rightIcon}
                            size={20}
                            color={Colors.text.muted}
                        />
                    </TouchableOpacity>
                )}
            </View>

            {(error || hint) && (
                <Text style={[styles.helperText, error && styles.errorText]}>
                    {error || hint}
                </Text>
            )}
        </View>
    );
}

// Arama input'u
export function SearchInput({
    placeholder = 'Ara...',
    onChangeText,
    value,
    ...props
}: Omit<InputProps, 'leftIcon'>) {
    return (
        <Input
            leftIcon="search-outline"
            placeholder={placeholder}
            onChangeText={onChangeText}
            value={value}
            size="md"
            autoCapitalize="none"
            autoCorrect={false}
            {...props}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    label: {
        ...Typography.inputLabel,
        color: Colors.text.secondary,
        marginBottom: Spacing.sm,
        marginLeft: 2,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.xl,
        borderWidth: 1,
        borderColor: Colors.glass.border,
    },
    inputFocused: {
        backgroundColor: Colors.glass.backgroundHover,
        borderColor: Colors.powerOrange,
    },
    inputError: {
        borderColor: Colors.semantic.error,
    },
    input: {
        flex: 1,
        height: '100%',
        paddingHorizontal: Spacing.base,
        ...Typography.inputText,
        color: Colors.text.primary,
    },
    inputWithLeftIcon: {
        paddingLeft: Spacing.xs,
    },
    inputWithRightIcon: {
        paddingRight: Spacing.xs,
    },
    leftIconContainer: {
        paddingLeft: Spacing.base,
    },
    rightIconContainer: {
        paddingRight: Spacing.base,
        padding: Spacing.sm,
    },
    helperText: {
        ...Typography.caption,
        color: Colors.text.muted,
        marginTop: Spacing.xs,
        marginLeft: 2,
    },
    errorText: {
        color: Colors.semantic.error,
    },
});
