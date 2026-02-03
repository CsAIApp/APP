/**
 * ProjectDetailScreen
 * 
 * Proje detay sayfası - Proje bilgileri, başvuru yapma
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
    Header,
    GlassCard,
    Badge,
    UserAvatar,
    GradientButton,
} from '@/components';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/theme';

// Mock proje verisi
const mockProjectDetail = {
    id: '1',
    title: 'Kampüs Etkinlik Ağı',
    description: 'Üniversite öğrencileri için kampüste düzenlenen etkinlikleri keşfetme, katılma ve organize etme platformu. React Native ile mobil uygulama geliştiriyoruz.',
    category: 'mobil',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'Node.js', 'Figma'],
    owner: {
        name: 'Elif Yıldırım',
        avatar: 'https://i.pravatar.cc/150?img=5',
        role: 'Proje Yöneticisi',
        university: 'Koç Üniversitesi',
    },
    members: [
        { name: 'Ahmet', avatar: 'https://i.pravatar.cc/150?img=12' },
        { name: 'Zeynep', avatar: 'https://i.pravatar.cc/150?img=9' },
    ],
    requirements: [
        'React Native deneyimi',
        'UI/UX tasarım bilgisi',
        'Takım çalışmasına yatkınlık',
    ],
    openPositions: ['Frontend Developer', 'UI Designer'],
    duration: '3 Ay',
    isRemote: true,
    applicationsCount: 12,
    postedAt: '2 gün önce',
    status: 'open' as const,
};

interface ProjectDetailScreenProps {
    projectId: string;
    onBack: () => void;
    onApply: () => void;
    onContact: () => void;
    onShare: () => void;
}

export function ProjectDetailScreen({
    projectId,
    onBack,
    onApply,
    onContact,
    onShare,
}: ProjectDetailScreenProps) {
    const insets = useSafeAreaInsets();
    const [isLiked, setIsLiked] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const project = mockProjectDetail;

    const webEvents = Platform.OS === 'web' ? {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    } : {};

    return (
        <View style={styles.container}>
            <LinearGradient colors={['#0052A3', '#001829']} style={styles.headerGradient}>
                <Header
                    title=""
                    transparent
                    showBack
                    onBack={onBack}
                    rightActions={[
                        { icon: 'share-outline', onPress: onShare },
                        {
                            icon: isLiked ? 'heart' : 'heart-outline',
                            onPress: () => setIsLiked(!isLiked),
                        },
                    ]}
                />
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Project Header */}
                <View style={styles.projectHeader}>
                    <Badge
                        label={project.category.toUpperCase()}
                        variant="premium"
                        size="md"
                    />
                    <Text style={styles.title}>{project.title}</Text>
                    <View style={styles.metaRow}>
                        {project.isRemote && (
                            <View style={styles.metaItem}>
                                <Ionicons name="globe-outline" size={18} color={Colors.powerCyan} />
                                <Text style={styles.metaText}>Uzaktan</Text>
                            </View>
                        )}
                        <View style={styles.metaItem}>
                            <Ionicons name="time-outline" size={18} color={Colors.powerGold} />
                            <Text style={styles.metaText}>{project.duration}</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Ionicons name="people-outline" size={18} color={Colors.powerOrange} />
                            <Text style={styles.metaText}>{project.applicationsCount} başvuru</Text>
                        </View>
                    </View>
                </View>

                {/* Description */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>PROJE AÇIKLAMASI</Text>
                    <Text style={styles.description}>{project.description}</Text>
                </View>

                {/* Technologies */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>TEKNOLOJİLER</Text>
                    <View style={styles.techGrid}>
                        {project.technologies.map((tech, index) => (
                            <Badge key={index} label={tech} variant="skill" size="md" />
                        ))}
                    </View>
                </View>

                {/* Open Positions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>AÇIK POZİSYONLAR</Text>
                    {project.openPositions.map((position, index) => (
                        <GlassCard
                            key={index}
                            style={styles.positionCard}
                            variant="accent"
                            padding="md"
                        >
                            <View style={styles.positionRow}>
                                <Ionicons name="briefcase-outline" size={20} color={Colors.powerOrange} />
                                <Text style={styles.positionText}>{position}</Text>
                                <Ionicons name="chevron-forward" size={20} color={Colors.text.muted} />
                            </View>
                        </GlassCard>
                    ))}
                </View>

                {/* Requirements */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>GEREKSİNİMLER</Text>
                    {project.requirements.map((req, index) => (
                        <View key={index} style={styles.requirementRow}>
                            <Ionicons name="checkmark-circle" size={20} color={Colors.semantic.success} />
                            <Text style={styles.requirementText}>{req}</Text>
                        </View>
                    ))}
                </View>

                {/* Project Owner */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>PROJE SAHİBİ</Text>
                    <GlassCard padding="lg" variant="light">
                        <View style={styles.ownerRow}>
                            <UserAvatar
                                source={project.owner.avatar}
                                name={project.owner.name}
                                size="lg"
                                showStatus
                                status="online"
                            />
                            <View style={styles.ownerInfo}>
                                <Text style={styles.ownerName}>{project.owner.name}</Text>
                                <Text style={styles.ownerRole}>{project.owner.role}</Text>
                                <Text style={styles.ownerUniversity}>{project.owner.university}</Text>
                            </View>
                            <Pressable
                                onPress={onContact}
                                style={styles.contactButton}
                                {...webEvents}
                            >
                                <Ionicons name="chatbubble-outline" size={22} color={Colors.powerOrange} />
                            </Pressable>
                        </View>
                    </GlassCard>
                </View>

                {/* Team Members */}
                {project.members.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>MEVCUT EKİP</Text>
                        <View style={styles.membersGrid}>
                            {project.members.map((member, index) => (
                                <View key={index} style={styles.memberItem}>
                                    <UserAvatar source={member.avatar} name={member.name} size="md" />
                                    <Text style={styles.memberName}>{member.name}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Fixed Apply Button */}
            <View style={[styles.applyContainer, { paddingBottom: insets.bottom + Spacing.lg }]}>
                <GradientButton
                    title="Başvur"
                    icon="send"
                    onPress={onApply}
                    size="xl"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    headerGradient: {
        paddingBottom: Spacing.lg,
    },
    scrollView: {
        flex: 1,
    },
    projectHeader: {
        padding: Spacing.xl,
        paddingTop: 0,
    },
    title: {
        ...Typography.h3,
        color: Colors.text.primary,
        marginTop: Spacing.md,
        marginBottom: Spacing.lg,
    },
    metaRow: {
        flexDirection: 'row',
        gap: Spacing.xl,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    metaText: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        fontWeight: '600',
    },
    section: {
        padding: Spacing.xl,
        paddingTop: 0,
    },
    sectionTitle: {
        ...Typography.label,
        color: Colors.text.muted,
        marginBottom: Spacing.lg,
    },
    description: {
        ...Typography.body,
        color: Colors.text.secondary,
        lineHeight: 26,
    },
    techGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    positionCard: {
        marginBottom: Spacing.sm,
    },
    positionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
    },
    positionText: {
        ...Typography.bodyMedium,
        color: Colors.text.primary,
        flex: 1,
    },
    requirementRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        marginBottom: Spacing.md,
    },
    requirementText: {
        ...Typography.body,
        color: Colors.text.secondary,
    },
    ownerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.lg,
    },
    ownerInfo: {
        flex: 1,
    },
    ownerName: {
        ...Typography.bodyMedium,
        color: Colors.text.primary,
        fontWeight: '700',
    },
    ownerRole: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
    },
    ownerUniversity: {
        ...Typography.caption,
        color: Colors.text.muted,
        marginTop: 2,
    },
    contactButton: {
        width: 48,
        height: 48,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.glass.background,
        borderWidth: 2,
        borderColor: Colors.glass.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    membersGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.lg,
    },
    memberItem: {
        alignItems: 'center',
        gap: Spacing.sm,
    },
    memberName: {
        ...Typography.caption,
        color: Colors.text.secondary,
    },
    applyContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.background.primary,
        paddingHorizontal: Spacing.xl,
        paddingTop: Spacing.lg,
        borderTopWidth: 2,
        borderTopColor: Colors.glass.border,
        ...Shadows.lg,
    },
});
