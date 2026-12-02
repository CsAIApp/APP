import React from 'react';
import { StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Button } from './Button';

interface GlassButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
}

export function GlassButton({
  title,
  onPress,
  variant = 'primary',
  style,
  textStyle,
  disabled = false,
  loading = false,
  testID,
}: GlassButtonProps) {
  return (
    <Button
      testID={testID}
      title={title}
      onPress={onPress}
      variant={variant}
      disabled={disabled}
      loading={loading}
      style={style}
      textStyle={textStyle}
    />
  );
}

export default GlassButton;
