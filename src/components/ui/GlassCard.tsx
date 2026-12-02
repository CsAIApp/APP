import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { DesignTokens } from '../../theme/colors';
import { Spacing, Radius } from '../../theme/spacing';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  testID?: string;
}

export function GlassCard({
  children,
  style,
  padding = 'md',
  testID,
}: GlassCardProps) {
  const paddingValue = {
    none: 0,
    sm: Spacing.md,
    md: Spacing.cardPadding,
    lg: Spacing.xxl,
  }[padding];

  return (
    <View
      testID={testID}
      style={[styles.container, { padding: paddingValue }, style]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: DesignTokens.bg.surface,
    borderWidth: 1,
    borderColor: DesignTokens.border.subtle,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
});

export default GlassCard;
