/**
 * NotificationsScreen
 * 
 * Bildirimler sayfası - Başvurular, mesajlar, sistem bildirimleri.
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SectionList,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, GlassCard, UserAvatar } from '@/components';
import { Colors, Typography, Spacing, BorderRadius } from '@/theme';

interface Notification {
    id: string;
    type: 'application' | 'message' | 'accepted' | 'rejected' | 'system';
    title: string;
    description: string;
    time: string;
    isRead: boolean;
    avatar?: string;
    projectName?: string;
}

const notifications: Notification[] = [
    {
        id: '1',
        type: 'application',
        title: 'Projene yeni başvuru',
        description: 'Akıllı Tarım projenize yeni bir ekip üyesi başvurusu geldi.',
        time: '2 dk önce',
        isRead: false,
        projectName: 'Akıllı Tarım',
    },
    {
        id: '2',
        type: 'message',
        title: 'Yeni mesaj',
        description: 'Deniz Yılmaz: "Proje detaylarını yarın görüşebilir miyiz?"',
        time: '15 dk önce',
        isRead: false,
        avatar: 'https://i.pravatar.cc/150?img=3',
    },
    {
        id: '3',
        type: 'accepted',
        title: 'Başvurun kabul edildi',
        description: '"AI Health Check" projesi için yaptığın başvuru onaylandı!',
        time: 'Dün, 14:20',
        isRead: true,
    },
    {
        id: '4',
        type: 'rejected',
        title: 'Başvurun reddedildi',
        description: '"Fintech Bridge" projesi ekibi şu an için dolu. Diğer fırsatlara göz at!',
        time: 'Dün, 09:12',
        isRead: true,
    },
    {
        id: '5',
        type: 'message',
        title: 'Yeni mesaj',
        description: 'Mert Öz: "Portfolyondaki projeler gerçekten etkileyici duruyor."',
        time: '2 gün önce',
        isRead: true,
        avatar: 'https://i.pravatar.cc/150?img=5',
    },
];

const groupNotificationsByDate = (items: Notification[]) => {
    const today: Notification[] = [];
    const yesterday: Notification[] = [];
    const older: Notification[] = [];

    items.forEach((item) => {
        if (item.time.includes('dk') || item.time.includes('saat')) {
            today.push(item);
        } else if (item.time.includes('Dün')) {
            yesterday.push(item);
        } else {
            older.push(item);
        }
    });

    const sections = [];
    if (today.length > 0) sections.push({ title: 'BUGÜN', data: today });
    if (yesterday.length > 0) sections.push({ title: 'DÜN', data: yesterday });
    if (older.length > 0) sections.push({ title: 'GEÇEN HAFTA', data: older });

    return sections;
};

interface NotificationsScreenProps {
    onNotificationPress: (notification: Notification) => void;
    onMarkAllRead: () => void;
}

export function NotificationsScreen({
    onNotificationPress,
    onMarkAllRead,
}: NotificationsScreenProps) {
    const insets = useSafeAreaInsets();
    const sections = groupNotificationsByDate(notifications);

    const getNotificationIcon = (type: Notification['type']) => {
        const icons: Record<string, { name: keyof typeof Ionicons.glyphMap; color: string; bg: string }> = {
            application: { name: 'document-text', color: Colors.semantic.info, bg: `${Colors.semantic.info}20` },
            message: { name: 'chatbubble', color: Colors.powerOrange, bg: `${Colors.powerOrange}20` },
            accepted: { name: 'checkmark-circle', color: Colors.semantic.success, bg: `${Colors.semantic.success}20` },
            rejected: { name: 'close-circle', color: Colors.semantic.error, bg: `${Colors.semantic.error}20` },
            system: { name: 'notifications', color: Colors.text.secondary, bg: Colors.glass.background },
        };
        return icons[type];
    };

    const renderNotification = ({ item }: { item: Notification }) => {
        const icon = getNotificationIcon(item.type);

        return (
            <TouchableOpacity
                onPress={() => onNotificationPress(item)}
                activeOpacity={0.7}
            >
                <GlassCard
                    style={[styles.notificationCard, !item.isRead && styles.unreadCard]}
                    padding="md"
                >
                    <View style={styles.notificationContent}>
                        {item.avatar ? (
                            <UserAvatar source={item.avatar} name="" size="md" />
                        ) : (
                            <View style={[styles.iconContainer, { backgroundColor: icon.bg }]}>
                                <Ionicons name={icon.name} size={22} color={icon.color} />
                            </View>
                        )}
                        <View style={styles.textContent}>
                            <Text style={styles.notificationTitle}>{item.title}</Text>
                            <Text style={styles.notificationDescription} numberOfLines={2}>
                                {item.description}
                            </Text>
                            <Text style={styles.notificationTime}>{item.time}</Text>
                        </View>
                        {!item.isRead && <View style={styles.unreadDot} />}
                    </View>
                </GlassCard>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient colors={['#004577', '#002b4a']} style={styles.headerBg}>
                <Header
                    title="Bildirimler"
                    transparent
                    rightActions={[
                        {
                            icon: 'checkmark-done-outline',
                            onPress: onMarkAllRead,
                        },
                    ]}
                    titleComponent={
                        <TouchableOpacity onPress={onMarkAllRead}>
                            <Text style={styles.markAllRead}>Tümünü oku</Text>
                        </TouchableOpacity>
                    }
                />
            </LinearGradient>

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                renderItem={renderNotification}
                renderSectionHeader={({ section }) => (
                    <Text style={styles.sectionHeader}>{section.title}</Text>
                )}
                contentContainerStyle={[
                    styles.listContent,
                    { paddingBottom: insets.bottom + 100 },
                ]}
                showsVerticalScrollIndicator={false}
                stickySectionHeadersEnabled={false}
                ListFooterComponent={
                    <Text style={styles.footerText}>Tüm bildirimleri gördünüz ✓</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    headerBg: {
        paddingBottom: Spacing.sm,
    },
    markAllRead: {
        ...Typography.bodySmall,
        color: Colors.powerOrange,
        fontWeight: '600',
        position: 'absolute',
        right: Spacing.lg,
    },
    listContent: {
        paddingHorizontal: Spacing.base,
        paddingTop: Spacing.base,
    },
    sectionHeader: {
        ...Typography.label,
        color: Colors.text.muted,
        marginTop: Spacing.lg,
        marginBottom: Spacing.sm,
        marginLeft: Spacing.xs,
    },
    notificationCard: {
        marginBottom: Spacing.sm,
    },
    unreadCard: {
        borderLeftWidth: 3,
        borderLeftColor: Colors.powerOrange,
    },
    notificationContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: Spacing.md,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textContent: {
        flex: 1,
    },
    notificationTitle: {
        ...Typography.bodyMedium,
        color: Colors.text.primary,
        marginBottom: 4,
    },
    notificationDescription: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        lineHeight: 20,
        marginBottom: 6,
    },
    notificationTime: {
        ...Typography.caption,
        color: Colors.text.muted,
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.powerOrange,
        marginTop: 6,
    },
    footerText: {
        ...Typography.caption,
        color: Colors.text.muted,
        textAlign: 'center',
        marginTop: Spacing.xl,
    },
});
