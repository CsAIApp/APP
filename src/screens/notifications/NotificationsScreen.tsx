/**
 * NotificationsScreen
 * 
 * Bildirimler sayfası - Başvurular, mesajlar, sistem bildirimleri.
 * Light/Dark mode uyumlu.
 */

import React from 'react';
import { useTranslation } from 'react-i18next';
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
import { isApiConfigured } from '@/api/client';
import { Colors, getColors, Typography, Spacing, BorderRadius } from '@/theme';
import { useTheme } from '@/context';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface Notification {
    id: string;
    type: 'application' | 'message' | 'accepted' | 'rejected' | 'system';
    title: string;
    description: string;
    time: string;
    isRead: boolean;
    /** Bir kişiden gelen bildirim: varsayılan profil görseliyle gösterilir */
    fromPerson?: boolean;
    projectName?: string;
    projectId?: string;
    projectCategory?: string;
    technologies?: string[];
    ownerName?: string;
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
        fromPerson: true,
    },
    {
        id: '3',
        type: 'accepted',
        title: 'Başvurun kabul edildi',
        description: '"AI Health Check" projesi için yaptığın başvuru onaylandı!',
        time: 'Dün, 14:20',
        isRead: true,
        projectId: 'proj1',
        projectCategory: 'ai',
        technologies: ['Python', 'TensorFlow', 'React'],
        ownerName: 'Selin Demir',
    },
    {
        id: '4',
        type: 'rejected',
        title: 'Başvurun reddedildi',
        description: '"Fintech Bridge" projesi ekibi şu an için dolu. Diğer fırsatlara göz at!',
        time: 'Dün, 09:12',
        isRead: true,
        projectId: 'proj2',
        projectCategory: 'yazilim',
        technologies: ['Node.js', 'React', 'PostgreSQL'],
    },
    {
        id: '5',
        type: 'message',
        title: 'Yeni mesaj',
        description: 'Mert Öz: "Portfolyondaki projeler gerçekten etkileyici duruyor."',
        time: '2 gün önce',
        isRead: true,
        fromPerson: true,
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
    onSimilarProjects?: (category: string, technologies: string[]) => void;
    onContactOwner?: (projectId: string, ownerName: string) => void;
    onBack?: () => void;
}

