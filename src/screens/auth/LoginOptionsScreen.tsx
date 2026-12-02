import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import {
  Typography,
  MAX_FONT_SIZE_MULTIPLIER,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '../../theme/typography';
import {
  AppBackground,
  ScreenHeader,
  Button,
  Divider,
} from '../../components';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export function LoginOptionsScreen({
  onBack,
  onUniversityEmail,
  onLinkedIn,
  onApple,
  onGoogle,
  onGitHub,
}: any) {
    const tokens = useTokens();
    const styles = useStyles();
  const insets = useSafeAreaInsets();

  return (
    <AppBackground intensity="auth">
      <View style={styles.screen} testID="login-options-screen">
        {onBack ? (
          <ScreenHeader onBackPress={onBack} />
        ) : null}

        <ScrollView
          contentContainerStyle={[
            styles.content,
            {
              paddingTop: onBack ? Spacing.lg : insets.top + Spacing.xxl,
              paddingBottom: Math.max(insets.bottom, Spacing.xl) + Spacing.xxl,
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroSection}>
            <Text
              maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
              style={styles.titlePrimary}
            >
              Bağlanmaya hazır mısın?
            </Text>
            <Text
              maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
              style={styles.subtitle}
            >
              Ekiplerini keşfetmek ve yeni projeler inşa etmek için tercih ettiğin giriş yöntemini seç.
            </Text>
          </View>

          <View style={styles.optionsContainer}>
            <Button
              testID="login-options-email"
              title="E-posta ile devam et"
              variant="primary"
              onPress={onUniversityEmail}
              icon={
                <Ionicons
                  name="mail-outline"
                  size={Sizing.iconMd}
                  color={tokens.text.onAccent}
                />
              }
            />

            <Button
              testID="login-options-linkedin"
              title="LinkedIn ile devam et"
              variant="secondary"
              onPress={onLinkedIn}
              icon={
                <FontAwesome5
                  name="linkedin"
                  size={Sizing.iconMd}
                  color={tokens.text.primary}
                />
              }
            />

            <Divider label="veya şunlarla devam et" />

            <View style={styles.socialGrid}>
              <Pressable
                testID="login-options-github"
                onPress={onGitHub}
                accessibilityRole="button"
                accessibilityLabel="GitHub ile devam et"
                style={({ pressed }) => [
                  styles.socialBtn,
                  pressed && styles.socialBtnPressed,
                ]}
              >
                <FontAwesome5
                  name="github"
                  size={Sizing.iconMd}
                  color={tokens.text.primary}
                />
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.socialLabel}
                >
                  GitHub
                </Text>
              </Pressable>

              <Pressable
                testID="login-options-apple"
                onPress={onApple}
                accessibilityRole="button"
                accessibilityLabel="Apple ile devam et"
                style={({ pressed }) => [
                  styles.socialBtn,
                  pressed && styles.socialBtnPressed,
                ]}
              >
                <FontAwesome5
                  name="apple"
                  size={Sizing.iconMd}
                  color={tokens.text.primary}
                />
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.socialLabel}
                >
                  Apple
                </Text>
              </Pressable>

              <Pressable
                testID="login-options-google"
                onPress={onGoogle}
                accessibilityRole="button"
                accessibilityLabel="Google ile devam et"
                style={({ pressed }) => [
                  styles.socialBtn,
                  pressed && styles.socialBtnPressed,
                ]}
              >
                <FontAwesome5
                  name="google"
                  size={Sizing.iconMd}
                  color={tokens.text.primary}
                />
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.socialLabel}
                >
                  Google
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    </AppBackground>
  );
}

const useStyles = makeStyles((tokens) => ({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing.screenPadding,
    justifyContent: 'space-between',
  },
  heroSection: {
    marginTop: Spacing.xxl,
    marginBottom: Spacing.xxxl,
  },
  titlePrimary: {
    ...Typography.headline,
    color: tokens.text.primary,
    marginBottom: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  optionsContainer: {
    gap: Spacing.md,
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  socialBtn: {
    flex: 1,
    minWidth: 96,
    minHeight: Sizing.buttonSecondary,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: tokens.border.strong,
    backgroundColor: tokens.bg.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  socialBtnPressed: {
    backgroundColor: tokens.bg.elevated,
  },
  socialLabel: {
    ...Typography.buttonSecondary,
    color: tokens.text.primary,
  },
}));

export default LoginOptionsScreen;
