/**
 * MessageBubble Component
 * 
 * Sohbet ekranı için mesaj baloncuğu.
 * Gönderen/alıcı, zaman, dosya eki desteği.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, getColors } from '@/theme';
import { useTheme } from '@/context';
import { makeStyles } from '@/theme/makeStyles';

export interface Message {
    id: string;
    text: string;
    timestamp: string;
    isOwn: boolean;
    isRead?: boolean;
    attachment?: {
        type: 'image' | 'file' | 'link';
        name: string;
        size?: string;
        url?: string;
    };
}

interface MessageBubbleProps {
    message: Message;
    showTimestamp?: boolean;
    onAttachmentPress?: () => void;
}

export function MessageBubble({
    message,
    showTimestamp = true,
    onAttachmentPress,
}: MessageBubbleProps) {
    const styles = useStyles();
    const { text, timestamp, isOwn, isRead, attachment } = message;
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const renderAttachment = () => {
        if (!attachment) return null;

        const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            image: 'image-outline',
            file: 'document-outline',
            link: 'link-outline',
        };

        return (
            <TouchableOpacity
                onPress={onAttachmentPress}
                style={[styles.attachment, isOwn && styles.attachmentOwn]}
            >
                <View style={styles.attachmentIcon}>
                    <Ionicons
                        name={icons[attachment.type]}
                        size={24}
                        color={themeColors.powerOrange}
                    />
                </View>
                <View style={styles.attachmentInfo}>
                    <Text style={styles.attachmentName} numberOfLines={1}>
                        {attachment.name}
                    </Text>
                    {attachment.size && (
                        <Text style={styles.attachmentSize}>{attachment.size}</Text>
                    )}
                </View>
                <Ionicons
                    name="download-outline"
                    size={20}
                    color={themeColors.text.secondary}
                />
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, isOwn && styles.containerOwn]}>
            <View style={[styles.bubble, isOwn ? styles.bubbleOwn : [styles.bubbleOther, { backgroundColor: themeColors.glass.background }]]}>
                {attachment && renderAttachment()}
                {text && (
                    <Text style={[styles.text, { color: themeColors.text.primary }, isOwn && styles.textOwn]}>{text}</Text>
                )}
                {showTimestamp && (
                    <View style={styles.footer}>
                        <Text style={[styles.timestamp, { color: themeColors.text.muted }, isOwn && styles.timestampOwn]}>
                            {timestamp}
                        </Text>
                        {isOwn && (
                            <Ionicons
                                name={isRead ? 'checkmark-done' : 'checkmark'}
                                size={16}
                                color={isRead ? themeColors.powerGold : themeColors.text.muted}
                                style={styles.readIcon}
                            />
                        )}
                    </View>
                )}
            </View>
        </View>
    );
}

// Tarih ayırıcı
export function DateSeparator({ date }: { date: string }) {
    const styles = useStyles();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    return (
        <View style={styles.dateSeparator}>
            <View style={[styles.dateLine, { backgroundColor: themeColors.glass.border }]} />
            <Text style={[styles.dateText, { color: themeColors.text.muted }]}>{date}</Text>
            <View style={[styles.dateLine, { backgroundColor: themeColors.glass.border }]} />
        </View>
    );
}

// Sistem mesajı (örn: "Ahmet gruba katıldı")
export function SystemMessage({ text }: { text: string }) {
    const styles = useStyles();
    return (
        <View style={styles.systemMessage}>
            <Text style={styles.systemText}>{text}</Text>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flexDirection: 'row',
        marginBottom: Spacing.sm,
        paddingHorizontal: Spacing.base,
    },
    containerOwn: {
        justifyContent: 'flex-end',
    },
    bubble: {
        maxWidth: '80%',
        paddingHorizontal: Spacing.base,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.xl,
    },
    bubbleOther: {
        borderBottomLeftRadius: BorderRadius.sm,
    },
    bubbleOwn: {
        backgroundColor: Colors.powerBlue,
        borderBottomRightRadius: BorderRadius.sm,
    },
    text: {
        ...Typography.body,
    },
    textOwn: {
        color: tokens.text.onAccent,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginTop: Spacing.xs,
    },
    timestamp: {
        ...Typography.caption,
    },
    timestampOwn: {
        color: 'rgba(255, 255, 255, 0.7)',
    },
    readIcon: {
        marginLeft: 4,
    },

    // Attachment
    attachment: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.glass.background,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.sm,
        gap: Spacing.md,
    },
    attachmentOwn: {
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
    },
    attachmentIcon: {
        width: 40,
        height: 40,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.glass.backgroundHover,
        alignItems: 'center',
        justifyContent: 'center',
    },
    attachmentInfo: {
        flex: 1,
    },
    attachmentName: {
        ...Typography.bodySmall,
        color: Colors.text.primary,
        fontWeight: '600',
    },
    attachmentSize: {
        ...Typography.caption,
        color: Colors.text.muted,
        marginTop: 2,
    },

    // Date Separator
    dateSeparator: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.lg,
        paddingHorizontal: Spacing.xl,
    },
    dateLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.glass.border,
    },
    dateText: {
        ...Typography.caption,
        color: Colors.text.muted,
        paddingHorizontal: Spacing.md,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },

    // System Message
    systemMessage: {
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.xl,
    },
    systemText: {
        ...Typography.caption,
        color: Colors.text.muted,
        fontStyle: 'italic',
    },
}));
