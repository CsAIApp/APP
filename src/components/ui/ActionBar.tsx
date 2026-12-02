import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DesignTokens } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';

export interface ActionBarProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  children,
  style,
  testID,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      testID={testID}
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, Spacing.lg) },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: DesignTokens.bg.base,
    borderTopWidth: 1,
    borderTopColor: DesignTokens.border.subtle,
    paddingHorizontal: Spacing.screenPadding,
    paddingTop: Spacing.lg,
  },
});

export default ActionBar;
