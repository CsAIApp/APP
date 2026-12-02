import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing } from '../../theme/spacing';
import { makeStyles } from '@/theme/makeStyles';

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
    const styles = useStyles();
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

const useStyles = makeStyles((tokens) => ({
  container: {
    backgroundColor: tokens.bg.base,
    borderTopWidth: 1,
    borderTopColor: tokens.border.subtle,
    paddingHorizontal: Spacing.screenPadding,
    paddingTop: Spacing.lg,
  },
}));

export default ActionBar;
