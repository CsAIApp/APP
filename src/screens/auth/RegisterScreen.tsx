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
  AccessibilityInfo,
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
  Checkbox,
  Button,
  Divider,
  LegalModal,
  LegalDocType,
} from '../../components';
import {
  validateFullName,
  validateEmail,
  validateUniversityDepartment,
  validateNewPassword,
  validateTermsAccepted,
} from '../../utils/validation';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export type SocialProvider = 'github' | 'google' | 'linkedin' | 'apple';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  university: string;
  acceptedTerms: boolean;
  termsAcceptedAt: string;
  termsVersion: string;
}

export interface RegisterScreenProps {
  onBack?: () => void;
  onRegister: (data: RegisterPayload) => void | Promise<void>;
  onLogin?: () => void;
  onTerms?: () => void;
  onPrivacy?: () => void;
  onGitHub?: (meta: { acceptedTerms: true; termsAcceptedAt: string; termsVersion: string }) => void;
  onGoogle?: (meta: { acceptedTerms: true; termsAcceptedAt: string; termsVersion: string }) => void;
  onLinkedIn?: (meta: { acceptedTerms: true; termsAcceptedAt: string; termsVersion: string }) => void;
  onApple?: (meta: { acceptedTerms: true; termsAcceptedAt: string; termsVersion: string }) => void;
  onSocialRegister?: (
    provider: SocialProvider,
    meta: { acceptedTerms: true; termsAcceptedAt: string; termsVersion: string }
  ) => void;
}

const TERMS_VERSION = '2026.1';

