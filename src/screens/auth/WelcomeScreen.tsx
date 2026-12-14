import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSharedValue } from 'react-native-reanimated';
import { Spacing } from '../../theme/spacing';
import { AppBackground, TeamLinkLogo, Button } from '../../components';
import { makeStyles } from '@/theme/makeStyles';
import { Typography } from '@/theme';

export function WelcomeScreen({
  onFinish,
  onDemo,
  demoLoading = false,
}: {
  onFinish: () => void;
  /** Kayıt olmadan hazır demo hesabıyla içeri girer (stand / sunum için). */
  onDemo?: () => void;
  demoLoading?: boolean;
}) {
    const styles = useStyles();
  const insets = useSafeAreaInsets();
  const logoProgress = useSharedValue(1);

  return (
    <AppBackground intensity="auth">
      <View style={styles.container} testID="welcome-screen">
        <View style={styles.centered}>
          <TeamLinkLogo progress={logoProgress} expanded={true} variant="drawer" />
        </View>

        <View
          style={[
            styles.bottomSection,
            { paddingBottom: Math.max(insets.bottom, Spacing.lg) + Spacing.xl },
          ]}
        >
          {onDemo && (
            <>
              <Button
                testID="welcome-demo-button"
                title={demoLoading ? 'Açılıyor…' : 'Demoyu dene'}
                onPress={onDemo}
                loading={demoLoading}
                variant="primary"
                accessibilityHint="Kayıt olmadan hazır demo hesabıyla uygulamaya girer"
              />
              <Text style={styles.demoHint}>Kayıt yok, şifre yok. Tek dokunuşla içeri.</Text>
            </>
          )}
          <Button
            testID="welcome-start-button"
            title="Giriş yap veya kaydol"
            onPress={onFinish}
            variant={onDemo ? 'secondary' : 'primary'}
            disabled={demoLoading}
          />
        </View>
      </View>
    </AppBackground>
  );
}

const useStyles = makeStyles((tokens) => ({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.screenPadding,
  },
  bottomSection: {
    paddingHorizontal: Spacing.screenPadding,
  },
  demoHint: {
    ...Typography.caption,
    color: tokens.text.muted,
    textAlign: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
}));

export default WelcomeScreen;
