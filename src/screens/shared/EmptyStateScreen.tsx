import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components';
import { Palette, Typography } from '@/theme';

export function EmptyStateScreen({ route, navigation }: any) {
    const insets = useSafeAreaInsets();
    const { title = 'İçerik Yok', message = 'Burada henüz gösterilecek bir veri bulunmuyor.', icon = 'document-text-outline' } = route.params || {};

    return (
        <View style={styles.container}>
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.canvas }]} />
            
            <Header
                title={title}
                showBack
                onBack={() => navigation.goBack()}
                transparent
            />

            <View style={styles.content}>
                <View style={styles.iconCircle}>
                    <Ionicons name={icon} size={64} color={Palette.textBodyMuted} />
                </View>
                <Text style={styles.messageTitle}>Henüz Veri Yok</Text>
                <Text style={styles.messageText}>{message}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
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
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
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
});
