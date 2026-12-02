import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSharedValue } from 'react-native-reanimated';
import { Spacing } from '../../theme/spacing';
import { AppBackground, TeamLinkLogo, Button } from '../../components';
import { makeStyles } from '@/theme/makeStyles';

export function WelcomeScreen({ onFinish }: { onFinish: () => void }) {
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
          <Button
            testID="welcome-start-button"
            title="Giriş yap veya kaydol"
            onPress={onFinish}
            variant="primary"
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
}));

export default WelcomeScreen;
