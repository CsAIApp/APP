import React from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Spacing, Radius } from '../../theme/spacing';
import { makeStyles } from '@/theme/makeStyles';

export interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  testID?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  style,
  contentStyle,
  accessibilityLabel,
  testID,
}) => {
    const styles = useStyles();
  if (onPress) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
          style,
        ]}
      >
        <View style={[styles.content, contentStyle]}>{children}</View>
      </Pressable>
    );
  }

  return (
    <View testID={testID} style={[styles.card, style]}>
      <View style={[styles.content, contentStyle]}>{children}</View>
    </View>
  );
};

const useStyles = makeStyles((tokens) => ({
  card: {
    backgroundColor: tokens.bg.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: tokens.border.subtle,
    overflow: 'hidden',
  },
  cardPressed: {
    backgroundColor: tokens.bg.elevated,
    borderColor: tokens.border.strong,
  },
  content: {
    padding: Spacing.cardPadding,
  },
}));

export default Card;
