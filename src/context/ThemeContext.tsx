/**
 * ThemeContext
 * 
 * Light/Dark mode yönetimi için React Context.
 * AsyncStorage ile tema tercihini kaydeder.
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getColors, getTokens, ThemeTokens } from '../theme/colors';

interface ThemeContextType {
    isDarkMode: boolean;
    toggleTheme: () => void;
    setDarkMode: (value: boolean) => void;
}

const DEFAULT_THEME_CONTEXT: ThemeContextType = {
    isDarkMode: true,
    toggleTheme: () => {},
    setDarkMode: () => {},
};

const ThemeContext = createContext<ThemeContextType>(DEFAULT_THEME_CONTEXT);

const THEME_STORAGE_KEY = 'tl_theme_v2';

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [isDarkMode, setIsDarkMode] = useState(true); // Dark-mode first
    // Hold the first render until the saved preference is read, so no screen
    // paints with the default theme and then flips to the saved one.
    const [isReady, setIsReady] = useState(false);

    // Load saved theme preference
    useEffect(() => {
        const loadTheme = async () => {
            try {
                const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
                if (savedTheme !== null) {
                    setIsDarkMode(savedTheme === 'dark');
                }
            } catch (error) {
                console.log('Error loading theme:', error);
            } finally {
                setIsReady(true);
            }
        };
        loadTheme();
    }, []);

    // Save theme preference
    const saveTheme = async (isDark: boolean) => {
        try {
            await AsyncStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
        } catch (error) {
            console.log('Error saving theme:', error);
        }
    };

    const toggleTheme = () => {
        const newValue = !isDarkMode;
        setIsDarkMode(newValue);
        saveTheme(newValue);
    };

    const setDarkMode = (value: boolean) => {
        setIsDarkMode(value);
        saveTheme(value);
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme, setDarkMode }}>
            {isReady ? children : null}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}

/** Color tokens for the active theme (dark or light). */
export function useTokens(): ThemeTokens {
    const { isDarkMode } = useContext(ThemeContext);
    return getTokens(isDarkMode);
}

/** Legacy-shaped color set (`getColors`) for the active theme. */
export function useColors() {
    const { isDarkMode } = useContext(ThemeContext);
    return getColors(isDarkMode);
}

export { ThemeContext };
