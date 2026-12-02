import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components';
import { Palette, Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export function EmptyStateScreen({ route, navigation }: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { title = 'İçerik Yok', message = 'Burada henüz gösterilecek bir veri bulunmuyor.', icon = 'document-text-outline' } = route.params || {};

    return (
        <View style={styles.container}>
            <View style={[StyleSheet.absoluteFill, { backgroundColor: tokens.bg.base }]} />
            
            <Header
                title={title}
                showBack
                onBack={() => navigation.goBack()}
                transparent
            />

            <View style={styles.content}>
                <View style={styles.iconCircle}>
                    <Ionicons name={icon} size={64} color={tokens.text.tertiary} />
                </View>
                <Text style={styles.messageTitle}>Henüz Veri Yok</Text>
                <Text style={styles.messageText}>{message}</Text>
            </View>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
        paddingBottom: 80, // Offset for better centering
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: tokens.bg.surface,
        borderWidth: 1,
        borderColor: tokens.border.subtle,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    messageTitle: {
        ...Typography.h2,
        color: Palette.textWhite,
        marginBottom: 8,
        textAlign: 'center',
    },
    messageText: {
        ...Typography.body,
        color: Palette.textBodyMuted,
        textAlign: 'center',
        lineHeight: 24,
    }
}));