export function NotificationsScreen({
    onNotificationPress,
    onMarkAllRead,
    onSimilarProjects,
    onContactOwner,
    onBack,
}: NotificationsScreenProps) {
    const styles = useStyles();
    const tokens = useTokens();
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    // Sunucuda henüz bildirim yok: gerçek modda örnek bildirim gösterme
    const sections = groupNotificationsByDate(isApiConfigured ? [] : notifications).filter((sec: any) => sec.data.length > 0);

    // Uygulama genelinde dark tema zorunlu olduğu için koyu gradient kullanıyoruz
    const headerGradient = [tokens.bg.header, tokens.bg.header] as const;

    const getNotificationIcon = (type: Notification['type']) => {
        const icons: Record<string, { name: keyof typeof Ionicons.glyphMap; color: string; bg: string }> = {
            application: { name: 'document-text', color: themeColors.semantic.info, bg: `${themeColors.semantic.info}20` },
            message: { name: 'chatbubble', color: themeColors.powerOrange, bg: `${themeColors.powerOrange}20` },
            accepted: { name: 'checkmark-circle', color: themeColors.semantic.success, bg: `${themeColors.semantic.success}20` },
            rejected: { name: 'close-circle', color: themeColors.semantic.error, bg: `${themeColors.semantic.error}20` },
            system: { name: 'notifications', color: themeColors.text.secondary, bg: themeColors.glass.background },
        };
        return icons[type];
    };

    const handleSimilarProjects = (category: string, technologies: string[]) => {
        if (onSimilarProjects) {
            onSimilarProjects(category, technologies);
        }
    };

    const handleContactOwner = (projectId: string, ownerName: string) => {
        if (onContactOwner) {
            onContactOwner(projectId, ownerName);
        }
    };

    const renderNotification = ({ item }: { item: Notification }) => {
        const icon = getNotificationIcon(item.type);
        const hasActions = item.type === 'accepted' || item.type === 'rejected';

        return (
            <TouchableOpacity
                onPress={() => onNotificationPress(item)}
                activeOpacity={0.7}
            >
                <GlassCard
                    style={[styles.notificationCard, !item.isRead ? styles.unreadCard : undefined]}
                    padding="md"
                >
                    <View style={styles.notificationContent}>
                        {item.fromPerson ? (
                            <UserAvatar name="" size="md" />
                        ) : (
                            <View style={[styles.iconContainer, { backgroundColor: icon.bg }]}>
                                <Ionicons name={icon.name} size={22} color={icon.color} />
                            </View>
                        )}
                        <View style={styles.textContent}>
                            <Text style={[styles.notificationTitle, { color: themeColors.text.primary }]}>{item.title}</Text>
                            <Text style={[styles.notificationDescription, { color: themeColors.text.secondary }]} numberOfLines={2}>
                                {item.description}
                            </Text>
                            <Text style={[styles.notificationTime, { color: themeColors.text.muted }]}>{item.time}</Text>

                            {/* Action Buttons for accepted/rejected */}
                            {hasActions && (
                                <View style={styles.actionButtons}>
                                    {item.type === 'accepted' && item.ownerName && (
                                        <TouchableOpacity
                                            style={styles.actionButtonPrimary}
                                            onPress={() => handleContactOwner(item.projectId || '', item.ownerName || '')}
                                        >
                                            <Ionicons name="chatbubble" size={14} color={themeColors.text.onAccent} />
                                            <Text style={styles.actionButtonPrimaryText}>{t('notifications.contactOwner')}</Text>
                                        </TouchableOpacity>
                                    )}
                                    {item.projectCategory && item.technologies && (
                                        <TouchableOpacity
                                            style={[styles.actionButtonSecondary, { backgroundColor: themeColors.glass.background }]}
                                            onPress={() => handleSimilarProjects(item.projectCategory || '', item.technologies || [])}
                                        >
                                            <Ionicons name="search" size={14} color={themeColors.powerOrange} />
                                            <Text style={styles.actionButtonSecondaryText}>{t('notifications.similarProjects')}</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            )}
                        </View>
                        {!item.isRead && <View style={styles.unreadDot} />}
                    </View>
                </GlassCard>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <LinearGradient colors={headerGradient} style={styles.headerBg}>
                <Header
                    title={t('notifications.title')}
                    transparent
                    showBack
                    onBack={onBack}
                    rightActions={[
                        {
                            icon: 'checkmark-done-outline',
                            onPress: onMarkAllRead,
                        },
                    ]}
                />
            </LinearGradient>

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                renderItem={renderNotification}
                renderSectionHeader={({ section }) => (
                    <Text style={[styles.sectionHeader, { color: themeColors.text.muted }]}>{section.title}</Text>
                )}
                contentContainerStyle={[
                    styles.listContent,
                    { paddingBottom: insets.bottom + 100 },
                ]}
                showsVerticalScrollIndicator={false}
                stickySectionHeadersEnabled={false}
                ListEmptyComponent={
                    <View style={{ alignItems: 'center', paddingTop: 60, paddingHorizontal: 32, gap: 10 }} testID="notifications-empty">
                        <Ionicons name="notifications-off-outline" size={44} color={themeColors.text.muted} />
                        <Text style={{ ...Typography.cardTitle, color: themeColors.text.primary }}>Henüz bildirimin yok</Text>
                        <Text style={{ ...Typography.body, color: themeColors.text.muted, textAlign: 'center' }}>
                            Başvuruların ve mesajların hakkında haberler burada görünecek.
                        </Text>
                    </View>
                }
                ListFooterComponent={
                    sections.length ? (
                        <Text style={[styles.footerText, { color: themeColors.text.muted }]}>{t('notifications.allSeen')}</Text>
                    ) : null
                }
            />
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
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
        marginBottom: 4,
    },
    notificationDescription: {
        ...Typography.bodySmall,
        lineHeight: 20,
        marginBottom: 6,
    },
    notificationTime: {
        ...Typography.caption,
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
        textAlign: 'center',
        marginTop: Spacing.xl,
    },
    // Action button styles
    actionButtons: {
        flexDirection: 'row',
        gap: Spacing.sm,
        marginTop: Spacing.md,
        flexWrap: 'wrap',
    },
    actionButtonPrimary: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: Colors.powerOrange,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 6,
        borderRadius: BorderRadius.full,
    },
    actionButtonPrimaryText: {
        ...Typography.caption,
        color: Colors.powerDark,
        fontWeight: '600',
    },
    actionButtonSecondary: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        borderWidth: 1,
        borderColor: Colors.powerOrange,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 6,
        borderRadius: BorderRadius.full,
    },
    actionButtonSecondaryText: {
        ...Typography.caption,
        color: Colors.powerOrange,
        fontWeight: '600',
    },
}));
