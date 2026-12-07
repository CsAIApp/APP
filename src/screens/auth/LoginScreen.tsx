import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import {
  Typography,
  MAX_FONT_SIZE_MULTIPLIER,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '../../theme/typography';
import {
  AppBackground,
  ScreenHeader,
  TextField,
  Button,
  Divider,
} from '../../components';
import { validateEmail, validatePassword } from '../../utils/validation';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export function LoginScreen({
  onBack,
  onLogin,
  onRegister,
  onGoogle,
  onLinkedIn,
  onApple,
  onGitHub,
}: any) {
    const tokens = useTokens();
    const styles = useStyles();
  const insets = useSafeAreaInsets();
  const passwordRef = useRef<TextInput>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleLogin = () => {
    if (loading) return;
    const emailRes = validateEmail(email);
    const passRes = validatePassword(password);

    setErrors({
      email: emailRes.error,
      password: passRes.error,
    });

    if (!emailRes.valid || !passRes.valid) {
      return;
    }

    onLogin?.(emailRes.sanitizedValue, password);
  };

  return (
    <AppBackground intensity="auth">
      <View style={styles.screen} testID="login-screen">
        <ScreenHeader
          testID="login-header"
          title="Giriş yap"
          onBackPress={onBack}
        />

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: Math.max(insets.bottom, Spacing.xl) + Spacing.xxl },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.introSection}>
              <Text
                maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
                style={styles.title}
              >
                Tekrar hoş geldin
              </Text>
              <Text
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                style={styles.subtitle}
              >
                Projelerinin ve ekibinin kalbine kaldığın yerden dön.
              </Text>
            </View>

            <View style={styles.formContainer}>
              <TextField
                testID="login-email-input"
                label="E-posta"
                placeholder="ornek@mail.com"
                leftIconName="mail-outline"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                value={email}
                onChangeText={(val) => {
                  setEmail(val);
                  if (errors.email) {
                    setErrors((prev) => ({
                      ...prev,
                      email: validateEmail(val).error,
                    }));
                  }
                }}
                onSubmitEditing={() => passwordRef.current?.focus()}
                error={errors.email}
              />

              <TextField
                ref={passwordRef}
                testID="login-password-input"
                label="Şifre"
                placeholder="Şifrenizi girin"
                leftIconName="lock-closed-outline"
                isPassword
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="password"
                textContentType="password"
                returnKeyType="done"
                value={password}
                onChangeText={(val) => {
                  setPassword(val);
                  if (errors.password) {
                    setErrors((prev) => ({
                      ...prev,
                      password: validatePassword(val).error,
                    }));
                  }
                }}
                onSubmitEditing={handleLogin}
                error={errors.password}
              />

              <Button
                testID="login-submit-button"
                title="E-posta ile giriş yap"
                variant="primary"
                loading={loading}
                onPress={handleLogin}
                style={styles.submitBtn}
              />

              <Divider label="veya şunlarla devam et" />

              <View style={styles.socialGrid}>
                <Pressable
                  testID="login-social-github"
                  onPress={onGitHub}
                  accessibilityRole="button"
                  accessibilityLabel="GitHub ile giriş yap"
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
                  testID="login-social-google"
                  onPress={onGoogle}
                  accessibilityRole="button"
                  accessibilityLabel="Google ile giriş yap"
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

                <Pressable
                  testID="login-social-linkedin"
                  onPress={onLinkedIn}
                  accessibilityRole="button"
                  accessibilityLabel="LinkedIn ile giriş yap"
                  style={({ pressed }) => [
                    styles.socialBtn,
                    pressed && styles.socialBtnPressed,
                  ]}
                >
                  <FontAwesome5
                    name="linkedin"
                    size={Sizing.iconMd}
                    color={tokens.text.primary}
                  />
                  <Text
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={styles.socialLabel}
                  >
                    LinkedIn
                  </Text>
                </Pressable>

                <Pressable
                  testID="login-social-apple"
                  onPress={onApple}
                  accessibilityRole="button"
                  accessibilityLabel="Apple ile giriş yap"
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
              </View>

              <View style={styles.registerRow}>
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.registerPrompt}
                >
                  Henüz hesabın yok mu?
                </Text>
                <Pressable
                  onPress={onRegister}
                  accessibilityRole="button"
                  accessibilityLabel="Kayıt ol"
                  style={styles.registerLinkTouch}
                >
                  <Text
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={styles.registerLink}
                  >
                    Kayıt ol
                  </Text>
                </Pressable>
              </View>

              <Pressable
                style={styles.adminLoginContainer}
                accessibilityRole="button"
                accessibilityLabel="Sistem yöneticisi girişi"
                onPress={() => {
                  setEmail('admin@teamlink.com');
                  setPassword('admin123');
                  setErrors({});
                }}
              >
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.adminLoginText}
                >
                  Sistem yöneticisi girişi
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </AppBackground>
  );
}

const useStyles = makeStyles((tokens) => ({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.screenPadding,
    paddingTop: Spacing.lg,
  },
  introSection: {
    marginBottom: Spacing.sectionGap,
  },
  title: {
    ...Typography.headline,
    color: tokens.text.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  formContainer: {
    gap: Spacing.lg,
  },
  submitBtn: {
    marginTop: Spacing.sm,
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  socialBtn: {
    flexGrow: 1,
    flexBasis: '46%',
    minHeight: Sizing.buttonSecondary,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: tokens.border.strong,
    backgroundColor: tokens.bg.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  socialBtnPressed: {
    backgroundColor: tokens.bg.elevated,
  },
  socialLabel: {
    ...Typography.buttonSecondary,
    color: tokens.text.primary,
  },
  registerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl,
    gap: Spacing.xs,
  },
  registerPrompt: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  registerLinkTouch: {
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xs,
  },
  registerLink: {
    ...Typography.bodyStrong,
    color: tokens.brand.orange,
  },
  adminLoginContainer: {
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
  adminLoginText: {
    ...Typography.caption,
    color: tokens.text.tertiary,
  },
}));

export default LoginScreen;
