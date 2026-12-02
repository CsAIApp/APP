import React from 'react';
import {
  Modal,
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import {
  Typography,
  ComparisonFontFamilies,
  MAX_FONT_SIZE_MULTIPLIER,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '../../theme/typography';
import { ProjectCard, Project } from '../cards/ProjectCard';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export const TURKISH_GLYPH_TEST_STRING = 'Ağ Şİ Çö Üı İiIı ğüşiöç';
export const TURKISH_GLYPH_TEST = TURKISH_GLYPH_TEST_STRING;

const SAMPLE_COMPARISON_PROJECT: Project = {
  id: 'font-preview-1',
  name: 'Kampüs Etkinlik ve Mikro Proje Ağı',
  category: 'Mobil',
  projectType: 'individual',
  stack: ['React Native', 'TypeScript', 'PostgreSQL', 'FastAPI', 'Docker'],
};

export interface FontComparisonModalProps {
  visible: boolean;
  onClose: () => void;
}

/**
 * Temporary Development View:
 * Renders the exact same Pano ProjectCard + Turkish glyph test ("Ağ Şİ Çö Üı İiIı ğüşiöç")
 * in Manrope, Plus Jakarta Sans, and Inter side-by-side / stacked for screenshot comparison.
 */
export const FontComparisonModal: React.FC<FontComparisonModalProps> = ({
  visible,
  onClose,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
  const families = [
    {
      key: 'manrope',
      label: '1. Manrope (Varsayılan - 400 / 500 / 700)',
      fonts: ComparisonFontFamilies.manrope,
    },
    {
      key: 'jakarta',
      label: '2. Plus Jakarta Sans (400 / 500 / 700)',
      fonts: ComparisonFontFamilies.jakarta,
    },
    {
      key: 'inter',
      label: '3. Inter (400 / 500 / 700)',
      fonts: ComparisonFontFamilies.inter,
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop} testID="font-comparison-modal">
        <View style={styles.panel}>
          <View style={styles.header}>
            <Text
              allowFontScaling
              maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
              style={styles.headerTitle}
            >
              Font Karşılaştırma & Türkçe Glif Testi
            </Text>
            <Pressable
              testID="font-comparison-close"
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Kapat"
              style={styles.closeBtn}
            >
              <Ionicons
                name="close"
                size={Sizing.iconLg}
                color={tokens.text.primary}
              />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {families.map((item) => (
              <View
                key={item.key}
                testID={`font-sample-${item.key}`}
                style={styles.sampleSection}
              >
                <Text
                  allowFontScaling
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={[styles.familyLabel, { fontFamily: item.fonts.bold }]}
                >
                  {item.label}
                </Text>

                {/* Turkish Character Verification across all 3 weights */}
                <View style={styles.glyphBox}>
                  <Text
                    allowFontScaling
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={[
                      styles.glyphLine,
                      { fontFamily: item.fonts.regular, fontWeight: '400' },
                    ]}
                  >
                    400: {TURKISH_GLYPH_TEST_STRING}
                  </Text>
                  <Text
                    allowFontScaling
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={[
                      styles.glyphLine,
                      { fontFamily: item.fonts.medium, fontWeight: '500' },
                    ]}
                  >
                    500: {TURKISH_GLYPH_TEST_STRING}
                  </Text>
                  <Text
                    allowFontScaling
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={[
                      styles.glyphLine,
                      { fontFamily: item.fonts.bold, fontWeight: '700' },
                    ]}
                  >
                    700: {TURKISH_GLYPH_TEST_STRING}
                  </Text>
                </View>

                <ProjectCard
                  project={SAMPLE_COMPARISON_PROJECT}
                  fontFamilyOverride={item.fonts}
                />
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const useStyles = makeStyles((tokens) => ({
  backdrop: {
    flex: 1,
    backgroundColor: tokens.bg.overlay,
    justifyContent: 'center',
    padding: Spacing.screenPadding,
  },
  panel: {
    maxHeight: '90%',
    backgroundColor: tokens.bg.base,
    borderRadius: Radius.panel,
    borderWidth: 1,
    borderColor: tokens.border.strong,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.screenPadding,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: tokens.border.subtle,
    backgroundColor: tokens.bg.surface,
  },
  headerTitle: {
    ...Typography.bodyStrong,
    color: tokens.text.primary,
    flex: 1,
  },
  closeBtn: {
    width: Sizing.minTouchTarget,
    height: Sizing.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -Spacing.sm,
  },
  scrollContent: {
    padding: Spacing.screenPadding,
    gap: Spacing.xxl,
  },
  sampleSection: {
    gap: Spacing.sm,
  },
  familyLabel: {
    ...Typography.label,
    color: tokens.brand.orange,
  },
  glyphBox: {
    backgroundColor: tokens.bg.surface,
    borderRadius: Radius.chip,
    borderWidth: 1,
    borderColor: tokens.border.subtle,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  glyphLine: {
    ...Typography.body,
    color: tokens.text.primary,
  },
}));

export default FontComparisonModal;
