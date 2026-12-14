/**
 * TeamLink - App Entry Point
 *
 * Preloads Manrope (400, 500, 700) + comparison fonts before hiding native splash screen
 * so zero FOUT (Flash of Unstyled Text) occurs.
 */

import './i18n';
import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { AppNavigator } from './src/navigation/AppNavigator';
import {
  ThemeProvider,
  GlobalStateProvider,
  ToastProvider,
  DrawerProvider,
  TourProvider,
  useTheme,
  useTokens,
} from './src/context';
import { DesignTokens } from './src/theme';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore reload race conditions
});

function AppContent() {
  const { isDarkMode } = useTheme();
  const tokens = useTokens();
  return (
    <View style={[styles.appRoot, { backgroundColor: tokens.bg.base }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={tokens.bg.base}
      />
      <AppNavigator />
    </View>
  );
}

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await Font.loadAsync({
          'Manrope-Regular': Manrope_400Regular,
          'Manrope-Medium': Manrope_500Medium,
          'Manrope-Bold': Manrope_700Bold,
          // Comparison fonts for temporary dev preview
          'PlusJakartaSans-Regular': PlusJakartaSans_400Regular,
          'PlusJakartaSans-Medium': PlusJakartaSans_500Medium,
          'PlusJakartaSans-Bold': PlusJakartaSans_700Bold,
          'Inter-Regular': Inter_400Regular,
          'Inter-Medium': Inter_500Medium,
          'Inter-Bold': Inter_700Bold,
          // Map legacy font names to Manrope so any legacy reference also renders Manrope
          'DMSans-Regular': Manrope_400Regular,
          'DMSans-Medium': Manrope_500Medium,
          'DMSans-Bold': Manrope_700Bold,
          'Syne-Bold': Manrope_700Bold,
        });
      } catch (e) {
        console.warn('Font preparation warning:', e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.container} onLayout={onLayoutRootView}>
      <SafeAreaProvider>
        <ThemeProvider>
          <GlobalStateProvider>
            <ToastProvider>
              <DrawerProvider>
                <TourProvider>
                  <AppContent />
                </TourProvider>
              </DrawerProvider>
            </ToastProvider>
          </GlobalStateProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignTokens.bg.base,
  },
  appRoot: {
    flex: 1,
    backgroundColor: DesignTokens.bg.base,
  },
});
