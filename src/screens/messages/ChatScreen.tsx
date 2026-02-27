/**
 * ChatScreen
 * 
 * 1-1 veya grup sohbet ekranı.
 */

import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
    Header,
    UserAvatar,
    MessageBubble,
    DateSeparator,
    type Message,
} from '@/components';
import { Colors, Typography, Spacing, BorderRadius } from '@/theme';

const mockMessages: Array<Message | { type: 'date'; date: string }> = [
    { type: 'date', date: 'BUGÜN' },
    {
        id: '1',
        text: 'Merhaba! Mühendislik projesi için ekip arkadaşı arıyordun, hala güncel mi?',
        timestamp: '14:20',
        isOwn: false,
    },
    {
        id: '2',
        text: 'Evet, kesinlikle! Özellikle veri analitiği kısmında desteğe ihtiyacımız var.',
        timestamp: '14:22',
        isOwn: true,
        isRead: true,
    },
    {
        id: '3',
        text: 'Geçmişte yaptığım benzer bir projeyi şuradan inceleyebilirsin:',
        timestamp: '14:25',
        isOwn: false,
        attachment: {
            type: 'file',
            name: 'Data_Analysis_Final.pdf',
            size: '2.4 MB',
        },
    },
    {
        id: '4',
        text: 'Harika görünüyor! Detayları konuşmak için yarın kütüphanede buluşalım mı?',
        timestamp: '14:28',
        isOwn: true,
        isRead: true,
    },
];

interface ChatScreenProps {
    conversationId: string;
    userName: string;
    userAvatar?: string;
    isOnline?: boolean;
    onBack: () => void;
    onSendMessage: (message: string) => void;
    onAttachment: () => void;
    onCall: () => void;
    onVideoCall: () => void;
}

export function ChatScreen({
    userName,
    userAvatar,
    isOnline,
    onBack,
    onSendMessage,
    onAttachment,
    onCall,
    onVideoCall,
}: ChatScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const [message, setMessage] = useState('');
    const flatListRef = useRef<FlatList>(null);

    const handleSend = () => {
        if (message.trim()) {
            onSendMessage(message.trim());
            setMessage('');
        }
    };

    const renderItem = ({ item }: { item: Message | { type: 'date'; date: string } }) => {
        if ('type' in item && item.type === 'date') {
            return <DateSeparator date={item.date} />;
        }
        return <MessageBubble message={item as Message} />;
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <Header
                showBack
                onBack={onBack}
                rightActions={[
                    { icon: 'call-outline', onPress: onCall },
                    { icon: 'ellipsis-vertical', onPress: () => { } },
                ]}
                titleComponent={
                    <TouchableOpacity style={styles.headerTitle} activeOpacity={0.7}>
                        <UserAvatar
                            source={userAvatar}
                            name={userName}
                            size="sm"
                            showStatus={isOnline}
                            status={isOnline ? 'online' : 'offline'}
                        />
                        <View style={styles.headerInfo}>
                            <Text style={styles.headerName}>{userName}</Text>
                            <Text style={styles.headerStatus}>
                                {isOnline ? t('chat.online') : t('chat.lastSeen')}
                            </Text>
                        </View>
                    </TouchableOpacity>
                }
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
                keyboardVerticalOffset={0}
            >
                {/* Messages */}
                <FlatList
                    ref={flatListRef}
                    data={mockMessages}
                    keyExtractor={(item, index) => ('id' in item ? item.id : `date-${index}`)}
                    renderItem={renderItem}
                    contentContainerStyle={styles.messagesList}
                    showsVerticalScrollIndicator={false}
                    inverted={false}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                />

                {/* Input */}
                <View style={[styles.inputContainer, { paddingBottom: insets.bottom + Spacing.sm }]}>
                    <TouchableOpacity onPress={() => { }} style={styles.iconButton}>
                        <Ionicons name="happy-outline" size={24} color={Colors.text.secondary} />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onAttachment} style={styles.iconButton}>
                        <Ionicons name="attach-outline" size={24} color={Colors.text.secondary} />
                    </TouchableOpacity>

                    <View style={styles.textInputWrapper}>
                        <TextInput
                            style={styles.textInput}
                            placeholder={t('chat.messagePlaceholder')}
                            placeholderTextColor={Colors.text.muted}
                            value={message}
                            onChangeText={setMessage}
                            multiline
                            maxLength={1000}
                        />
                    </View>

                    <TouchableOpacity
                        onPress={handleSend}
                        style={[styles.sendButton, message.trim() && styles.sendButtonActive]}
                        disabled={!message.trim()}
                    >
                        <Ionicons
                            name="send"
                            size={20}
                            color={message.trim() ? Colors.text.primary : Colors.text.muted}
                        />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    headerTitle: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    headerInfo: {
        gap: 2,
    },
    headerName: {
        ...Typography.bodyMedium,
        color: Colors.text.primary,
    },
    headerStatus: {
        ...Typography.caption,
        color: Colors.text.muted,
    },
    keyboardView: {
        flex: 1,
    },
    messagesList: {
        paddingVertical: Spacing.base,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: Spacing.sm,
        paddingTop: Spacing.sm,
        borderTopWidth: 1,
        borderTopColor: Colors.glass.border,
        backgroundColor: Colors.background.primary,
        gap: Spacing.xs,
    },
    iconButton: {
        padding: Spacing.sm,
    },
    textInputWrapper: {
        flex: 1,
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.xl,
        paddingHorizontal: Spacing.base,
        paddingVertical: Spacing.sm,
        maxHeight: 120,
    },
    textInput: {
        ...Typography.body,
        color: Colors.text.primary,
        minHeight: 24,
        maxHeight: 100,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.glass.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendButtonActive: {
        backgroundColor: Colors.powerOrange,
    },
});
