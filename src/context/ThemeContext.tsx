/**
 * ThemeContext
 * 
 * Light/Dark mode yönetimi için React Context.
 * AsyncStorage ile tema tercihini kaydeder.
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
            {children}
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

export { ThemeContext };
