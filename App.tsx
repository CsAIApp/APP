/**
 * ProjectMatch - App Entry Point
 * 
 * ThemeProvider, SafeArea, Navigation container.
 */

import './i18n';
import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar, View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SplashScreen from 'expo-splash-screen';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ThemeProvider, useTheme, GlobalStateProvider, ToastProvider } from './src/context';
import { getColors } from './src/theme';
import * as Font from 'expo-font';
import { Syne_700Bold } from '@expo-google-fonts/syne';
import { DMSans_400Regular, DMSans_500Medium } from '@expo-google-fonts/dm-sans';

// Splash ekranını uygulama hazır olana kadar tut
SplashScreen.preventAutoHideAsync().catch(() => {
  /* reloading the app might trigger some race conditions, ignore them */
});

function AppContent() {
    const { isDarkMode } = useTheme();
    const Colors = getColors(isDarkMode);

    return (
        <View style={[styles.container, { backgroundColor: Colors.background.primary }]}>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={Colors.powerNavy}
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
                // Initialization
                await Font.loadAsync({
                    'Syne-Bold': Syne_700Bold,
                    'DMSans-Regular': DMSans_400Regular,
                    'DMSans-Medium': DMSans_500Medium,
                });
            } catch (e) {
                console.warn('App preparation error:', e);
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
                            <AppContent />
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
    },
});
