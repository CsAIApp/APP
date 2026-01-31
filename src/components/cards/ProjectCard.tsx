/**
 * ProjectCard Component
 * 
 * Ana sayfada proje listesi için kart bileşeni.
 * Kategori, başlık, açıklama, teknolojiler ve kullanıcı bilgileri.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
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
}

interface ProjectCardProps {
    project: Project;
    onPress: () => void;
    onLike?: () => void;
    variant?: 'default' | 'compact' | 'featured';
}

export function ProjectCard({
    project,
    onPress,
    onLike,
    variant = 'default',
}: ProjectCardProps) {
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
    } = project;

    if (variant === 'compact') {
        return (
            <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
                <GlassCard style={styles.compactCard}>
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
                </GlassCard>
            </TouchableOpacity>
        );
    }

    if (variant === 'featured') {
        return (
            <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
                <View style={styles.featuredCard}>
                    {image && (
                        <Image source={{ uri: image }} style={styles.featuredImage} />
                    )}
                    <View style={styles.featuredOverlay} />
                    <View style={styles.featuredContent}>
                        <CategoryBadge category={category} />
                        <Text style={styles.featuredTitle} numberOfLines={2}>{title}</Text>
                        <Text style={styles.featuredDescription} numberOfLines={2}>
                            {description}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
            <GlassCard style={styles.card} padding="lg">
                {/* Header: Category & Like */}
                <View style={styles.header}>
                    <CategoryBadge category={category} />
                    <TouchableOpacity onPress={onLike} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Ionicons
                            name={isLiked ? 'heart' : 'heart-outline'}
                            size={22}
                            color={isLiked ? Colors.semantic.error : Colors.text.secondary}
                        />
                    </TouchableOpacity>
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
                                <Ionicons name="globe-outline" size={14} color={Colors.text.tertiary} />
                                <Text style={styles.metaText}>Uzaktan</Text>
                            </View>
                        )}
                        {duration && (
                            <View style={styles.metaItem}>
                                <Ionicons name="time-outline" size={14} color={Colors.text.tertiary} />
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
            </GlassCard>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    // Default Card
    card: {
        marginBottom: Spacing.base,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    title: {
        ...Typography.cardTitle,
        color: Colors.text.primary,
        marginBottom: Spacing.sm,
    },
    description: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        marginBottom: Spacing.md,
        lineHeight: 20,
    },
    techRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
    },
    metaRow: {
        flexDirection: 'row',
        gap: Spacing.base,
        marginBottom: Spacing.md,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        ...Typography.caption,
        color: Colors.text.tertiary,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: Spacing.md,
        borderTopWidth: 1,
        borderTopColor: Colors.glass.border,
    },
    ownerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    ownerInfo: {
        gap: 2,
    },
    ownerName: {
        ...Typography.bodySmall,
        color: Colors.text.primary,
        fontWeight: '600',
    },
    ownerRole: {
        ...Typography.caption,
        color: Colors.text.tertiary,
    },
    timeText: {
        ...Typography.caption,
        color: Colors.text.muted,
    },
    membersRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginTop: Spacing.md,
        paddingTop: Spacing.sm,
    },
    membersText: {
        ...Typography.caption,
        color: Colors.text.tertiary,
    },

    // Compact Card
    compactCard: {
        width: 200,
        marginRight: Spacing.md,
    },
    compactHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    compactTitle: {
        ...Typography.bodyMedium,
        color: Colors.text.primary,
        marginBottom: Spacing.sm,
    },

    // Featured Card
    featuredCard: {
        height: 200,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        marginBottom: Spacing.base,
        ...Shadows.lg,
    },
    featuredImage: {
        ...StyleSheet.absoluteFillObject,
        resizeMode: 'cover',
    },
    featuredOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 45, 80, 0.7)',
    },
    featuredContent: {
        flex: 1,
        padding: Spacing.lg,
        justifyContent: 'flex-end',
    },
    featuredTitle: {
        ...Typography.h4,
        color: Colors.text.primary,
        marginTop: Spacing.sm,
        marginBottom: Spacing.xs,
    },
    featuredDescription: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
    },
});
