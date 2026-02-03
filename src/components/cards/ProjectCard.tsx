/**
 * ProjectCard Component - PREMIUM EDITION
 * 
 * Ana sayfada proje listesi için premium kart bileşeni.
 * Hover efektleri, glow, daha kalın kenarlar ve canlı renkler.
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Image, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from '../ui/GlassCard';
import { Badge, CategoryBadge } from '../ui/Badge';
import { UserAvatar, AvatarGroup } from './UserAvatar';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/theme';

export interface Project {
    id: string;
    title: string;
    description: string;
    category: keyof typeof Colors.categories;
    technologies: string[];
    owner: {
        name: string;
        avatar?: string;
        role?: string;
    };
    members?: Array<{ name: string; avatar?: string }>;
    image?: string;
    isLiked?: boolean;
    likesCount?: number;
    applicationsCount?: number;
    postedAt: string;
    isRemote?: boolean;
    duration?: string;
    status?: 'open' | 'closed' | 'rejected';
}

interface ProjectCardProps {
    project: Project;
    onPress: () => void;
    onLike?: () => void;
    onSimilarProjects?: () => void;
    variant?: 'default' | 'compact' | 'featured';
}

export function ProjectCard({
    project,
    onPress,
    onLike,
    onSimilarProjects,
    variant = 'default',
}: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);
    const [isLikeHovered, setIsLikeHovered] = useState(false);

    const {
        title,
        description,
        category,
        technologies,
        owner,
        members = [],
        image,
        isLiked = false,
        likesCount = 0,
        postedAt,
        isRemote,
        duration,
        status = 'open',
    } = project;

    const webEvents = Platform.OS === 'web' ? {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    } : {};

    const likeWebEvents = Platform.OS === 'web' ? {
        onMouseEnter: () => setIsLikeHovered(true),
        onMouseLeave: () => setIsLikeHovered(false),
    } : {};

    const isClosed = status === 'closed' || status === 'rejected';

    if (variant === 'compact') {
        return (
            <Pressable
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                {...webEvents}
            >
                <View style={[
                    styles.compactCard,
                    isHovered && styles.cardHovered,
                    isPressed && styles.cardPressed,
                ]}>
                    <View style={styles.compactHeader}>
                        <CategoryBadge category={category} />
                        <Text style={styles.timeText}>{postedAt}</Text>
                    </View>
                    <Text style={styles.compactTitle} numberOfLines={2}>{title}</Text>
                    <View style={styles.techRow}>
                        {technologies.slice(0, 2).map((tech, index) => (
                            <Badge key={index} label={tech} size="sm" variant="skill" />
                        ))}
                    </View>
                </View>
            </Pressable>
        );
    }

    if (variant === 'featured') {
        return (
            <Pressable
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                {...webEvents}
            >
                <View style={[
                    styles.featuredCard,
                    isHovered && styles.featuredHovered,
                    isPressed && styles.cardPressed,
                ]}>
                    {image && (
                        <Image source={{ uri: image }} style={styles.featuredImage} />
                    )}
                    <View style={styles.featuredOverlay} />
                    <View style={styles.featuredGlow} />
                    <View style={styles.featuredContent}>
                        <CategoryBadge category={category} />
                        <Text style={styles.featuredTitle} numberOfLines={2}>{title}</Text>
                        <Text style={styles.featuredDescription} numberOfLines={2}>
                            {description}
                        </Text>
                    </View>
                </View>
            </Pressable>
        );
    }

    return (
        <Pressable
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            {...webEvents}
        >
            <View style={[
                styles.card,
                isHovered && styles.cardHovered,
                isPressed && styles.cardPressed,
                isClosed && styles.cardClosed,
            ]}>
                {/* Closed/Rejected overlay */}
                {isClosed && (
                    <View style={styles.closedOverlay}>
                        <View style={styles.closedBadge}>
                            <Ionicons
                                name={status === 'rejected' ? 'close-circle' : 'lock-closed'}
                                size={16}
                                color={Colors.text.primary}
                            />
                            <Text style={styles.closedText}>
                                {status === 'rejected' ? 'Reddedildi' : 'Kapatıldı'}
                            </Text>
                        </View>
                    </View>
                )}

                {/* Header: Category & Like */}
                <View style={styles.header}>
                    <CategoryBadge category={category} />
                    <Pressable
                        onPress={onLike}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        {...likeWebEvents}
                        style={[
                            styles.likeButton,
                            isLikeHovered && styles.likeButtonHovered,
                        ]}
                    >
                        <Ionicons
                            name={isLiked ? 'heart' : 'heart-outline'}
                            size={24}
                            color={isLiked ? Colors.semantic.error : isLikeHovered ? Colors.powerOrange : Colors.text.secondary}
                        />
                        {likesCount > 0 && (
                            <Text style={styles.likesCount}>{likesCount}</Text>
                        )}
                    </Pressable>
                </View>

                {/* Title & Description */}
                <Text style={styles.title} numberOfLines={2}>{title}</Text>
                <Text style={styles.description} numberOfLines={3}>{description}</Text>

                {/* Technologies */}
                <View style={styles.techRow}>
                    {technologies.slice(0, 3).map((tech, index) => (
                        <Badge key={index} label={tech} size="sm" variant="skill" />
                    ))}
                    {technologies.length > 3 && (
                        <Badge label={`+${technologies.length - 3}`} size="sm" variant="outline" />
                    )}
                </View>

                {/* Meta Info */}
                {(isRemote || duration) && (
                    <View style={styles.metaRow}>
                        {isRemote && (
                            <View style={styles.metaItem}>
                                <Ionicons name="globe-outline" size={16} color={Colors.powerCyan} />
                                <Text style={styles.metaText}>Uzaktan</Text>
                            </View>
                        )}
                        {duration && (
                            <View style={styles.metaItem}>
                                <Ionicons name="time-outline" size={16} color={Colors.powerGold} />
                                <Text style={styles.metaText}>{duration}</Text>
                            </View>
                        )}
                    </View>
                )}

                {/* Footer: Owner & Time */}
                <View style={styles.footer}>
                    <View style={styles.ownerRow}>
                        <UserAvatar source={owner.avatar} name={owner.name} size="sm" />
                        <View style={styles.ownerInfo}>
                            <Text style={styles.ownerName}>{owner.name}</Text>
                            {owner.role && <Text style={styles.ownerRole}>{owner.role}</Text>}
                        </View>
                    </View>
                    <Text style={styles.timeText}>{postedAt}</Text>
                </View>

                {/* Team Members (if any) */}
                {members.length > 0 && (
                    <View style={styles.membersRow}>
                        <AvatarGroup users={members} max={4} size="xs" />
                        <Text style={styles.membersText}>
                            {members.length} kişi ekipte
                        </Text>
                    </View>
                )}

                {/* Similar Projects Button for closed/rejected */}
                {isClosed && onSimilarProjects && (
                    <Pressable
                        onPress={onSimilarProjects}
                        style={styles.similarButton}
                    >
                        <Ionicons name="search-outline" size={18} color={Colors.powerOrange} />
                        <Text style={styles.similarButtonText}>Benzer Projeleri Gör</Text>
                        <Ionicons name="chevron-forward" size={18} color={Colors.powerOrange} />
                    </Pressable>
                )}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    // Default Card - Premium Styling
    card: {
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius['2xl'],
        borderWidth: 2,
        borderColor: Colors.glass.border,
        padding: Spacing.xl,
        marginBottom: Spacing.lg,
        ...Shadows.card,
    },
    cardHovered: {
        backgroundColor: Colors.glass.backgroundHover,
        borderColor: Colors.powerOrange,
        ...Shadows.cardHover,
        transform: [{ scale: 1.01 }],
    },
    cardPressed: {
        transform: [{ scale: 0.99 }],
        opacity: 0.95,
    },
    cardClosed: {
        opacity: 0.7,
    },
    closedOverlay: {
        position: 'absolute',
        top: Spacing.md,
        right: Spacing.md,
        zIndex: 10,
    },
    closedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        backgroundColor: Colors.semantic.error,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.full,
    },
    closedText: {
        ...Typography.badge,
        color: Colors.text.primary,
        fontSize: 11,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    likeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        padding: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    likeButtonHovered: {
        backgroundColor: Colors.interactive.hover,
    },
    likesCount: {
        ...Typography.caption,
        color: Colors.text.secondary,
        fontWeight: '600',
    },
    title: {
        ...Typography.cardTitle,
        color: Colors.text.primary,
        marginBottom: Spacing.sm,
    },
    description: {
        ...Typography.body,
        color: Colors.text.secondary,
        marginBottom: Spacing.lg,
        lineHeight: 24,
    },
    techRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
        marginBottom: Spacing.lg,
    },
    metaRow: {
        flexDirection: 'row',
        gap: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    metaText: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: Spacing.lg,
        borderTopWidth: 2,
        borderTopColor: Colors.glass.border,
    },
    ownerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
    },
    ownerInfo: {
        gap: 2,
    },
    ownerName: {
        ...Typography.bodyMedium,
        color: Colors.text.primary,
        fontWeight: '700',
    },
    ownerRole: {
        ...Typography.caption,
        color: Colors.text.tertiary,
    },
    timeText: {
        ...Typography.caption,
        color: Colors.text.muted,
        fontWeight: '500',
    },
    membersRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        marginTop: Spacing.lg,
        paddingTop: Spacing.md,
    },
    membersText: {
        ...Typography.bodySmall,
        color: Colors.text.tertiary,
        fontWeight: '500',
    },
    similarButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.sm,
        marginTop: Spacing.lg,
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.lg,
        backgroundColor: Colors.interactive.hover,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        borderColor: Colors.powerOrange,
    },
    similarButtonText: {
        ...Typography.buttonSmall,
        color: Colors.powerOrange,
        flex: 1,
        textAlign: 'center',
    },

    // Compact Card
    compactCard: {
        width: 220,
        marginRight: Spacing.lg,
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.xl,
        borderWidth: 2,
        borderColor: Colors.glass.border,
        padding: Spacing.lg,
        ...Shadows.sm,
    },
    compactHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    compactTitle: {
        ...Typography.bodyMedium,
        color: Colors.text.primary,
        marginBottom: Spacing.md,
        fontWeight: '700',
    },

    // Featured Card
    featuredCard: {
        height: 240,
        borderRadius: BorderRadius['2xl'],
        overflow: 'hidden',
        marginBottom: Spacing.lg,
        borderWidth: 2,
        borderColor: Colors.glass.border,
        ...Shadows.lg,
    },
    featuredHovered: {
        borderColor: Colors.powerOrange,
        ...Shadows.cardHover,
        transform: [{ scale: 1.02 }],
    },
    featuredImage: {
        ...StyleSheet.absoluteFillObject,
        resizeMode: 'cover',
    },
    featuredOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 24, 41, 0.8)',
    },
    featuredGlow: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
        backgroundColor: 'rgba(255, 122, 0, 0.15)',
    },
    featuredContent: {
        flex: 1,
        padding: Spacing.xl,
        justifyContent: 'flex-end',
    },
    featuredTitle: {
        ...Typography.h4,
        color: Colors.text.primary,
        marginTop: Spacing.md,
        marginBottom: Spacing.sm,
    },
    featuredDescription: {
        ...Typography.body,
        color: Colors.text.secondary,
    },
});
