import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { ActivityIndicator, Image, RefreshControl } from 'react-native';
import { isApiConfigured } from '@/api/client';
import { fetchConversations } from '@/api/data';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '@/theme';
import { useTheme } from '@/context';
import { getColors } from '@/theme/colors';
import { CreateGroupRoomModal } from '@/components/modals/CreateGroupRoomModal';
import { DefaultAvatar } from '@/components/ui/DefaultAvatar';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface MessagesScreenProps {
    onBack: () => void;
    onConversationPress: (conv: any) => void;
    onNewMessage: () => void;
}

const mockProjects = [
    { id: 'p1', title: 'EcoTrack App', members: 4 },
    { id: 'p2', title: 'AI Health', members: 3 },
    { id: 'p3', title: 'Fintech Bridge', members: 5 },
];

const mockChats = [
    { id: '1', name: 'Can Yılmaz', message: 'Proje detaylarını inceledim, yarın toplantı yapalım mı?', time: '12:30', isUnread: true, isOnline: true },
    { id: '2', name: 'Selin Demir', message: 'Tasarım revizyonları tamamlandı.', time: 'Dün', isUnread: false, isOnline: false },
    { id: '3', name: 'Ahmet Kaya', message: 'Backend API entegrasyonu bitmek üzere.', time: 'Pzt', isUnread: false, isOnline: true },
    { id: '4', name: 'Zeynep Yıldız', message: 'Teşekkürler, görüşmek üzere!', time: 'Geçen Hafta', isUnread: false, isOnline: false },
];

function formatTime(iso: string) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    const now = new Date();
    if (d.toDateString() === now.toDateString()) {
        return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
}

