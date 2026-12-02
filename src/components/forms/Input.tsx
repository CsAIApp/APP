import React, { forwardRef } from 'react';
import { TextInput, TextInputProps, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TextField } from '../ui/TextField';

type InputVariant = 'default' | 'filled' | 'underline';
type InputType = 'text' | 'email' | 'password' | 'search' | 'multiline';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  hint?: string;
  error?: string;
  variant?: InputVariant;
  type?: InputType;
  leftIcon?: React.ReactNode | keyof typeof Ionicons.glyphMap;
  leftIconName?: keyof typeof Ionicons.glyphMap;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: ViewStyle;
  testID?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      helperText,
      hint,
      error,
      type = 'text',
      leftIcon,
      leftIconName,
      rightIcon,
      containerStyle,
      inputStyle,
      testID,
      ...textInputProps
    },
    ref
  ) => {
    const isStringLeftIcon = typeof leftIcon === 'string';
    const resolvedIconName: keyof typeof Ionicons.glyphMap | undefined =
      leftIconName ||
      (isStringLeftIcon
        ? (leftIcon as keyof typeof Ionicons.glyphMap)
        : type === 'email'
        ? 'mail-outline'
        : type === 'password'
        ? 'lock-closed-outline'
        : type === 'search'
        ? 'search-outline'
        : undefined);

    const getKeyboardType = (): TextInputProps['keyboardType'] => {
      if (textInputProps.keyboardType) return textInputProps.keyboardType;
      if (type === 'email') return 'email-address';
      return 'default';
    };

    return (
      <TextField
        ref={ref}
        testID={testID}
        label={label}
        helperText={helperText || hint}
        error={error}
        leftIcon={isStringLeftIcon ? undefined : leftIcon}
        leftIconName={resolvedIconName}
        rightIcon={rightIcon}
        isPassword={type === 'password' || Boolean(textInputProps.secureTextEntry)}
        keyboardType={getKeyboardType()}
        autoCapitalize={
          textInputProps.autoCapitalize ||
          (type === 'email' || type === 'password' ? 'none' : 'sentences')
        }
        multiline={type === 'multiline' || textInputProps.multiline}
        containerStyle={containerStyle}
        inputStyle={inputStyle}
        {...textInputProps}
      />
    );
  }
);

Input.displayName = 'Input';

export default Input;
