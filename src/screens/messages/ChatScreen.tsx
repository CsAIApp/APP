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
    onSendMessage: (message: string) => void;
    onAttachment: () => void;
    onCall: () => void;
    onVideoCall: () => void;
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
    
    // Group messages with date separators (simple mock logic for dates)
    const formattedMessages: Array<Message | { type: 'date'; date: string }> = [
        { type: 'date', date: 'BUGÜN' }
    ];

    if (thread) {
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
                            <Text style={[styles.headerName, { color: themeColors.text.primary }]}>{userName}</Text>
                            <Text style={[styles.headerStatus, { color: themeColors.text.secondary }]}>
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
                    data={formattedMessages}
                    keyExtractor={(item, index) => ('id' in item ? item.id : `date-${index}`)}
                    renderItem={renderItem}
                    contentContainerStyle={styles.messagesList}
                    showsVerticalScrollIndicator={false}
                    inverted={false}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                />

                {/* Input */}
                <View style={[styles.inputContainer, { paddingBottom: insets.bottom + Spacing.sm, backgroundColor: themeColors.background.primary, borderTopColor: themeColors.glass.border }]}>
                    <TouchableOpacity onPress={() => { }} style={styles.iconButton}>
                        <Ionicons name="happy-outline" size={24} color={themeColors.text.secondary} />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onAttachment} style={styles.iconButton}>
                        <Ionicons name="attach-outline" size={24} color={themeColors.text.secondary} />
                    </TouchableOpacity>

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
