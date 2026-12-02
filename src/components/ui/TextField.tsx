import React, { useState, forwardRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  TextInputProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIconName?: keyof typeof Ionicons.glyphMap;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPassword?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<ViewStyle>;
  testID?: string;
}

export const TextField = forwardRef<TextInput, TextFieldProps>(
  (
    {
      label,
      helperText,
      error,
      leftIconName,
      leftIcon,
      rightIcon,
      isPassword = false,
      containerStyle,
      onFocus,
      onBlur,
      testID,
      accessibilityLabel,
      ...rest
    },
    ref
  ) => {
    const tokens = useTokens();
    const styles = useStyles();
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleFocus: TextInputProps['onFocus'] = (e) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur: TextInputProps['onBlur'] = (e) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const hasError = Boolean(error);

    const getBorderColor = () => {
      if (hasError) return tokens.semantic.danger;
      if (isFocused) return tokens.border.focus;
      return tokens.border.subtle;
    };

    const renderLeftIcon = () => {
      if (leftIcon) {
        return <View style={styles.leftIconWrapper}>{leftIcon}</View>;
      }
      if (leftIconName) {
        return (
          <View style={styles.leftIconWrapper}>
            <Ionicons
              name={leftIconName}
              size={Sizing.iconMd}
              color={
                hasError
                  ? tokens.semantic.danger
                  : isFocused
                  ? tokens.brand.blue
                  : tokens.text.tertiary
              }
            />
          </View>
        );
      }
      return null;
    };

    return (
      <View style={[styles.container, containerStyle]}>
        {label ? (
          <Text
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            style={styles.label}
          >
            {label}
          </Text>
        ) : null}

        <View
          style={[
            styles.inputShell,
            {
              borderColor: getBorderColor(),
              backgroundColor: tokens.bg.surface,
            },
            rest.multiline && styles.multilineShell,
          ]}
        >
          {renderLeftIcon()}

          <TextInput
            ref={ref}
            testID={testID}
            accessibilityLabel={accessibilityLabel || label}
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            style={[
              styles.input,
              rest.multiline && styles.multilineInput,
            ]}
            placeholderTextColor={tokens.text.tertiary}
            selectionColor={tokens.brand.orange}
            secureTextEntry={isPassword && !showPassword}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...rest}
          />

          {isPassword ? (
            <Pressable
              testID={testID ? `${testID}-toggle-password` : 'toggle-password'}
              onPress={() => setShowPassword((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel="Şifreyi göster/gizle"
              accessibilityState={{ checked: showPassword }}
              style={styles.rightTouchTarget}
              hitSlop={4}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={Sizing.iconMd}
                color={tokens.text.secondary}
              />
            </Pressable>
          ) : rightIcon ? (
            <View style={styles.rightIconWrapper}>{rightIcon}</View>
          ) : null}
        </View>

        {hasError ? (
          <Text
            testID={testID ? `${testID}-error` : undefined}
            accessibilityLiveRegion="polite"
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            style={styles.errorText}
          >
            {error}
          </Text>
        ) : helperText ? (
          <Text
            testID={testID ? `${testID}-helper` : undefined}
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            style={styles.helperText}
          >
            {helperText}
          </Text>
        ) : null}
      </View>
    );
  }
);

TextField.displayName = 'TextField';

const useStyles = makeStyles((tokens) => ({
  container: {
    width: '100%',
  },
  label: {
    ...Typography.label,
    color: tokens.text.secondary,
    marginBottom: Spacing.sm,
  },
  inputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: Sizing.inputHeight,
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
  },
  multilineShell: {
    minHeight: 112,
    alignItems: 'flex-start',
    paddingVertical: Spacing.md,
  },
  leftIconWrapper: {
    width: Sizing.iconMd,
    height: Sizing.iconMd,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: tokens.text.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: 0,
  },
  multilineInput: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  rightTouchTarget: {
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -Spacing.sm,
  },
  rightIconWrapper: {
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -Spacing.sm,
  },
  helperText: {
    ...Typography.caption,
    color: tokens.text.tertiary,
    marginTop: Spacing.xs,
  },
  errorText: {
    ...Typography.caption,
    color: tokens.semantic.danger,
    marginTop: Spacing.xs,
  },
}));

export default TextField;
