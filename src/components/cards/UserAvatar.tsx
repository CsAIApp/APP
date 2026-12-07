/**
 * UserAvatar Component
 * 
 * Kullanıcı profil resmi bileşeni.
 * Online durumu, boyut ve placeholder desteği.
 */

import React from 'react';
import { View, Text, StyleSheet, Image, ViewStyle, StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, ComponentSize, BorderRadius, Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useColors } from '@/context/ThemeContext';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
type OnlineStatus = 'online' | 'away' | 'busy' | 'offline';

interface UserAvatarProps {
    source?: string | null;
    name?: string;
    size?: AvatarSize;
    status?: OnlineStatus;
    showStatus?: boolean;
    badge?: string;
    style?: StyleProp<ViewStyle>;
}

export function UserAvatar({
    source,
    name = '',
    size = 'md',
    status = 'offline',
    showStatus = false,
    badge,
    style,
}: UserAvatarProps) {
    const themeColors = useColors();
    const styles = useStyles();
    const sizes: Record<AvatarSize, number> = {
        xs: ComponentSize.avatarXs,
        sm: ComponentSize.avatarSm,
        md: ComponentSize.avatarMd,
        lg: ComponentSize.avatarLg,
        xl: ComponentSize.avatarXl,
        '2xl': ComponentSize.avatar2xl,
        '3xl': ComponentSize.avatar3xl,
    };

    const avatarSize = sizes[size];
    const statusSize = Math.max(avatarSize * 0.25, 10);

    // İsimden baş harfleri al
    const getInitials = (fullName: string) => {
        const names = fullName.trim().split(' ');
        if (names.length >= 2) {
            return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
        }
        return names[0]?.slice(0, 2).toUpperCase() || '?';
    };

    const getBackgroundColor = (initials: string) => {
        // İsimlere göre tutarlı renk
        const colors = [
            themeColors.powerOrange,
            themeColors.powerBlue,
            themeColors.categories.tasarim,
            themeColors.categories.pazarlama,
            themeColors.categories.web,
            themeColors.semantic.info,
        ];
        const index = initials.charCodeAt(0) % colors.length;
        return colors[index];
    };

    const initials = getInitials(name);

    return (
        <View style={[styles.container, { width: avatarSize, height: avatarSize }, style]}>
            {source ? (
                <Image
                    source={{ uri: source }}
                    style={[
                        styles.image,
                        { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 },
                    ]}
                />
            ) : (
                <View
                    style={[
                        styles.placeholder,
                        {
                            width: avatarSize,
                            height: avatarSize,
                            borderRadius: avatarSize / 2,
                            backgroundColor: getBackgroundColor(initials),
                        },
                    ]}
                >
                    <Ionicons name="person" size={avatarSize * 0.6} color={themeColors.text.primary} />
                </View>
            )}

            {/* Online Status Indicator */}
            {showStatus && (
                <View
                    style={[
                        styles.statusIndicator,
                        {
                            width: statusSize,
                            height: statusSize,
                            borderRadius: statusSize / 2,
                            backgroundColor: status === 'online' ? themeColors.semantic.success : status === 'away' ? themeColors.semantic.warning : status === 'busy' ? themeColors.semantic.error : themeColors.text.muted,
                            borderWidth: statusSize * 0.15,
                        },
                    ]}
                />
            )}

            {/* Badge (örn: KURUCU, MENTOR) */}
            {badge && (
                <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>{badge}</Text>
                </View>
            )}
        </View>
    );
}

// Avatar grubu (birden fazla avatar yan yana)
interface AvatarGroupProps {
    users: Array<{ source?: string; name: string }>;
    max?: number;
    size?: AvatarSize;
}

export function AvatarGroup({ users, max = 4, size = 'sm' }: AvatarGroupProps) {
    const styles = useStyles();
    const visibleUsers = users.slice(0, max);
    const remaining = users.length - max;

    const sizes: Record<AvatarSize, number> = {
        xs: ComponentSize.avatarXs,
        sm: ComponentSize.avatarSm,
        md: ComponentSize.avatarMd,
        lg: ComponentSize.avatarLg,
        xl: ComponentSize.avatarXl,
        '2xl': ComponentSize.avatar2xl,
        '3xl': ComponentSize.avatar3xl,
    };

    const avatarSize = sizes[size];
    const overlap = avatarSize * 0.3;

    return (
        <View style={styles.groupContainer}>
            {visibleUsers.map((user, index) => (
                <View
                    key={index}
                    style={[
                        styles.groupAvatar,
                        { marginLeft: index > 0 ? -overlap : 0, zIndex: visibleUsers.length - index },
                    ]}
                >
                    <UserAvatar source={user.source} name={user.name} size={size} />
                </View>
            ))}

            {remaining > 0 && (
                <View
                    style={[
                        styles.remainingBadge,
                        {
                            width: avatarSize,
                            height: avatarSize,
                            borderRadius: avatarSize / 2,
                            marginLeft: -overlap,
                        },
                    ]}
                >
                    <Text style={styles.remainingText}>
                        +{remaining}
                    </Text>
                </View>
            )}
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        position: 'relative',
    },
    image: {
        resizeMode: 'cover',
    },
    placeholder: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    initials: {
        color: Colors.text.primary,
        fontWeight: '700',
    },
    statusIndicator: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        borderColor: Colors.background.primary,
    },
    badgeContainer: {
        position: 'absolute',
        bottom: -4,
        left: '50%',
        transform: [{ translateX: -20 }],
        backgroundColor: Colors.powerOrange,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
        minWidth: 40,
        alignItems: 'center',
    },
    badgeText: {
        ...Typography.caption,
        color: tokens.text.onMedia,
        textTransform: 'uppercase',
    },
    // Group styles
    groupContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    groupAvatar: {
        borderWidth: 2,
        borderColor: Colors.background.primary,
        borderRadius: 100,
    },
    remainingBadge: {
        backgroundColor: Colors.glass.background,
        borderWidth: 2,
        borderColor: Colors.background.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    remainingText: {
        ...Typography.caption,
        color: Colors.text.secondary,
    },
}));
