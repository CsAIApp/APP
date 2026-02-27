/**
 * MessagesScreen
 * 
 * Mesajlar listesi - Home navbar'dan erişilir.
 * Light/Dark mode uyumlu.
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, GlassCard, UserAvatar, SearchInput } from '@/components';
import { Colors, getColors, Typography, Spacing, BorderRadius } from '@/theme';
import { useTheme } from '@/context';

interface Conversation {
    id: string;
    name: string;
    avatar?: string;
    lastMessage: string;
    time: string;
    unreadCount: number;
    isOnline?: boolean;
    isGroup?: boolean;
}

const mockConversations: Conversation[] = [
    {
        id: '1',
        name: 'Ahmet Yılmaz',
        avatar: 'https://i.pravatar.cc/150?img=12',
        lastMessage: 'Proje detaylarını yarın görüşebilir...',
        time: '14:20',
        unreadCount: 3,
        isOnline: true,
    },
    {
        id: '2',
        name: 'Ayşe Demir',
        avatar: 'https://i.pravatar.cc/150?img=5',
        lastMessage: 'Kodları GitHub\'a yükledim, kontrol edersin.',
        time: '12:45',
        unreadCount: 0,
    },
    {
        id: '3',
        name: 'Caner Özkan',
        lastMessage: 'Harika bir fikir! Ekibe katılmak isterim.',
        time: 'Dün',
        unreadCount: 0,
    },
    {
        id: '4',
        name: 'Selin Karasu',
        avatar: 'https://i.pravatar.cc/150?img=9',
        lastMessage: 'Toplantı notlarını PDF olarak...',
        time: 'Dün',
        unreadCount: 1,
        isOnline: true,
    },
    {
        id: '5',
        name: 'Mobil Geliştirme Grubu',
        lastMessage: 'Emre: Expo mu kullanmalıyız yoksa CLI mi?',
        time: 'Paz',
        unreadCount: 0,
        isGroup: true,
    },
    {
        id: '6',
        name: 'Mert Şahin',
        avatar: 'https://i.pravatar.cc/150?img=33',
        lastMessage: 'Ödevin son teslim tarihi değişmiş.',
        time: 'Sal',
        unreadCount: 0,
    },
];

interface MessagesScreenProps {
    onBack: () => void;
    onConversationPress: (conversation: Conversation) => void;
    onNewMessage: () => void;
}

export function MessagesScreen({
    onBack,
    onConversationPress,
    onNewMessage,
}: MessagesScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredConversations = searchQuery
        ? mockConversations.filter((c) =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : mockConversations;

    const renderConversation = ({ item }: { item: Conversation }) => (
        <TouchableOpacity
            onPress={() => onConversationPress(item)}
            activeOpacity={0.7}
        >
            <View style={styles.conversationItem}>
                <UserAvatar
                    source={item.avatar}
                    name={item.name}
                    size="lg"
                    showStatus={item.isOnline}
                    status={item.isOnline ? 'online' : 'offline'}
                />
                <View style={styles.conversationContent}>
                    <View style={styles.conversationHeader}>
                        <Text style={[styles.conversationName, { color: themeColors.text.primary }]} numberOfLines={1}>
                            {item.isGroup && (
                                <Ionicons name="people" size={14} color={themeColors.text.secondary} />
                            )}{' '}
                            {item.name}
                        </Text>
                        <Text
                            style={[
                                styles.conversationTime,
                                { color: themeColors.text.muted },
                                item.unreadCount > 0 && styles.unreadTime,
                            ]}
                        >
                            {item.time}
                        </Text>
                    </View>
                    <View style={styles.conversationFooter}>
                        <Text style={[styles.lastMessage, { color: themeColors.text.secondary }]} numberOfLines={1}>
                            {item.lastMessage}
                        </Text>
                        {item.unreadCount > 0 && (
                            <View style={styles.unreadBadge}>
                                <Text style={styles.unreadCount}>{item.unreadCount}</Text>
                            </View>
                        )}
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <Header
                title={t('messages.title')}
                showBack
                onBack={onBack}
                rightActions={[
                    { icon: 'create-outline', onPress: onNewMessage },
                    { icon: 'ellipsis-vertical', onPress: () => { } },
                ]}
            />

            {/* Search */}
            <View style={styles.searchContainer}>
                <SearchInput
                    placeholder={t('messages.searchPlaceholder')}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            <FlatList
                data={filteredConversations}
                keyExtractor={(item) => item.id}
                renderItem={renderConversation}
                contentContainerStyle={[
                    styles.listContent,
                    { paddingBottom: insets.bottom + Spacing.xl },
                ]}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: themeColors.glass.border }]} />}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="chatbubbles-outline" size={48} color={themeColors.text.muted} />
                        <Text style={[styles.emptyText, { color: themeColors.text.muted }]}>{t('messages.noMessages')}</Text>
                    </View>
                }
            />

            {/* FAB - New Message */}
            <TouchableOpacity
                style={[styles.fab, { bottom: insets.bottom + Spacing.lg }]}
                onPress={onNewMessage}
                activeOpacity={0.9}
            >
                <Ionicons name="chatbubble" size={24} color={isDarkMode ? Colors.text.primary : '#FFFFFF'} />
                <View style={[styles.fabPlus, { backgroundColor: isDarkMode ? Colors.text.primary : '#FFFFFF' }]}>
                    <Ionicons name="add" size={12} color={Colors.powerOrange} />
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    searchContainer: {
        paddingHorizontal: Spacing.base,
        paddingBottom: Spacing.base,
    },
    listContent: {
        paddingHorizontal: Spacing.base,
    },
    conversationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        gap: Spacing.md,
    },
    conversationContent: {
        flex: 1,
    },
    conversationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    conversationName: {
        ...Typography.bodyMedium,
        flex: 1,
        marginRight: Spacing.sm,
    },
    conversationTime: {
        ...Typography.caption,
    },
    unreadTime: {
        color: Colors.powerOrange,
        fontWeight: '600',
    },
    conversationFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    lastMessage: {
        ...Typography.bodySmall,
        flex: 1,
        marginRight: Spacing.sm,
    },
    unreadBadge: {
        backgroundColor: Colors.powerOrange,
        borderRadius: BorderRadius.full,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 6,
    },
    unreadCount: {
        ...Typography.caption,
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 11,
    },
    separator: {
        height: 1,
        marginLeft: 60,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing['4xl'],
        gap: Spacing.base,
    },
    emptyText: {
        ...Typography.body,
    },
    fab: {
        position: 'absolute',
        right: Spacing.lg,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.powerOrange,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.powerOrange,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 10,
    },
    fabPlus: {
        position: 'absolute',
        top: 8,
        right: 8,
        borderRadius: 8,
        width: 16,
        height: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
