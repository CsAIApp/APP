import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Palette, Typography } from '@/theme';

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

export function MessagesScreen({ onBack, onConversationPress, onNewMessage }: MessagesScreenProps) {
    const insets = useSafeAreaInsets();

    const renderHeader = () => (
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
            <Text style={styles.headerTitle}>Mesajlar</Text>
            <View style={styles.headerActions}>
                <TouchableOpacity style={styles.iconBtn}>
                    <Ionicons name="search-outline" size={24} color={Palette.textWhite} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconBtn} onPress={onNewMessage}>
                    <Ionicons name="create-outline" size={24} color={Palette.orange} />
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderProjectRooms = () => (
        <View style={styles.projectsSection}>
            <Text style={styles.sectionTitle}>Aktif Odalar</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.projectsScroll}>
                {mockProjects.map(project => (
                    <TouchableOpacity key={project.id} style={styles.projectRoomBtn}>
                        <View style={styles.projectRoomAvatar}>
                            <Ionicons name="people" size={24} color={Palette.orange} />
                        </View>
                        <Text style={styles.projectRoomTitle} numberOfLines={1}>{project.title}</Text>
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
                <View style={styles.avatar}>
                    <Ionicons name="person" size={20} color={Palette.textBodyMuted} />
                </View>
                {item.isOnline && <View style={styles.onlineIndicator} />}
            </View>

            <View style={styles.chatContent}>
                <View style={styles.chatHeader}>
                    <Text style={[styles.chatName, item.isUnread && styles.chatNameUnread]}>{item.name}</Text>
                    <Text style={[styles.chatTime, item.isUnread && styles.chatTimeUnread]}>{item.time}</Text>
                </View>
                <Text style={[styles.chatMessage, item.isUnread && styles.chatMessageUnread]} numberOfLines={1}>
                    {item.message}
                </Text>
            </View>

            {item.isUnread && <View style={styles.unreadDotGlow} />}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.canvas }]} />
            
            {renderHeader()}
            
            {renderProjectRooms()}

            <FlatList 
                data={mockChats}
                keyExtractor={item => item.id}
                renderItem={renderChatItem}
                contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />} // Borderless spec setup
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Palette.canvas,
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
        backgroundColor: 'rgba(255,255,255,0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    projectsSection: {
        paddingVertical: 16,
    },
    sectionTitle: {
        ...Typography.h3,
        color: Palette.textBodyMuted,
        paddingHorizontal: 24,
        marginBottom: 16,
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
        backgroundColor: 'rgba(249,115,22,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(249,115,22,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    projectRoomTitle: {
        ...Typography.caption,
        color: Palette.textBody,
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
        backgroundColor: Palette.surface,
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
        backgroundColor: '#10B981',
        borderWidth: 2,
        borderColor: Palette.canvas,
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
        color: Palette.textBody,
    },
    chatNameUnread: {
        color: Palette.textWhite,
        fontWeight: '800',
    },
    chatTime: {
        ...Typography.caption,
        color: Palette.textBodyMuted,
    },
    chatTimeUnread: {
        color: Palette.orange,
        fontWeight: '600',
    },
    chatMessage: {
        ...Typography.body,
        color: Palette.textBodyMuted,
    },
    chatMessageUnread: {
        color: Palette.textBody,
        fontWeight: '600',
    },
    unreadDotGlow: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: Palette.orange,
        shadowColor: Palette.orange,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 8,
        elevation: 4,
        marginLeft: 12,
    }
});
