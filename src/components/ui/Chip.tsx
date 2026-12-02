import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { DesignTokens } from '../../theme/colors';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';

export type ChipTone = 'neutral' | 'accent' | 'info' | 'success';

export interface ChipProps {
  label: string;
  tone?: ChipTone;
  selected?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  tone = 'neutral',
  selected = false,
  onPress,
  style,
  testID,
}) => {
  const getToneStyle = () => {
    if (selected) {
      return {
        bg: DesignTokens.brand.orange,
        border: DesignTokens.brand.orange,
        text: DesignTokens.text.onAccent,
      };
    }
    if (tone === 'accent') {
      return {
        bg: DesignTokens.brand.orangeMuted,
        border: DesignTokens.brand.orange,
        text: DesignTokens.brand.orange,
      };
    }
    if (tone === 'info') {
      return {
        bg: DesignTokens.brand.blueMuted,
        border: DesignTokens.brand.blue,
        text: DesignTokens.text.primary,
      };
    }
    if (tone === 'success') {
      return {
        bg: DesignTokens.status.successBg,
        border: DesignTokens.semantic.success,
        text: DesignTokens.semantic.success,
      };
    }
    return {
      bg: DesignTokens.bg.surface,
      border: DesignTokens.border.subtle,
      text: DesignTokens.text.secondary,
    };
  };

  const palette = getToneStyle();

  const content = (
    <View
      testID={onPress ? undefined : testID}
      style={[
        styles.chip,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
        },
        style,
      ]}
    >
      <Text
        allowFontScaling
        maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
        numberOfLines={1}
        style={[styles.text, { color: palette.text }]}
      >
        {label}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected }}
        style={styles.touchTarget}
      >
        {content}
      </Pressable>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  touchTarget: {
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
  },
  chip: {
    minHeight: Sizing.chipHeight, // 44dp minimum height
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  text: {
    ...Typography.chip, // 15dp, weight 500
  },
});

export default Chip;
