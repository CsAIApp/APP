/**
 * ProjectDetailScreen
 * 
 * Proje detay sayfası - Proje bilgileri, başvuru yapma.
 * Light/Dark mode uyumlu.
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    Platform,
    Alert,
    TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
    Header,
    GlassCard,
    Badge,
    UserAvatar,
    GradientButton,
    ApplicationModal,
    ContactBottomSheet,
} from '@/components';
import { Colors, getColors, Typography, Spacing, BorderRadius, Shadows } from '@/theme';
import { useTheme, useGlobalState, useToast } from '@/context';

// Fallback mock removed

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
    navigation,
}: any) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const { state, setState } = useGlobalState();
    const { showToast } = useToast();
    const [isLiked, setIsLiked] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isApplyModalVisible, setIsApplyModalVisible] = useState(false);
    const [isContactModalVisible, setIsContactModalVisible] = useState(false);

    const project = state.projects.find(p => p.id === projectId);
    
    if (!project) {
        return (
            <View style={[styles.container, { backgroundColor: themeColors.background.primary, justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: themeColors.text.primary }}>Proje bulunamadı.</Text>
            </View>
        );
    }

    const isOwner = state.user?.id === project.ownerId;
    const isMember = project.members.some(m => m.id === state.user?.id);
    const isAdmin = isOwner || (project.admins && project.admins.includes(state.user?.id || ''));

    // Light mode için farklı gradient
    const headerGradient = isDarkMode
        ? ['#0052A3', '#001829'] as const
        : ['#FFFFFF', '#F0F4F8'] as const;

    const webEvents = Platform.OS === 'web' ? {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    } : {};

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <LinearGradient colors={headerGradient} style={styles.headerGradient}>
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
                        variant="default"
                    />
                    <Text style={[styles.title, { color: themeColors.text.primary }]}>{project.name}</Text>
                    <View style={styles.metaRow}>
                        <View style={styles.metaItem}>
                            <Ionicons name="time-outline" size={18} color={Colors.powerGold} />
                            <Text style={[styles.metaText, { color: themeColors.text.secondary }]}>Proje Ekibi: {project.teamSize} Kişi</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Ionicons name="people-outline" size={18} color={Colors.powerOrange} />
                            <Text style={[styles.metaText, { color: themeColors.text.secondary }]}>{project.roles.length} Açık Rol</Text>
                        </View>
                    </View>
                </View>

                {project.isPrivate && !isAdmin && !isMember ? (
                    <View style={[styles.section, { alignItems: 'center', marginTop: 40 }]}>
                        <Ionicons name="lock-closed-outline" size={64} color={themeColors.text.muted} style={{ marginBottom: 16 }} />
                        <Text style={{ color: themeColors.text.primary, fontSize: 18, fontFamily: 'Syne-Bold', marginBottom: 8 }}>Bu Proje Gizlidir</Text>
                        <Text style={{ color: themeColors.text.muted, textAlign: 'center' }}>Proje detayları, kadro ve açıklamalar proje sahibi tarafından gizlenmiştir.</Text>
                    </View>
                ) : (
                    <>
                        {/* Description */}
                        <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('projectDetail.description')}</Text>
                    <Text style={[styles.description, { color: themeColors.text.secondary }]}>{project.description}</Text>
                    
                    <TouchableOpacity style={[styles.githubBtn, { borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0', backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF' }]} onPress={() => {}}>
                        <FontAwesome5 name="github" size={20} color={themeColors.text.primary} />
                        <Text style={[styles.githubBtnText, { color: themeColors.text.primary }]}>GitHub Reposunu İncele</Text>
                        <Ionicons name="open-outline" size={16} color={themeColors.text.muted} style={{ marginLeft: 'auto' }} />
                    </TouchableOpacity>
                </View>

                {/* Technologies */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('projectDetail.technologies')}</Text>
                    <View style={styles.techGrid}>
                        {project.stack?.map((tech: string, index: number) => (
                            <Badge key={index} label={tech} variant="outline" />
                        ))}
                    </View>
                </View>

                {/* Open Positions */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('projectDetail.openPositions')}</Text>
                    {project.roles?.map((role: any, index: number) => (
                        <GlassCard
                            key={index}
                            style={styles.positionCard}
                            padding="md"
                        >
                            <View style={styles.positionRow}>
                                <Ionicons name="briefcase-outline" size={20} color={Colors.powerOrange} />
                                <Text style={[styles.positionText, { color: themeColors.text.primary }]}>{role.title} ({role.level})</Text>
                                <Ionicons name="chevron-forward" size={20} color={themeColors.text.muted} />
                            </View>
                        </GlassCard>
                    ))}
                </View>

                {/* Project Owner */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('projectDetail.projectOwner')}</Text>
                    <GlassCard padding="lg">
                        <View style={styles.ownerRow}>
                            <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                <UserAvatar
                                    source={undefined}
                                    name={project.ownerName}
                                    size="lg"
                                    showStatus
                                    status="online"
                                />
                                <View style={styles.ownerInfo}>
                                    <Text style={[styles.ownerName, { color: themeColors.text.primary }]}>{project.ownerName}</Text>
                                    <Text style={[styles.ownerRole, { color: themeColors.text.secondary }]}>Proje Sahibi</Text>
                                </View>
                            </TouchableOpacity>
                            {!isOwner && (
                                <Pressable
                                    onPress={() => setIsContactModalVisible(true)}
                                    style={[styles.contactButton, { backgroundColor: themeColors.glass.background, borderColor: themeColors.glass.border }]}
                                    {...webEvents}
                                >
                                    <Ionicons name="chatbubble-outline" size={22} color={Colors.powerOrange} />
                                </Pressable>
                            )}
                        </View>
                    </GlassCard>
                </View>

                {/* Team Members */}
                {project.members.length > 0 && (
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('projectDetail.currentTeam')}</Text>
                        <View style={{ gap: 16 }}>
                            {project.members.map((member, index) => {
                                const isMemberAdmin = project.admins?.includes(member.id) || member.id === project.ownerId;
                                return (
                                    <View key={index} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} onPress={() => navigation.navigate('Profile')}>
                                            <UserAvatar source={undefined} name={member.name} size="md" />
                                            <View>
                                                <Text style={[styles.memberName, { color: themeColors.text.secondary }]}>{member.name}</Text>
                                                <Text style={[styles.memberName, { color: themeColors.text.muted, fontSize: 11 }]}>{member.role} {isMemberAdmin ? ' (Admin)' : ''}</Text>
                                            </View>
                                        </TouchableOpacity>
                                        {isOwner && member.id !== project.ownerId && !isMemberAdmin && (
                                            <TouchableOpacity 
                                                onPress={() => {
                                                    showToast(`${member.name} admin yapıldı`, 'success');
                                                    setState({
                                                        projects: state.projects.map(p => p.id === project.id ? { ...p, admins: [...(p.admins || []), member.id] } : p)
                                                    });
                                                }}
                                                style={{ backgroundColor: 'rgba(34,197,94,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 }}
                                            >
                                                <Text style={{ color: '#22C55E', fontSize: 12, fontWeight: 'bold' }}>Admin Yap</Text>
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                );
                            })}
                        </View>
                    </View>
                )}
                </>
                )}
            </ScrollView>

            {/* Fixed Action Button */}
            <View style={[
                styles.applyContainer,
                {
                    paddingBottom: insets.bottom + Spacing.lg,
                    backgroundColor: themeColors.background.primary,
                    borderTopColor: themeColors.glass.border,
                }
            ]}>
                <View style={{ flex: 1 }}>
                    {isAdmin ? (
                        <GradientButton
                            title="Başvuruları İncele"
                            icon="people-outline"
                            onPress={() => navigation.navigate('ApplicantList', { projectId: project.id })}
                            size="xl"
                        />
                    ) : isMember ? (
                        <GradientButton
                            title="Proje Odasına Git"
                            icon="chatbubbles-outline"
                            onPress={() => onContact()}
                            size="xl"
                        />
                    ) : (
                        <GradientButton
                            title="Hemen Başvur"
                            icon="flash"
                            onPress={() => setIsApplyModalVisible(true)}
                            size="xl"
                        />
                    )}
                </View>
            </View>

            <ApplicationModal 
                visible={isApplyModalVisible} 
                onClose={() => setIsApplyModalVisible(false)} 
                projectTitle={project.name}
                roles={project.roles.map(r => r.title)}
                externalLink={project.externalLink}
            />
            <ContactBottomSheet 
                visible={isContactModalVisible} 
                onClose={() => setIsContactModalVisible(false)} 
                ownerEmail={`${project.ownerName.toLowerCase().replace(' ', '')}@example.com`}
                onDirectMessage={() => {
                    onContact();
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
        fontWeight: '600',
    },
    section: {
        padding: Spacing.xl,
        paddingTop: 0,
    },
    sectionTitle: {
        ...Typography.label,
        marginBottom: Spacing.lg,
    },
    description: {
        ...Typography.body,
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
        fontWeight: '700',
    },
    ownerRole: {
        ...Typography.bodySmall,
    },
    ownerUniversity: {
        ...Typography.caption,
        marginTop: 2,
    },
    contactButton: {
        width: 48,
        height: 48,
        borderRadius: BorderRadius.full,
        borderWidth: 2,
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
    },
    applyContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: Spacing.xl,
        paddingTop: Spacing.lg,
        borderTopWidth: 2,
        ...Shadows.lg,
        flexDirection: 'row',
        gap: Spacing.md,
    },
    externalApplyBtn: {
        flex: 1,
        height: 56,
        borderRadius: BorderRadius.xl,
        borderWidth: 1.5,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: Spacing.sm,
        backgroundColor: 'rgba(249, 115, 22, 0.05)',
    },
    externalApplyText: {
        fontFamily: 'DMSans-Bold',
        fontSize: 15,
        letterSpacing: 0.2,
    },
    githubBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        marginTop: 20,
    },
    githubBtnText: {
        fontFamily: 'Syne-Bold',
        fontSize: 14,
        marginLeft: 12,
    },
});
