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
import { DesignTokens } from '../../theme/colors';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import {
  Typography,
  MAX_FONT_SIZE_MULTIPLIER,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '../../theme/typography';

export interface Project {
  id: string;
  name?: string;
  title?: string;
  category?: string;
  projectType?: 'company' | 'individual' | 'corporate' | string;
  stack?: string[];
  skills?: string[];
  technologies?: string[];
  isPrivate?: boolean;
  // Optional fields kept on type for detail screen compatibility (never rendered on card)
  description?: string;
  duration?: string;
  postedAt?: string;
  teamSize?: number;
  teamCapacity?: number;
  owner?: any;
  roles?: any[];
  isRemote?: boolean;
  image?: string;
  applicationsCount?: number;
}

export interface ProjectCardProps {
  project: Project;
  onPress?: (project: Project) => void;
  variant?: 'horizontal' | 'vertical' | 'default' | 'compact' | 'featured';
  fontFamilyOverride?: {
    regular: string;
    medium: string;
    bold: string;
  };
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const MAX_VISIBLE_TAGS = 3;

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onPress,
  variant = 'vertical',
  fontFamilyOverride,
  style,
  testID,
}) => {
  const displayTitle = (project.name || project.title || '').trim();
  const displayCategory = (project.category || '').trim();

  const resolveProjectTypeLabel = (): string | null => {
    if (!project.projectType) return null;
    if (project.projectType === 'company' || project.projectType === 'corporate') {
      return 'Şirket';
    }
    if (project.projectType === 'individual') {
      return 'Bireysel';
    }
    return null;
  };

  const typeLabel = resolveProjectTypeLabel();
  const isCompany =
    project.projectType === 'company' || project.projectType === 'corporate';

  const rawTechList =
    project.stack || project.skills || project.technologies || [];
  const cleanTechList = rawTechList
    .map((t) => (typeof t === 'string' ? t.trim() : ''))
    .filter(Boolean);

  const visibleTechs = cleanTechList.slice(0, MAX_VISIBLE_TAGS);
  const overflowCount =
    cleanTechList.length > MAX_VISIBLE_TAGS
      ? cleanTechList.length - MAX_VISIBLE_TAGS
      : 0;

  const isHorizontal = variant === 'horizontal';
  const baseTestId = testID || `project-card-${project.id}`;

  return (
    <Pressable
      testID={baseTestId}
      onPress={() => onPress?.(project)}
      accessibilityRole="button"
      accessibilityLabel={displayTitle}
      style={({ pressed }) => [
        styles.card,
        isHorizontal && styles.cardHorizontal,
        pressed && styles.cardPressed,
        style,
      ]}
    >
      {/* Top Meta Row: Category & Project Type (only rendered if data exists) */}
      {(displayCategory || typeLabel || project.isPrivate) ? (
        <View style={styles.metaRow}>
          {displayCategory ? (
            <View
              testID={`${baseTestId}-category`}
              style={styles.categoryBadge}
            >
              <Text
                allowFontScaling
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                numberOfLines={1}
                style={[
                  styles.categoryText,
                  fontFamilyOverride && { fontFamily: fontFamilyOverride.medium },
                ]}
              >
                {displayCategory}
              </Text>
            </View>
          ) : (
            <View />
          )}

          {project.isPrivate ? (
            <View style={styles.privateBadge}>
              <Ionicons
                name="lock-closed-outline"
                size={Sizing.iconSm}
                color={DesignTokens.text.secondary}
              />
              <Text
                allowFontScaling
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                style={[
                  styles.typeText,
                  { color: DesignTokens.text.secondary },
                  fontFamilyOverride && { fontFamily: fontFamilyOverride.medium },
                ]}
              >
                Gizli
              </Text>
            </View>
          ) : typeLabel ? (
            <View
              testID={`${baseTestId}-type`}
              style={[
                styles.typeBadge,
                isCompany ? styles.typeBadgeCompany : styles.typeBadgeIndividual,
              ]}
            >
              <Text
                allowFontScaling
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                numberOfLines={1}
                style={[
                  styles.typeText,
                  {
                    color: isCompany
                      ? DesignTokens.brand.orange
                      : DesignTokens.text.secondary,
                  },
                  fontFamilyOverride && { fontFamily: fontFamilyOverride.medium },
                ]}
              >
                {typeLabel}
              </Text>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* Project Title: max 2 lines, cardTitle (20dp) */}
      {displayTitle ? (
        <Text
          testID={`${baseTestId}-title`}
          allowFontScaling
          maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
          numberOfLines={2}
          ellipsizeMode="tail"
          style={[
            styles.title,
            fontFamilyOverride && { fontFamily: fontFamilyOverride.bold },
          ]}
        >
          {displayTitle}
        </Text>
      ) : null}

      {/* Tech Stack Tags: max 3 tags + "+N" overflow badge */}
      {!project.isPrivate && visibleTechs.length > 0 ? (
        <View
          testID={`${baseTestId}-tags`}
          style={styles.tagsRow}
        >
          {visibleTechs.map((tech) => (
            <View key={tech} style={styles.techTag}>
              <Text
                allowFontScaling
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                numberOfLines={1}
                style={[
                  styles.techTagText,
                  fontFamilyOverride && { fontFamily: fontFamilyOverride.medium },
                ]}
              >
                {tech}
              </Text>
            </View>
          ))}

          {overflowCount > 0 ? (
            <View
              testID={`${baseTestId}-tag-overflow`}
              style={styles.overflowTag}
            >
              <Text
                allowFontScaling
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                numberOfLines={1}
                style={[
                  styles.overflowTagText,
                  fontFamilyOverride && { fontFamily: fontFamilyOverride.medium },
                ]}
              >
                +{overflowCount}
              </Text>
            </View>
          ) : null}
        </View>
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: DesignTokens.bg.surface,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: DesignTokens.border.subtle,
    padding: Spacing.cardPadding,
    minHeight: Sizing.minTouchTarget,
  },
  cardHorizontal: {
    width: 280,
  },
  cardPressed: {
    backgroundColor: DesignTokens.bg.elevated,
    borderColor: DesignTokens.border.strong,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  categoryBadge: {
    backgroundColor: DesignTokens.bg.base,
    borderRadius: Radius.chip,
    borderWidth: 1,
    borderColor: DesignTokens.border.subtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  categoryText: {
    ...Typography.label, // 14dp (>= 14dp rule for tag/chip)
    color: DesignTokens.text.secondary,
  },
  typeBadge: {
    borderRadius: Radius.chip,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  typeBadgeCompany: {
    backgroundColor: DesignTokens.brand.orangeMuted,
    borderColor: DesignTokens.brand.orange,
  },
  typeBadgeIndividual: {
    backgroundColor: DesignTokens.bg.elevated,
    borderColor: DesignTokens.border.subtle,
  },
  privateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: DesignTokens.bg.base,
    borderRadius: Radius.chip,
    borderWidth: 1,
    borderColor: DesignTokens.border.subtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  typeText: {
    ...Typography.label, // 14dp
  },
  title: {
    ...Typography.cardTitle, // 20dp
    color: DesignTokens.text.primary,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.lg,
  },
  techTag: {
    backgroundColor: DesignTokens.bg.base,
    borderRadius: Radius.chip,
    borderWidth: 1,
    borderColor: DesignTokens.border.subtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  techTagText: {
    ...Typography.label, // 14dp
    color: DesignTokens.text.secondary,
  },
  overflowTag: {
    backgroundColor: DesignTokens.brand.orangeMuted,
    borderRadius: Radius.chip,
    borderWidth: 1,
    borderColor: DesignTokens.brand.orange,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  overflowTagText: {
    ...Typography.label, // 14dp
    color: DesignTokens.brand.orange,
  },
});

export default ProjectCard;
