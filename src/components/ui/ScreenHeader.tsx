import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DesignTokens } from '../../theme/colors';
import { Spacing, Sizing } from '../../theme/spacing';
import {
  Typography,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '../../theme/typography';

export interface ScreenHeaderProps {
  title?: string;
  onBackPress?: () => void;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  showBorder?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  onBackPress,
  leftAction,
  rightAction,
  showBorder = false,
  style,
  testID,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      testID={testID}
      style={[
        styles.outer,
        { paddingTop: insets.top },
        showBorder && styles.withBorder,
        style,
      ]}
    >
      <View style={styles.bar}>
        <View style={styles.sideSlot}>
          {onBackPress ? (
            <Pressable
              testID={testID ? `${testID}-back` : 'screen-header-back'}
              onPress={onBackPress}
              accessibilityRole="button"
              accessibilityLabel="Geri dön"
              style={({ pressed }) => [
                styles.iconButton,
                pressed && styles.iconButtonPressed,
              ]}
            >
              <Ionicons
                name="chevron-back"
                size={Sizing.iconLg}
                color={DesignTokens.text.primary}
              />
            </Pressable>
          ) : (
            leftAction || null
          )}
        </View>

        <View style={styles.titleContainer}>
          {title ? (
            <Text
              testID={testID ? `${testID}-title` : 'screen-header-title'}
              allowFontScaling
              maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
              numberOfLines={1}
              style={styles.title}
            >
              {title}
            </Text>
          ) : null}
        </View>

        <View style={[styles.sideSlot, styles.rightSlot]}>
          {rightAction || null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    width: '100%',
    backgroundColor: 'transparent',
  },
  withBorder: {
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.border.subtle,
  },
  bar: {
    minHeight: Sizing.headerHeight,
    paddingHorizontal: Spacing.screenPadding,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sideSlot: {
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  rightSlot: {
    alignItems: 'flex-end',
  },
  iconButton: {
    width: Sizing.minTouchTarget,
    height: Sizing.minTouchTarget,
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -Spacing.sm,
    borderRadius: Sizing.minTouchTarget / 2,
  },
  iconButtonPressed: {
    backgroundColor: DesignTokens.bg.surface,
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
  },
  title: {
    ...Typography.bodyStrong,
    color: DesignTokens.text.primary,
    textAlign: 'center',
  },
});

export default ScreenHeader;
