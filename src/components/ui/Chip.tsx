import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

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
    const tokens = useTokens();
    const styles = useStyles();
  const getToneStyle = () => {
    if (selected) {
      return {
        bg: tokens.brand.orange,
        border: tokens.brand.orange,
        text: tokens.text.onAccent,
      };
    }
    if (tone === 'accent') {
      return {
        bg: tokens.brand.orangeMuted,
        border: tokens.brand.orange,
        text: tokens.brand.orange,
      };
    }
    if (tone === 'info') {
      return {
        bg: tokens.brand.blueMuted,
        border: tokens.brand.blue,
        text: tokens.text.primary,
      };
    }
    if (tone === 'success') {
      return {
        bg: tokens.status.successBg,
        border: tokens.semantic.success,
        text: tokens.semantic.success,
      };
    }
    return {
      bg: tokens.bg.surface,
      border: tokens.border.subtle,
      text: tokens.text.secondary,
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

const useStyles = makeStyles((tokens) => ({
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
}));

export default Chip;