export function RegisterScreen({
  onBack,
  onRegister,
  onLogin,
  onTerms,
  onPrivacy,
  onGitHub,
  onGoogle,
  onLinkedIn,
  onApple,
  onSocialRegister,
}: RegisterScreenProps) {
    const tokens = useTokens();
    const styles = useStyles();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  const nameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const universityRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [university, setUniversity] = useState('');
  const [password, setPassword] = useState('');

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [termsAcceptedAt, setTermsAcceptedAt] = useState<string | null>(null);

  const [touched, setTouched] = useState<{
    name?: boolean;
    email?: boolean;
    university?: boolean;
    password?: boolean;
  }>({});

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    university?: string;
    password?: string;
    terms?: string;
  }>({});

  const [isLoading, setIsLoading] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const handleToggleTerms = (nextChecked: boolean) => {
    setAcceptedTerms(nextChecked);
    if (nextChecked) {
      setTermsAcceptedAt(new Date().toISOString());
      setErrors((prev) => ({ ...prev, terms: undefined }));
    } else {
      setTermsAcceptedAt(null);
    }
  };

  const announceError = (message: string) => {
    try {
      AccessibilityInfo.announceForAccessibility?.(message);
    } catch {
      // No-op in environments without native accessibility bridge
    }
  };

  const triggerTermsGateWarning = () => {
    const res = validateTermsAccepted(false);
    const warningMsg = res.error || 'Devam etmek için koşulları onaylaman gerekiyor';
    setErrors((prev) => ({ ...prev, terms: warningMsg }));
    announceError(warningMsg);
    scrollRef.current?.scrollToEnd?.({ animated: true });
  };

  const handleFieldBlur = (field: 'name' | 'email' | 'university' | 'password') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === 'name') {
      const r = validateFullName(name);
      setErrors((prev) => ({ ...prev, name: r.error }));
    } else if (field === 'email') {
      const r = validateEmail(email);
      setErrors((prev) => ({ ...prev, email: r.error }));
    } else if (field === 'university') {
      const r = validateUniversityDepartment(university);
      setErrors((prev) => ({ ...prev, university: r.error }));
    } else if (field === 'password') {
      const r = validateNewPassword(password);
      setErrors((prev) => ({ ...prev, password: r.error }));
    }
  };

  const handleRegister = async () => {
    if (isLoading) return;

    const nameRes = validateFullName(name);
    const emailRes = validateEmail(email);
    const uniRes = validateUniversityDepartment(university);
    const passRes = validateNewPassword(password);
    const termsRes = validateTermsAccepted(acceptedTerms);

    setTouched({
      name: true,
      email: true,
      university: true,
      password: true,
    });

    setErrors({
      name: nameRes.error,
      email: emailRes.error,
      university: uniRes.error,
      password: passRes.error,
      terms: termsRes.error,
    });

    if (!nameRes.valid) {
      nameRef.current?.focus();
      announceError(nameRes.error!);
      return;
    }
    if (!emailRes.valid) {
      emailRef.current?.focus();
      announceError(emailRes.error!);
      return;
    }
    if (!uniRes.valid) {
      universityRef.current?.focus();
      announceError(uniRes.error!);
      return;
    }
    if (!passRes.valid) {
      passwordRef.current?.focus();
      announceError(passRes.error!);
      return;
    }
    if (!termsRes.valid) {
      triggerTermsGateWarning();
      return;
    }

    const acceptedTimestamp = termsAcceptedAt || new Date().toISOString();
    setIsLoading(true);
    try {
      await onRegister({
        name: nameRes.sanitizedValue,
        email: emailRes.sanitizedValue,
        password,
        university: uniRes.sanitizedValue,
        acceptedTerms: true,
        termsAcceptedAt: acceptedTimestamp,
        termsVersion: TERMS_VERSION,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialPress = (provider: SocialProvider) => {
    if (isLoading) return;
    if (!acceptedTerms) {
      triggerTermsGateWarning();
      return;
    }

    const meta = {
      acceptedTerms: true as const,
      termsAcceptedAt: termsAcceptedAt || new Date().toISOString(),
      termsVersion: TERMS_VERSION,
    };

    onSocialRegister?.(provider, meta);
    if (provider === 'github') onGitHub?.(meta);
    if (provider === 'google') onGoogle?.(meta);
    if (provider === 'linkedin') onLinkedIn?.(meta);
    if (provider === 'apple') onApple?.(meta);
  };

  return (
    <AppBackground intensity="auth">
      <View style={styles.screen} testID="register-screen">
        <ScreenHeader
          testID="register-header"
          title="Aramıza katıl"
          onBackPress={onBack}
        />

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            ref={scrollRef}
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: Math.max(insets.bottom, Spacing.xl) + Spacing.xxl },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Intro Section (cleanly below ScreenHeader, never clipped) */}
            <View style={styles.introSection}>
              <Text
                testID="register-headline"
                maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
                style={styles.headline}
              >
                Birlikte inşa edelim
              </Text>
              <Text
                testID="register-subtitle"
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                style={styles.subtitle}
              >
                Öğrenci veya profesyonel, aynı vizyona sahip insanları burada bulacaksın.
              </Text>
            </View>

            {/* Form Fields */}
            <View style={styles.formSection}>
              <TextField
                ref={nameRef}
                testID="register-name-input"
                label="Ad soyad"
                placeholder="Örn. Ahmet Yılmaz"
                leftIconName="person-outline"
                autoCapitalize="words"
                autoComplete="name"
                textContentType="name"
                returnKeyType="next"
                value={name}
                onChangeText={(val) => {
                  setName(val);
                  if (touched.name) {
                    setErrors((prev) => ({
                      ...prev,
                      name: validateFullName(val).error,
                    }));
                  }
                }}
                onBlur={() => handleFieldBlur('name')}
                onSubmitEditing={() => emailRef.current?.focus()}
                error={errors.name}
              />

              <TextField
                ref={emailRef}
                testID="register-email-input"
                label="E-posta"
                placeholder="ornek@mail.com"
                helperText="Herhangi bir e-posta adresi kullanabilirsiniz."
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
                  if (touched.email) {
                    setErrors((prev) => ({
                      ...prev,
                      email: validateEmail(val).error,
                    }));
                  }
                }}
                onBlur={() => handleFieldBlur('email')}
                onSubmitEditing={() => universityRef.current?.focus()}
                error={errors.email}
              />

              <TextField
                ref={universityRef}
                testID="register-university-input"
                label="Üniversite / bölüm"
                placeholder="Örn. İTÜ – Bilgisayar Müh."
                leftIconName="school-outline"
                autoCapitalize="words"
                returnKeyType="next"
                value={university}
                onChangeText={(val) => {
                  setUniversity(val);
                  if (touched.university) {
                    setErrors((prev) => ({
                      ...prev,
                      university: validateUniversityDepartment(val).error,
                    }));
                  }
                }}
                onBlur={() => handleFieldBlur('university')}
                onSubmitEditing={() => passwordRef.current?.focus()}
                error={errors.university}
              />

              <TextField
                ref={passwordRef}
                testID="register-password-input"
                label="Şifre"
                placeholder="En az 8 karakter, ör. Takim.2026"
                helperText="En az 8 karakter; büyük harf, küçük harf, rakam ve sembol."
                leftIconName="lock-closed-outline"
                isPassword
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="done"
                value={password}
                onChangeText={(val) => {
                  setPassword(val);
                  if (touched.password) {
                    setErrors((prev) => ({
                      ...prev,
                      password: validateNewPassword(val).error,
                    }));
                  }
                }}
                onBlur={() => handleFieldBlur('password')}
                onSubmitEditing={handleRegister}
                error={errors.password}
              />

              {/* Terms & Privacy Checkbox Gate */}
              <View style={styles.termsBlock}>
                <Checkbox
                  testID="register-terms-checkbox"
                  checked={acceptedTerms}
                  onChange={handleToggleTerms}
                  accessibilityLabel="Kullanım Koşulları ve Gizlilik Politikasını okudum, onaylıyorum"
                  error={errors.terms}
                  label={
                    <View style={styles.termsTextWrap}>
                      <Text
                        maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                        style={styles.termsBodyText}
                      >
                        <Text
                          testID="register-terms-link"
                          accessibilityRole="link"
                          onPress={() => {
                            setLegalDoc('terms');
                            onTerms?.();
                          }}
                          style={styles.termsLinkText}
                        >
                          Kullanım Koşulları
                        </Text>
                        {' ve '}
                        <Text
                          testID="register-privacy-link"
                          accessibilityRole="link"
                          onPress={() => {
                            setLegalDoc('privacy');
                            onPrivacy?.();
                          }}
                          style={styles.termsLinkText}
                        >
                          Gizlilik Politikası
                        </Text>
                        {"'nı okudum, onaylıyorum."}
                      </Text>
                    </View>
                  }
                />
              </View>

              {/* Primary CTA */}
              <Button
                testID="register-submit-button"
                title="E-posta ile kayıt ol"
                variant="primary"
                loading={isLoading}
                onPress={handleRegister}
              />

              <Divider label="veya şunlarla devam et" />

              {/* Social Buttons (2x2 Grid, Also Gated by Terms) */}
              <View style={styles.socialGrid} testID="register-social-grid">
                <Pressable
                  testID="social-button-github"
                  onPress={() => handleSocialPress('github')}
                  accessibilityRole="button"
                  accessibilityLabel="GitHub ile devam et"
                  style={({ pressed }) => [
                    styles.socialButton,
                    pressed && styles.socialButtonPressed,
                  ]}
                >
                  <FontAwesome5
                    name="github"
                    size={Sizing.iconMd}
                    color={tokens.text.primary}
                  />
                  <Text
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={styles.socialButtonLabel}
                  >
                    GitHub
                  </Text>
                </Pressable>

                <Pressable
                  testID="social-button-google"
                  onPress={() => handleSocialPress('google')}
                  accessibilityRole="button"
                  accessibilityLabel="Google ile devam et"
                  style={({ pressed }) => [
                    styles.socialButton,
                    pressed && styles.socialButtonPressed,
                  ]}
                >
                  <FontAwesome5
                    name="google"
                    size={Sizing.iconMd}
                    color={tokens.text.primary}
                  />
                  <Text
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={styles.socialButtonLabel}
                  >
                    Google
                  </Text>
                </Pressable>

                <Pressable
                  testID="social-button-linkedin"
                  onPress={() => handleSocialPress('linkedin')}
                  accessibilityRole="button"
                  accessibilityLabel="LinkedIn ile devam et"
                  style={({ pressed }) => [
                    styles.socialButton,
                    pressed && styles.socialButtonPressed,
                  ]}
                >
                  <FontAwesome5
                    name="linkedin"
                    size={Sizing.iconMd}
                    color={tokens.text.primary}
                  />
                  <Text
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={styles.socialButtonLabel}
                  >
                    LinkedIn
                  </Text>
                </Pressable>

                <Pressable
                  testID="social-button-apple"
                  onPress={() => handleSocialPress('apple')}
                  accessibilityRole="button"
                  accessibilityLabel="Apple ile devam et"
                  style={({ pressed }) => [
                    styles.socialButton,
                    pressed && styles.socialButtonPressed,
                  ]}
                >
                  <FontAwesome5
                    name="apple"
                    size={Sizing.iconMd}
                    color={tokens.text.primary}
                  />
                  <Text
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    style={styles.socialButtonLabel}
                  >
                    Apple
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Footer Login Link */}
            <View style={styles.footerRow}>
              <Text
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                style={styles.footerPrompt}
              >
                Zaten bir hesabın var mı?
              </Text>
              <Pressable
                testID="register-login-link"
                onPress={onLogin}
                accessibilityRole="button"
                accessibilityLabel="Giriş yap"
                style={styles.footerLinkTouch}
              >
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.footerLinkText}
                >
                  Giriş yap
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        <LegalModal
          visible={legalDoc !== null}
          docType={legalDoc}
          onClose={() => setLegalDoc(null)}
          onAcceptBoth={() => handleToggleTerms(true)}
        />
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
    marginBottom: Spacing.xxl,
  },
  headline: {
    ...Typography.headline,
    color: tokens.text.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  formSection: {
    gap: Spacing.lg,
  },
  termsBlock: {
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  termsTextWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  termsBodyText: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  termsLinkText: {
    ...Typography.body,
    fontWeight: '500',
    color: tokens.brand.orange,
    textDecorationLine: 'underline',
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  socialButton: {
    flexGrow: 1,
    flexBasis: '46%',
    minHeight: Sizing.buttonSecondary,
    backgroundColor: tokens.bg.surface,
    borderWidth: 1,
    borderColor: tokens.border.strong,
    borderRadius: Radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  socialButtonPressed: {
    backgroundColor: tokens.bg.elevated,
  },
  socialButtonLabel: {
    ...Typography.buttonSecondary,
    color: tokens.text.primary,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxxl,
    gap: Spacing.xs,
  },
  footerPrompt: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  footerLinkTouch: {
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xs,
  },
  footerLinkText: {
    ...Typography.bodyStrong,
    color: tokens.brand.orange,
  },
}));

export default RegisterScreen;
