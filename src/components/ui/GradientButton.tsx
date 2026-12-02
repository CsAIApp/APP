import React from 'react';
import { StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Button, ButtonSize } from './Button';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'electric';
export type { ButtonSize };

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  loading = false,
  icon,
  rightIcon,
  fullWidth = true,
  style,
  textStyle,
  testID,
}) => {
  const mappedVariant =
    variant === 'outline' || variant === 'secondary'
      ? 'secondary'
      : variant === 'ghost'
      ? 'ghost'
      : 'primary';

  return (
    <Button
      testID={testID}
      title={title}
      onPress={onPress}
      variant={mappedVariant}
      size={size}
      disabled={disabled}
      loading={loading}
      icon={icon}
      rightIcon={rightIcon}
      fullWidth={fullWidth}
      style={style}
      textStyle={textStyle}
    />
  );
};

export default GradientButton;
