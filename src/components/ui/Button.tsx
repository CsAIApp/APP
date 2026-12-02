import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  loading = false,
  disabled = false,
  icon,
  rightIcon,
  fullWidth = true,
  style,
  textStyle,
  accessibilityLabel,
  accessibilityHint,
  testID,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
  const isInteractionBlocked = disabled || loading;

  const handlePress = () => {
    if (isInteractionBlocked) return;
    onPress();
  };

  const getHeight = () => {
    switch (size) {
      case 'sm':
        return Sizing.minTouchTarget;
      case 'md':
        return Sizing.buttonSecondary;
      case 'lg':
      case 'xl':
      default:
        return Sizing.buttonPrimary;
    }
  };

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      disabled={isInteractionBlocked}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{
        disabled: isInteractionBlocked,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.base,
        { minHeight: getHeight() },
        fullWidth && styles.fullWidth,
        variant === 'primary' && styles.primary,
        variant === 'primary' && pressed && !isInteractionBlocked && styles.primaryPressed,
        variant === 'secondary' && styles.secondary,
        variant === 'secondary' && pressed && !isInteractionBlocked && styles.secondaryPressed,
        variant === 'ghost' && styles.ghost,
        variant === 'ghost' && pressed && !isInteractionBlocked && styles.ghostPressed,
        isInteractionBlocked && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          testID={testID ? `${testID}-spinner` : 'button-spinner'}
          color={
            variant === 'primary'
              ? tokens.text.onAccent
              : tokens.text.primary
          }
          size="small"
        />
      ) : (
        <View style={styles.contentRow}>
          {icon ? <View style={styles.leftIcon}>{icon}</View> : null}
          <Text
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            numberOfLines={2}
            style={[
              styles.textBase,
              variant === 'primary' && styles.textPrimary,
              variant === 'secondary' && styles.textSecondary,
              variant === 'ghost' && styles.textGhost,
              isInteractionBlocked && styles.textDisabled,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {rightIcon ? <View style={styles.rightIcon}>{rightIcon}</View> : null}
        </View>
      )}
    </Pressable>
  );
};

const useStyles = makeStyles((tokens) => ({
  base: {
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  primary: {
    backgroundColor: tokens.brand.orange,
    borderWidth: 0,
  },
  primaryPressed: {
    backgroundColor: tokens.brand.orangePressed,
  },
  secondary: {
    backgroundColor: tokens.bg.surface,
    borderWidth: 1,
    borderColor: tokens.border.strong,
  },
  secondaryPressed: {
    backgroundColor: tokens.bg.elevated,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  ghostPressed: {
    backgroundColor: tokens.bg.surface,
  },
  disabled: {
    opacity: 0.5,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftIcon: {
    marginRight: Spacing.sm,
  },
  rightIcon: {
    marginLeft: Spacing.sm,
  },
  textBase: {
    ...Typography.buttonPrimary,
    textAlign: 'center',
  },
  textPrimary: {
    color: tokens.text.onAccent,
  },
  textSecondary: {
    color: tokens.text.primary,
  },
  textGhost: {
    color: tokens.text.secondary,
  },
  textDisabled: {
    opacity: 0.9,
  },
}));

export default Button;
