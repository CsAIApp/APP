import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Spacing, Sizing } from '../../theme/spacing';
import {
  Typography,
  MAX_FONT_SIZE_MULTIPLIER,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '../../theme/typography';
import { makeStyles } from '@/theme/makeStyles';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
  variant?: 'label' | 'title';
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  variant = 'label',
  style,
  testID,
}) => {
    const styles = useStyles();
  return (
    <View testID={testID} style={[styles.container, style]}>
      <View style={styles.textColumn}>
        <Text
          allowFontScaling
          maxFontSizeMultiplier={
            variant === 'title'
              ? MAX_HEADING_FONT_SIZE_MULTIPLIER
              : MAX_FONT_SIZE_MULTIPLIER
          }
          style={variant === 'title' ? styles.titleText : styles.labelText}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text
            allowFontScaling
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            style={styles.subtitleText}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={styles.actionTouch}
        >
          <Text
            allowFontScaling
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            style={styles.actionText}
          >
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const useStyles = makeStyles((tokens) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  textColumn: {
    flex: 1,
  },
  labelText: {
    ...Typography.label,
    color: tokens.text.secondary,
  },
  titleText: {
    ...Typography.title,
    color: tokens.text.primary,
  },
  subtitleText: {
    ...Typography.caption,
    color: tokens.text.secondary,
    marginTop: Spacing.xs,
  },
  actionTouch: {
    minHeight: Sizing.minTouchTarget,
    minWidth: Sizing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingLeft: Spacing.md,
  },
  actionText: {
    ...Typography.label,
    color: tokens.brand.orange,
  },
}));

export default SectionHeader;
