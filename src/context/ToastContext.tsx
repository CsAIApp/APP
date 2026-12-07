import React, { createContext, useContext, useState, useRef } from 'react';
import { Animated, Text, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, BorderRadius } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useColors } from '@/context/ThemeContext';

type ToastType = 'success' | 'error' | 'info';

interface ToastContextData {
    showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextData>({
    showToast: () => {},
});

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const themeColors = useColors();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const [message, setMessage] = useState('');
    const [type, setType] = useState<ToastType>('info');
    const [visible, setVisible] = useState(false);

    const translateY = useRef(new Animated.Value(-20)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const timeoutRef = useRef<any>(null);

    const showToast = (msg: string, toastType: ToastType = 'success') => {
        setMessage(msg);
        setType(toastType);
        setVisible(true);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        Animated.parallel([
            Animated.timing(translateY, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();

        timeoutRef.current = setTimeout(() => {
            Animated.parallel([
                Animated.timing(translateY, {
                    toValue: -20,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                setVisible(false);
            });
        }, 3000);
    };

    const getIcon = () => {
        switch (type) {
            case 'success': return 'checkmark-circle';
            case 'error': return 'close-circle';
            case 'info': return 'information-circle';
        }
    };

    const getColor = () => {
        switch (type) {
            case 'success': return themeColors.semantic.success;
            case 'error': return themeColors.semantic.error;
            case 'info': return themeColors.powerOrange;
        }
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {visible && (
                <Animated.View
                    style={[
                        styles.toastContainer,
                        {
                            top: insets.top + 16,
                            transform: [{ translateY }],
                            opacity,
                            backgroundColor: getColor()
                        }
                    ]}
                >
                    <Ionicons name={getIcon()} size={20} color="#FFF" />
                    <Text style={styles.message}>{message}</Text>
                </Animated.View>
            )}
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);

const useStyles = makeStyles((tokens) => ({
    toastContainer: {
        position: 'absolute',
        left: 20,
        right: 20,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: BorderRadius.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
        zIndex: 9999,
        gap: 12
    },
    message: {
        ...Typography.body,
        color: '#FFF',
        flex: 1,
    }
}));
