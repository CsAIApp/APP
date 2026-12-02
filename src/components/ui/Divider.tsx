import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { DesignTokens } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';

export interface DividerProps {
  label?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const Divider: React.FC<DividerProps> = ({ label, style, testID }) => {
  if (!label) {
    return <View testID={testID} style={[styles.lineOnly, style]} />;
  }

  return (
    <View testID={testID} style={[styles.container, style]}>
      <View style={styles.line} />
      <Text
        maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
        style={styles.label}
      >
        {label}
      </Text>
      <View style={styles.line} />
    </View>
  );
};

const styles = StyleSheet.create({
  lineOnly: {
    height: 1,
    width: '100%',
    backgroundColor: DesignTokens.border.subtle,
    marginVertical: Spacing.lg,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: Spacing.xl,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: DesignTokens.border.subtle,
  },
  label: {
    ...Typography.caption,
    color: DesignTokens.text.secondary,
    marginHorizontal: Spacing.md,
  },
});

export default Divider;
