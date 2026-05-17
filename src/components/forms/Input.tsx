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
    Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Tokens } from '@/theme';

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

    // Form alanı standartı: Her input height:52px, font-size:16px (iOS zoom engellemek için 16px minimum)
    const heights = {
        sm: 44,
        md: 52,
        lg: 60,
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
                    { minHeight: heights[size] }, // Prevent collapsing
                    isFocused && styles.inputFocused,
                    error && styles.inputError,
                ]}
            >
                {/* Sol İkon (Tıklanabilir değil, bu yüzden pointerEvents none yapılarak inputu asla kapatmaması garantilendi) */}
                {leftIcon && (
                    <View style={styles.leftIconContainer} pointerEvents="none">
                        <Ionicons
                            name={leftIcon}
                            size={20}
                            color={isFocused ? Tokens.accent.orange : Tokens.text.muted}
                        />
                    </View>
                )}

                {/* Ana Input alanı */}
                <TextInput
                    style={[
                        styles.input,
                        // Paddingler ikon durumuna göre ayarlandı, inputun hit-box'u kapsayıcıyla birebir aynı.
                        { paddingLeft: leftIcon ? 8 : 16 },
                        { paddingRight: (rightIcon || isPassword) ? 8 : 16 },
                    ]}
                    placeholderTextColor={Tokens.text.muted}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    secureTextEntry={isPassword && !showPassword}
                    // React Native'de hit kilitlenmesini önleyen proplar:
                    autoCapitalize={props.autoCapitalize || "none"}
                    autoCorrect={false}
                    pointerEvents="auto"
                    {...props}
                />

                {/* Şifre Göster/Gizle İkonu */}
                {isPassword && (
                    <TouchableOpacity
                        style={styles.rightIconContainer}
                        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                        activeOpacity={0.7}
                        hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }} // Tıklama alanı genişletildi
                    >
                        <Ionicons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={Tokens.text.muted}
                        />
                    </TouchableOpacity>
                )}

                {/* Özel Sağ İkon */}
                {rightIcon && !isPassword && (
                    <TouchableOpacity
                        style={styles.rightIconContainer}
                        onPress={onRightIconPress}
                        disabled={!onRightIconPress}
                        activeOpacity={0.7}
                        hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }} // Tıklama alanı genişletildi
                    >
                        <Ionicons
                            name={rightIcon}
                            size={20}
                            color={Tokens.text.muted}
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
        zIndex: 1, // Ensure input stays above backgrounds
        elevation: 1,
    },
    label: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
        color: Tokens.text.body,
        marginBottom: 8,
        marginLeft: 4,
        letterSpacing: 0.5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'stretch', // Inputun tüm dikey alanı kaplamasını zorlar
        borderRadius: Tokens.r.md,
        backgroundColor: Tokens.bg.surface3,
        borderWidth: 0.5,
        borderColor: Tokens.border.white,
    },
    inputFocused: {
        borderColor: Tokens.border.glow,
        backgroundColor: Tokens.bg.surface2,
        ...Tokens.shadow.glowOrange,
    },
    inputError: {
        borderColor: Tokens.accent.red,
    },
    input: {
        flex: 1, // Kalan tüm genişliği alır
        fontFamily: 'DMSans-Regular',
        fontSize: 16, // iOS Zoom prevention rule
        color: Tokens.text.primary,
        paddingVertical: Platform.OS === 'ios' ? 16 : 14, // Ayarlanmış 52px uyumlu dikey padding
    },
    leftIconContainer: {
        paddingLeft: 16,
        justifyContent: 'center', // İkonu dikey merkezle
    },
    rightIconContainer: {
        paddingRight: 16,
        paddingLeft: 8,
        justifyContent: 'center', // İkonu dikey merkezle
        zIndex: 2, // Touchable on top of input area
        elevation: 2,
    },
    helperText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 12,
        color: Tokens.text.muted,
        marginTop: 6,
        marginLeft: 4,
    },
    errorText: {
        color: Tokens.accent.red,
    },
});
