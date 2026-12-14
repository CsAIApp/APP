/**
 * ChatScreen
 * 
 * 1-1 veya grup sohbet ekranı.
 */

import React, { useEffect, useState, useRef } from 'react';
import { isApiConfigured } from '@/api/client';
import { fetchMessages, sendMessage as sendServerMessage, type ServerMessage } from '@/api/data';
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

import { getColors } from '@/theme';
import { useGlobalState, useTheme } from '@/context';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface ChatScreenProps {
    conversationId: string;
    userName: string;
    userAvatar?: string;
    isOnline?: boolean;
    onBack: () => void;
    onSendMessage?: (message: string) => void;
    onAttachment?: () => void;
    onCall?: () => void;
    onVideoCall?: () => void;
}

export function ChatScreen({
    conversationId,
    userName,
    userAvatar,
    isOnline,
    onBack,
    onSendMessage,
    onAttachment,
    onCall,
    onVideoCall,
}: ChatScreenProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const { state, setState } = useGlobalState();
    const [message, setMessage] = useState('');
    const flatListRef = useRef<FlatList>(null);

    const thread = state.messages.find(m => m.id === conversationId);

    // Gerçek sunucu: conversationId = karşıdaki kullanıcının id'si
    const [serverMsgs, setServerMsgs] = useState<ServerMessage[]>([]);
    const [sendError, setSendError] = useState<string | null>(null);
    const lastAt = useRef<string | undefined>(undefined);
    useEffect(() => {
        if (!isApiConfigured || !conversationId) return;
        let alive = true;
        const merge = (list: ServerMessage[] | null) => {
            if (!alive || !list?.length) return;
            setServerMsgs((prev) => {
                const seen = new Set(prev.map((m) => String(m.id)));
                const next = [...prev, ...list.filter((m) => !seen.has(String(m.id)))];
                lastAt.current = next[next.length - 1]?.sentAt;
                return next;
            });
        };
        fetchMessages(conversationId).then(merge).catch(() => {});
        // Açık sohbette ~4 sn'de bir yeni mesajları çek
        const timer = setInterval(() => {
            fetchMessages(conversationId, lastAt.current).then(merge).catch(() => {});
        }, 4000);
        return () => {
            alive = false;
            clearInterval(timer);
        };
    }, [conversationId]);

    // Group messages with date separators (simple mock logic for dates)
    const formattedMessages: Array<Message | { type: 'date'; date: string }> = isApiConfigured
        ? []
        : [{ type: 'date', date: 'BUGÜN' }];

    if (isApiConfigured) {
        let lastDay = '';
        serverMsgs.forEach((m) => {
            const d = new Date(m.sentAt);
            const day = d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
            if (day !== lastDay) {
                formattedMessages.push({ type: 'date', date: day.toLocaleUpperCase('tr-TR') });
                lastDay = day;
            }
            formattedMessages.push({
                id: String(m.id),
                text: m.content,
                timestamp: d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
                isOwn: m.senderId === state.user?.id,
                isRead: false,
            });
        });
    } else if (thread) {
        thread.messages.forEach(msg => {
            formattedMessages.push({
                id: msg.id,
                text: msg.text,
                timestamp: new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isOwn: msg.senderId === state.user?.id,
                isRead: msg.status === 'read'
            });
        });
    }

    const handleSend = () => {
        if (message.trim() && isApiConfigured) {
            const text = message.trim();
            setMessage('');
            setSendError(null);
            const optimistic: ServerMessage = {
                id: `local-${Date.now()}`,
                senderId: state.user?.id ?? '',
                receiverId: conversationId,
                content: text,
                sentAt: new Date().toISOString(),
            };
            setServerMsgs((prev) => [...prev, optimistic]);
            sendServerMessage(conversationId, text)
                .then(() => fetchMessages(conversationId))
                .then((list) => {
                    if (list) {
                        setServerMsgs(list);
                        lastAt.current = list[list.length - 1]?.sentAt;
                    }
                })
                .catch((e: any) => {
                    setServerMsgs((prev) => prev.filter((m) => m.id !== optimistic.id));
                    setMessage(text);
                    setSendError(e?.message || 'Mesaj gönderilemedi.');
                });
            return;
        }
        if (message.trim()) {
            if (onSendMessage) {
                onSendMessage(message.trim());
            } else {
                // If not explicitly handled by wrapper, append locally to global state
                if (thread && state.user) {
                    const newMsg = {
                        id: `m${Date.now()}`,
                        senderId: state.user.id,
                        text: message.trim(),
                        time: Date.now(),
                        status: 'sent' as const
                    };
                    const updatedThreads = state.messages.map(t => 
                        t.id === thread.id ? { ...t, messages: [...t.messages, newMsg] } : t
                    );
                    setState({ messages: updatedThreads });
                }
            }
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
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            {/* Header */}
            <Header
                showBack
                onBack={onBack}
                rightActions={[]}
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
                            <Text style={[styles.headerName, { color: themeColors.text.primary }]}>{userName}</Text>
                            <Text style={[styles.headerStatus, { color: themeColors.text.secondary }]}>
                                {isApiConfigured ? 'TeamLink' : isOnline ? t('chat.online') : t('chat.lastSeen')}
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
                    data={formattedMessages}
                    keyExtractor={(item, index) => ('id' in item ? item.id : `date-${index}`)}
                    renderItem={renderItem}
                    contentContainerStyle={styles.messagesList}
                    showsVerticalScrollIndicator={false}
                    inverted={false}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                    ListEmptyComponent={
                        <Text style={{ ...Typography.body, color: themeColors.text.muted, textAlign: 'center', marginTop: 40, paddingHorizontal: 32 }}>
                            Henüz mesaj yok. İlk mesajı sen gönder!
                        </Text>
                    }
                />
                {sendError ? (
                    <Text style={{ ...Typography.label, color: tokens.semantic.danger, textAlign: 'center', paddingVertical: 6 }}>{sendError}</Text>
                ) : null}

                {/* Input */}
                <View style={[styles.inputContainer, { paddingBottom: insets.bottom + Spacing.sm, backgroundColor: themeColors.background.primary, borderTopColor: themeColors.glass.border }]}>
                    <View style={[styles.textInputWrapper, { backgroundColor: themeColors.glass.background }]}>
                        <TextInput
                            style={[styles.textInput, { color: themeColors.text.primary }]}
                            placeholder={t('chat.messagePlaceholder')}
                            placeholderTextColor={themeColors.text.muted}
                            value={message}
                            onChangeText={setMessage}
                            multiline
                            maxLength={1000}
                        />
                    </View>

                    <TouchableOpacity
                        onPress={handleSend}
                        style={[styles.sendButton, message.trim() && { backgroundColor: themeColors.powerOrange }]}
                        disabled={!message.trim()}
                    >
                        <Ionicons
                            name="send"
                            size={20}
                            color={message.trim() ? tokens.text.onAccent : themeColors.text.muted}
                        />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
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
        minHeight: 24,
        maxHeight: 100,
        paddingTop: Platform.OS === 'ios' ? 4 : 0,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: Spacing.xs,
    },
}));