export function MessagesScreen({ onBack, onConversationPress, onNewMessage }: MessagesScreenProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [isGroupModalVisible, setIsGroupModalVisible] = useState(false);
    const [serverChats, setServerChats] = useState<typeof mockChats>([]);
    const [loading, setLoading] = useState(isApiConfigured);
    const [refreshing, setRefreshing] = useState(false);

    const load = useCallback(async () => {
        if (!isApiConfigured) return;
        try {
            const list = await fetchConversations();
            setServerChats(
                (list ?? []).map((c) => ({
                    id: c.userId,
                    name: c.fullName,
                    message: c.lastMessage,
                    time: formatTime(c.lastAt),
                    isUnread: c.unread > 0,
                    isOnline: false,
                    avatar: c.avatarUrl ?? undefined,
                })),
            );
        } catch {
            // ağ hatası: listeyi olduğu gibi bırak
        } finally {
            setLoading(false);
        }
    }, []);

    // Sekmeye her dönüşte tazele
    useFocusEffect(
        useCallback(() => {
            load();
        }, [load]),
    );

    const chats = isApiConfigured ? serverChats : mockChats;

    const handleCreateRoom = (roomName: string, selectedUsers: string[]) => {
        Alert.alert('Başarılı', `${roomName} adlı oda ${selectedUsers.length} kişiyle oluşturuldu.`);
        // Normalde state update
    };

    const renderHeader = () => (
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
            <Text style={[styles.headerTitle, { color: themeColors.text.primary }]}>Mesajlar</Text>
            <View style={styles.headerActions}>
                <TouchableOpacity style={[styles.iconBtn, { backgroundColor: tokens.bg.surface }]}>
                    <Ionicons name="search-outline" size={24} color={themeColors.text.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.iconBtn, { backgroundColor: tokens.bg.surface }]} onPress={onNewMessage}>
                    <Ionicons name="create-outline" size={24} color={tokens.brand.orange} />
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderProjectRooms = () => (
        <View style={styles.projectsSection}>
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 }}>
                <Text style={[styles.sectionTitle, { color: themeColors.text.muted, marginBottom: 0, paddingHorizontal: 0, marginRight: 8 }]}>Aktif Odalar</Text>
                <TouchableOpacity 
                    onPress={() => setIsGroupModalVisible(true)}
                    style={{
                        width: 20, height: 20, borderRadius: 10, backgroundColor: tokens.semantic.success, alignItems: 'center', justifyContent: 'center'
                    }}
                >
                    <Ionicons name="add" size={16} color={tokens.text.onMedia} />
                </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.projectsScroll}>
                {mockProjects.map(project => (
                    <TouchableOpacity key={project.id} style={styles.projectRoomBtn}>
                        <View style={styles.projectRoomAvatar}>
                            <Ionicons name="people" size={24} color={tokens.brand.orange} />
                        </View>
                        <Text style={[styles.projectRoomTitle, { color: themeColors.text.secondary }]} numberOfLines={1}>{project.title}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );

    const renderChatItem = ({ item }: { item: typeof mockChats[0] }) => (
        <TouchableOpacity 
            style={styles.chatItem} 
            onPress={() => onConversationPress(item)}
            activeOpacity={0.7}
        >
            <View style={styles.avatarContainer}>
                <View style={[styles.avatar, { overflow: 'hidden' }]}>
                    {(item as any).avatar ? (
                        <Image source={{ uri: (item as any).avatar }} style={{ width: 56, height: 56 }} />
                    ) : (
                        <DefaultAvatar size={56} />
                    )}
                </View>
                {item.isOnline && <View style={[styles.onlineIndicator, { borderColor: themeColors.background.primary }]} />}
            </View>

            <View style={styles.chatContent}>
                <View style={styles.chatHeader}>
                    <Text style={[styles.chatName, { color: themeColors.text.primary }, item.isUnread && styles.chatNameUnread]}>{item.name}</Text>
                    <Text style={[styles.chatTime, { color: themeColors.text.muted }, item.isUnread && styles.chatTimeUnread]}>{item.time}</Text>
                </View>
                <Text style={[styles.chatMessage, { color: themeColors.text.muted }, item.isUnread && [styles.chatMessageUnread, { color: themeColors.text.primary }]]} numberOfLines={1}>
                    {item.message}
                </Text>
            </View>

            {item.isUnread && <View style={styles.unreadDot} />}
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: 'transparent' }]}>
            {renderHeader()}
            
            {!isApiConfigured && renderProjectRooms()}

            <FlatList 
                data={chats}
                refreshControl={
                    isApiConfigured ? (
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={async () => {
                                setRefreshing(true);
                                await load();
                                setRefreshing(false);
                            }}
                            tintColor={tokens.brand.orange}
                        />
                    ) : undefined
                }
                ListEmptyComponent={
                    loading ? (
                        <ActivityIndicator color={tokens.brand.orange} style={{ marginTop: 40 }} />
                    ) : (
                        <View style={{ alignItems: 'center', paddingHorizontal: 32, paddingTop: 48, gap: 10 }} testID="messages-empty">
                            <Ionicons name="chatbubbles-outline" size={44} color={themeColors.text.muted} />
                            <Text style={{ ...Typography.cardTitle, color: themeColors.text.primary }}>Henüz mesajın yok</Text>
                            <Text style={{ ...Typography.body, color: themeColors.text.muted, textAlign: 'center' }}>
                                Ekipler sekmesinden biriyle eşleş ya da bir proje sahibine mesaj gönder; sohbetlerin burada görünür.
                            </Text>
                            <TouchableOpacity
                                onPress={onNewMessage}
                                style={{ marginTop: 6, paddingHorizontal: 20, minHeight: 48, borderRadius: 12, justifyContent: 'center', backgroundColor: tokens.brand.orange }}
                                accessibilityRole="button"
                            >
                                <Text style={{ ...Typography.label, color: tokens.text.onAccent, fontWeight: '700' }}>Ekip arkadaşı bul</Text>
                            </TouchableOpacity>
                        </View>
                    )
                }
                keyExtractor={item => item.id}
                renderItem={renderChatItem}
                contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />

            <CreateGroupRoomModal 
                visible={isGroupModalVisible}
                onClose={() => setIsGroupModalVisible(false)}
                onCreateRoom={handleCreateRoom}
            />
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingBottom: 16,
    },
    headerTitle: {
        ...Typography.h2,
    },
    headerActions: {
        flexDirection: 'row',
        gap: 16,
    },
    iconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    projectsSection: {
        paddingVertical: 16,
    },
    sectionTitle: {
        ...Typography.h3,
    },
    projectsScroll: {
        paddingHorizontal: 24,
        gap: 16,
    },
    projectRoomBtn: {
        alignItems: 'center',
        width: 72,
    },
    projectRoomAvatar: {
        width: 64,
        height: 64,
        borderRadius: 24,
        backgroundColor: tokens.brand.orangeSubtle,
        borderWidth: 1,
        borderColor: tokens.border.orangeActive,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    projectRoomTitle: {
        ...Typography.caption,
        textAlign: 'center',
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 12,
    },
    avatarContainer: {
        marginRight: 16,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: tokens.semantic.success,
        borderWidth: 2,
    },
    chatContent: {
        flex: 1,
        justifyContent: 'center',
    },
    chatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    chatName: {
        ...Typography.bodyLarge,
        fontWeight: '600',
    },
    chatNameUnread: {
        fontWeight: '800',
    },
    chatTime: {
        ...Typography.caption,
    },
    chatTimeUnread: {
        color: tokens.brand.orange,
        fontWeight: '600',
    },
    chatMessage: {
        ...Typography.body,
    },
    chatMessageUnread: {
        fontWeight: '600',
    },
    unreadDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: tokens.brand.orange,
        marginLeft: 12,
    }
}));
