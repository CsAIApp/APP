import React from 'react';
import { View, StyleSheet } from 'react-native';
import { DesignTokens } from '../../theme/colors';
import { Spacing, Radius } from '../../theme/spacing';

/**
 * Static SkeletonCard (No shimmer, no pulse, no gradient).
 * Used only if network/data is delayed.
 */
export const SkeletonCard: React.FC<{ testID?: string }> = ({ testID }) => {
  return (
    <View testID={testID || 'skeleton-card'} style={styles.container}>
      <View style={styles.badgeRow}>
        <View style={styles.badgeBlock} />
        <View style={styles.typeBlock} />
      </View>
      <View style={styles.titleLine} />
      <View style={styles.tagsRow}>
        <View style={styles.tagBlock} />
        <View style={styles.tagBlock} />
        <View style={styles.tagBlockShort} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: DesignTokens.bg.surface,
    borderWidth: 1,
    borderColor: DesignTokens.border.subtle,
    borderRadius: Radius.card,
    padding: Spacing.cardPadding,
    marginBottom: Spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  badgeBlock: {
    width: 72,
    height: 24,
    borderRadius: Radius.chip,
    backgroundColor: DesignTokens.bg.elevated,
  },
  typeBlock: {
    width: 96,
    height: 24,
    borderRadius: Radius.chip,
    backgroundColor: DesignTokens.bg.elevated,
  },
  titleLine: {
    width: '75%',
    height: 24,
    borderRadius: Radius.chip,
    backgroundColor: DesignTokens.bg.elevated,
    marginBottom: Spacing.lg,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  tagBlock: {
    width: 76,
    height: 32,
    borderRadius: Radius.chip,
    backgroundColor: DesignTokens.bg.elevated,
  },
  tagBlockShort: {
    width: 48,
    height: 32,
    borderRadius: Radius.chip,
    backgroundColor: DesignTokens.bg.elevated,
  },
});

export default SkeletonCard;
