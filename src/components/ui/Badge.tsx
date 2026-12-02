import React from 'react';
import { ViewStyle } from 'react-native';
import { Chip, ChipTone } from './Chip';

interface BadgeProps {
  label: string;
  variant?: 'orange' | 'yellow' | 'red' | 'default' | 'skill' | 'outline' | 'category';
  style?: ViewStyle;
  onPress?: () => void;
  testID?: string;
}

export const Badge = ({
  label,
  variant = 'orange',
  style,
  onPress,
  testID,
}: BadgeProps) => {
  const mapTone = (): ChipTone => {
    switch (variant) {
      case 'outline':
      case 'skill':
      case 'default':
        return 'neutral';
      case 'yellow':
      case 'orange':
      case 'category':
      default:
        return 'accent';
    }
  };

  return (
    <Chip
      testID={testID}
      label={label}
      tone={mapTone()}
      onPress={onPress}
      style={style}
    />
  );
};

export const CategoryBadge = ({ category }: { category: string }) => {
  return <Chip label={category} tone="accent" />;
};

export default Badge;
