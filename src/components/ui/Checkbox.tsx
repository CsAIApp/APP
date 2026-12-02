import React from 'react';
import {
  Pressable,
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export interface CheckboxProps {
  checked: boolean;
  onChange: (nextChecked: boolean) => void;
  label?: React.ReactNode;
  error?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  error,
  disabled = false,
  accessibilityLabel,
  style,
  testID,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
  const handleToggle = () => {
    if (disabled) return;
    onChange(!checked);
  };

  return (
    <View style={[styles.wrapper, style]}>
      <View style={styles.row}>
        <Pressable
          testID={testID}
          onPress={handleToggle}
          disabled={disabled}
          accessibilityRole="checkbox"
          accessibilityLabel={
            accessibilityLabel ||
            (typeof label === 'string' ? label : 'Onay kutusu')
          }
          accessibilityState={{ checked, disabled }}
          style={styles.touchTarget}
        >
          <View
            style={[
              styles.box,
              checked ? styles.boxChecked : styles.boxUnchecked,
              Boolean(error) && !checked && styles.boxError,
            ]}
          >
            {checked ? (
              <Ionicons
                name="checkmark"
                size={16}
                color={tokens.text.onAccent}
              />
            ) : null}
          </View>
        </Pressable>

        {label ? (
          <View style={styles.labelContainer}>
            {typeof label === 'string' ? (
              <Pressable onPress={handleToggle} disabled={disabled}>
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.labelText}
                >
                  {label}
                </Text>
              </Pressable>
            ) : (
              label
            )}
          </View>
        ) : null}
      </View>

      {error ? (
        <Text
          testID={testID ? `${testID}-error` : 'checkbox-error'}
          accessibilityLiveRegion="polite"
          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
          style={styles.errorText}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
};

const useStyles = makeStyles((tokens) => ({
  wrapper: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: Sizing.minTouchTarget,
  },
  touchTarget: {
    width: Sizing.minTouchTarget,
    height: Sizing.minTouchTarget,
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -Spacing.md,
  },
  box: {
    width: Sizing.checkboxBox,
    height: Sizing.checkboxBox,
    borderRadius: Radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  boxUnchecked: {
    backgroundColor: tokens.bg.surface,
    borderColor: tokens.border.strong,
  },
  boxChecked: {
    backgroundColor: tokens.brand.orange,
    borderColor: tokens.brand.orange,
  },
  boxError: {
    borderColor: tokens.semantic.warning,
  },
  labelContainer: {
    flex: 1,
    paddingVertical: Spacing.sm,
  },
  labelText: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  errorText: {
    ...Typography.caption,
    color: tokens.semantic.warning,
    marginTop: Spacing.xs,
    paddingLeft: Spacing.xs,
  },
}));

export default Checkbox;
