/**
 * ProfileScreen
 * 
 * Kullanıcı profil sayfası.
 * Ayarlar navbar'dan, projeler ve yetenekler gösterimi.
 * Light/Dark mode uyumlu.
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
    Modal,
    TextInput,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
    Header,
    GlassCard,
    Badge,
    UserAvatar,
    GradientButton,
    ProjectCard,
    type Project,
} from '@/components';
import { Colors, getColors, Gradients, Typography, Spacing, BorderRadius } from '@/theme';
import { useTheme } from '@/context';

// Application status type
type ApplicationStatus = 'pending' | 'accepted' | 'rejected';

// Application interface
interface Application {
    id: string;
    projectId: string;
    projectTitle: string;
    projectCategory: string;
    technologies: string[];
    ownerName: string;
    ownerId: string;
    status: ApplicationStatus;
    appliedAt: string;
}

// Mock user data
const initialUserData = {
    name: 'Ahmet Yılmaz',
    title: 'Frontend Developer | React Enthusiast',
    location: 'İstanbul, Türkiye',
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: 'Tutkulu bir frontend geliştiricisiyim. React ve modern web teknolojileri ile kullanıcı dostu arayüzler geliştirmeyi seviyorum. Üniversite projelerim için ekip arkadaşları arıyorum.',
    skills: ['React.js', 'Tailwind CSS', 'TypeScript', 'UI Design', 'Git', 'Figma'],
    stats: {
        projects: 8,
        teams: 3,
        applications: 12,
    },
    linkedin: 'linkedin.com/in/ahmetyilmaz',
};

const mockProjects: Project[] = [
    {
        id: 'p1',
        title: 'Eco-Tracker App',
        description: 'Sürdürülebilirlik odaklı mobil uygulama geliştirme projesi.',
        category: 'mobil',
        technologies: ['React Native', 'Firebase'],
        owner: { name: initialUserData.name },
        postedAt: 'Aktif',
        isRemote: true,
    },
];

// Mock applications data
const mockApplications: Application[] = [
    {
        id: 'app1',
        projectId: 'proj1',
        projectTitle: 'AI Health Check',
        projectCategory: 'ai',
        technologies: ['Python', 'TensorFlow', 'React'],
        ownerName: 'Selin Demir',
        ownerId: 'user1',
        status: 'accepted',
        appliedAt: '2 gün önce',
    },
    {
        id: 'app2',
        projectId: 'proj2',
        projectTitle: 'Fintech Bridge',
        projectCategory: 'yazilim',
        technologies: ['Node.js', 'React', 'PostgreSQL'],
        ownerName: 'Can Yılmaz',
        ownerId: 'user2',
        status: 'rejected',
        appliedAt: '5 gün önce',
    },
    {
        id: 'app3',
        projectId: 'proj3',
        projectTitle: 'Kampüs Etkinlik Ağı',
        projectCategory: 'web',
        technologies: ['React', 'Firebase', 'Tailwind'],
        ownerName: 'Elif Yıldız',
        ownerId: 'user3',
        status: 'pending',
        appliedAt: '1 gün önce',
    },
];

interface ProfileScreenProps {
    onSettingsPress: () => void;
    onEditProfile: () => void;
    onProjectPress: (project: Project) => void;
    onViewAllProjects: () => void;
    onSimilarProjects?: (category: string, technologies: string[]) => void;
    onContactOwner?: (ownerId: string, ownerName: string) => void;
}

export function ProfileScreen({
    onSettingsPress,
    onEditProfile,
    onProjectPress,
    onViewAllProjects,
    onSimilarProjects,
    onContactOwner,
}: ProfileScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [activeTab, setActiveTab] = useState<'about' | 'projects' | 'teams' | 'applications'>('about');
    const [showEditModal, setShowEditModal] = useState(false);
    const [userData, setUserData] = useState(initialUserData);
    const [editForm, setEditForm] = useState({
        name: userData.name,
        title: userData.title,
        bio: userData.bio,
        newSkill: '',
    });

    // Light mode için farklı gradient
    const headerGradient = isDarkMode
        ? ['#004577', '#002b4a'] as const
        : ['#FFFFFF', '#F0F4F8'] as const;

    const handleLinkedIn = () => {
        Linking.openURL(`https://${userData.linkedin}`);
    };

    const handleSaveProfile = () => {
        setUserData(prev => ({
            ...prev,
            name: editForm.name,
            title: editForm.title,
            bio: editForm.bio,
        }));
        setShowEditModal(false);
        Alert.alert(t('profile.saveSuccess'), t('profile.profileUpdated'));
    };

    const handleOpenEdit = () => {
        setEditForm({
            name: userData.name,
            title: userData.title,
            bio: userData.bio,
            newSkill: '',
        });
        setShowEditModal(true);
    };

    const handleSimilarProjects = (category: string, technologies: string[]) => {
        if (onSimilarProjects) {
            onSimilarProjects(category, technologies);
        } else {
            Alert.alert('Benzer Projeler', `${category} kategorisindeki projeler gösteriliyor...`);
        }
    };

    const handleContactOwner = (ownerId: string, ownerName: string) => {
        if (onContactOwner) {
            onContactOwner(ownerId, ownerName);
        } else {
            Alert.alert('İletişim', `${ownerName} ile mesajlaşma başlatılıyor...`);
        }
    };

    const getStatusColor = (status: ApplicationStatus) => {
        switch (status) {
            case 'accepted':
                return Colors.semantic.success;
            case 'rejected':
                return Colors.semantic.error;
            default:
                return Colors.powerGold;
        }
    };

    const getStatusText = (status: ApplicationStatus) => {
        switch (status) {
            case 'accepted':
                return t('profile.accepted');
            case 'rejected':
                return t('profile.rejected');
            default:
                return t('profile.pending');
        }
    };

    const getStatusIcon = (status: ApplicationStatus) => {
        switch (status) {
            case 'accepted':
                return 'checkmark-circle';
            case 'rejected':
                return 'close-circle';
            default:
                return 'time';
        }
    };

    const tabs = [
        { id: 'about' as const, label: t('profile.tabs.about') },
        { id: 'projects' as const, label: t('profile.tabs.created') },
        { id: 'teams' as const, label: t('profile.tabs.joined') },
        { id: 'applications' as const, label: t('profile.tabs.applications') },
    ];

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            {/* Edit Modal */}
            <Modal
                visible={showEditModal}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={() => setShowEditModal(false)}
            >
                <View style={[styles.modalContainer, { backgroundColor: themeColors.background.primary }]}>
                    <View style={[styles.modalHeader, { borderBottomColor: themeColors.glass.border }]}>
                        <TouchableOpacity onPress={() => setShowEditModal(false)}>
                            <Ionicons name="close" size={28} color={themeColors.text.primary} />
                        </TouchableOpacity>
                        <Text style={[styles.modalTitle, { color: themeColors.text.primary }]}>{t('profile.editProfile')}</Text>
                        <TouchableOpacity onPress={handleSaveProfile}>
                            <Text style={styles.saveButton}>{t('save')}</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.modalContent}>
                        <Text style={[styles.inputLabel, { color: themeColors.text.secondary }]}>{t('profile.nameLabel')}</Text>
                        <TextInput
                            style={[styles.textInput, {
                                backgroundColor: themeColors.glass.background,
                                borderColor: themeColors.glass.border,
                                color: themeColors.text.primary,
                            }]}
                            value={editForm.name}
                            onChangeText={(text) => setEditForm(prev => ({ ...prev, name: text }))}
                            placeholderTextColor={themeColors.text.muted}
                        />

                        <Text style={[styles.inputLabel, { color: themeColors.text.secondary }]}>{t('profile.titleLabel')}</Text>
                        <TextInput
                            style={[styles.textInput, {
                                backgroundColor: themeColors.glass.background,
                                borderColor: themeColors.glass.border,
                                color: themeColors.text.primary,
                            }]}
                            value={editForm.title}
                            onChangeText={(text) => setEditForm(prev => ({ ...prev, title: text }))}
                            placeholderTextColor={themeColors.text.muted}
                        />

                        <Text style={[styles.inputLabel, { color: themeColors.text.secondary }]}>{t('profile.bioLabel')}</Text>
                        <TextInput
                            style={[styles.textInput, styles.textArea, {
                                backgroundColor: themeColors.glass.background,
                                borderColor: themeColors.glass.border,
                                color: themeColors.text.primary,
                            }]}
                            value={editForm.bio}
                            onChangeText={(text) => setEditForm(prev => ({ ...prev, bio: text }))}
                            placeholderTextColor={themeColors.text.muted}
                            multiline
                            numberOfLines={4}
                        />
                    </ScrollView>
                </View>
            </Modal>

            <LinearGradient colors={headerGradient} style={styles.headerGradient}>
                <Header
                    title={t('profile.title')}
                    transparent
                    rightActions={[
                        { icon: 'create-outline', onPress: handleOpenEdit },
                        { icon: 'settings-outline', onPress: onSettingsPress },
                    ]}
                />

                {/* Profile Header */}
                <View style={styles.profileHeader}>
                    <UserAvatar
                        source={userData.avatar}
                        name={userData.name}
                        size="3xl"
                        showStatus
                        status="online"
                    />
                    <Text style={[styles.userName, { color: themeColors.text.primary }]}>{userData.name}</Text>
                    <Text style={[styles.userTitle, { color: themeColors.text.secondary }]}>{userData.title}</Text>
                    <View style={styles.locationRow}>
                        <Ionicons name="location-outline" size={14} color={Colors.semantic.success} />
                        <Text style={[styles.locationText, { color: themeColors.text.tertiary }]}>{userData.location}</Text>
                    </View>
                </View>

                {/* Tabs - Horizontal Scroll */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={[styles.tabsContainer, { borderBottomColor: themeColors.glass.border }]}
                    contentContainerStyle={styles.tabsContent}
                >
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab.id}
                            onPress={() => setActiveTab(tab.id)}
                            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
                        >
                            <Text style={[
                                styles.tabText,
                                { color: themeColors.text.muted },
                                activeTab === tab.id && [styles.tabTextActive, { color: themeColors.text.primary }]
                            ]}>
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
                showsVerticalScrollIndicator={false}
            >
                {activeTab === 'about' && (
                    <>
                        {/* Bio Section */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('profile.biography')}</Text>
                            <Text style={[styles.bioText, { color: themeColors.text.secondary }]}>{userData.bio}</Text>
                        </View>

                        {/* Skills Section */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('profile.skills')}</Text>
                            <View style={styles.skillsGrid}>
                                {userData.skills.map((skill: string, index: number) => (
                                    <Badge key={index} label={skill} variant="skill" size="md" />
                                ))}
                                <TouchableOpacity style={[styles.addSkillButton, { backgroundColor: themeColors.glass.background, borderColor: themeColors.glass.border }]} onPress={handleOpenEdit}>
                                    <Ionicons name="add" size={18} color={themeColors.text.secondary} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Stats Section */}
                        <View style={[styles.statsRow, { backgroundColor: themeColors.glass.background }]}>
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: themeColors.text.primary }]}>{userData.stats.projects}</Text>
                                <Text style={[styles.statLabel, { color: themeColors.text.muted }]}>{t('profile.project')}</Text>
                            </View>
                            <View style={[styles.statDivider, { backgroundColor: themeColors.glass.border }]} />
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: themeColors.text.primary }]}>{userData.stats.teams}</Text>
                                <Text style={[styles.statLabel, { color: themeColors.text.muted }]}>{t('profile.team')}</Text>
                            </View>
                            <View style={[styles.statDivider, { backgroundColor: themeColors.glass.border }]} />
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: themeColors.text.primary }]}>{userData.stats.applications}</Text>
                                <Text style={[styles.statLabel, { color: themeColors.text.muted }]}>{t('profile.profileStat')}</Text>
                            </View>
                        </View>

                        {/* LinkedIn */}
                        <TouchableOpacity onPress={handleLinkedIn} style={[styles.linkedInButton, { backgroundColor: themeColors.glass.background }]}>
                            <Ionicons name="logo-linkedin" size={20} color={Colors.powerBlue} />
                            <Text style={[styles.linkedInText, { color: themeColors.text.secondary }]}>{userData.linkedin}</Text>
                        </TouchableOpacity>
                    </>
                )}

                {activeTab === 'projects' && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('profile.myProjects')}</Text>
                            <TouchableOpacity onPress={onViewAllProjects}>
                                <Text style={styles.seeAllText}>{t('viewAll')}</Text>
                            </TouchableOpacity>
                        </View>

                        {mockProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onPress={() => onProjectPress(project)}
                            />
                        ))}
                    </View>
                )}

                {activeTab === 'teams' && (
                    <View style={styles.emptyState}>
                        <Ionicons name="people-outline" size={48} color={themeColors.text.muted} />
                        <Text style={[styles.emptyText, { color: themeColors.text.muted }]}>{t('profile.noTeam')}</Text>
                        <GradientButton
                            title={t('profile.exploreProjects')}
                            onPress={() => { }}
                            size="md"
                            fullWidth={false}
                        />
                    </View>
                )}

                {activeTab === 'applications' && (
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{t('profile.myApplications')}</Text>

                        {mockApplications.length === 0 ? (
                            <View style={styles.emptyState}>
                                <Ionicons name="document-text-outline" size={48} color={themeColors.text.muted} />
                                <Text style={[styles.emptyText, { color: themeColors.text.muted }]}>{t('profile.noApplications')}</Text>
                                <GradientButton
                                    title={t('profile.exploreProjects')}
                                    onPress={() => handleSimilarProjects('all', [])}
                                    size="md"
                                    fullWidth={false}
                                />
                            </View>
                        ) : (
                            mockApplications.map((app) => (
                                <GlassCard key={app.id} style={styles.applicationCard} padding="md">
                                    {/* Application Header */}
                                    <View style={styles.applicationHeader}>
                                        <View style={styles.applicationInfo}>
                                            <Text style={[styles.applicationTitle, { color: themeColors.text.primary }]}>{app.projectTitle}</Text>
                                            <Text style={[styles.applicationOwner, { color: themeColors.text.muted }]}>by {app.ownerName}</Text>
                                        </View>
                                        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(app.status)}20` }]}>
                                            <Ionicons
                                                name={getStatusIcon(app.status) as any}
                                                size={14}
                                                color={getStatusColor(app.status)}
                                            />
                                            <Text style={[styles.statusText, { color: getStatusColor(app.status) }]}>
                                                {getStatusText(app.status)}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* Technologies */}
                                    <View style={styles.applicationTech}>
                                        {app.technologies.slice(0, 3).map((tech, idx) => (
                                            <Badge key={idx} label={tech} size="sm" variant="skill" />
                                        ))}
                                    </View>

                                    {/* Applied date */}
                                    <Text style={[styles.applicationDate, { color: themeColors.text.muted }]}>{app.appliedAt}</Text>

                                    {/* Action Buttons based on status */}
                                    <View style={styles.applicationActions}>
                                        {app.status === 'accepted' && (
                                            <>
                                                <TouchableOpacity
                                                    style={styles.actionButtonPrimary}
                                                    onPress={() => handleContactOwner(app.ownerId, app.ownerName)}
                                                >
                                                    <Ionicons name="chatbubble" size={16} color={Colors.powerDark} />
                                                    <Text style={styles.actionButtonPrimaryText}>{t('profile.contactOwner')}</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity
                                                    style={[styles.actionButtonSecondary, { backgroundColor: themeColors.glass.background }]}
                                                    onPress={() => handleSimilarProjects(app.projectCategory, app.technologies)}
                                                >
                                                    <Ionicons name="search" size={16} color={Colors.powerOrange} />
                                                    <Text style={styles.actionButtonSecondaryText}>{t('profile.similarProjects')}</Text>
                                                </TouchableOpacity>
                                            </>
                                        )}
                                        {app.status === 'rejected' && (
                                            <TouchableOpacity
                                                style={[styles.actionButtonSecondary, { backgroundColor: themeColors.glass.background }]}
                                                onPress={() => handleSimilarProjects(app.projectCategory, app.technologies)}
                                            >
                                                <Ionicons name="search" size={16} color={Colors.powerOrange} />
                                                <Text style={styles.actionButtonSecondaryText}>{t('profile.similarProjects')}</Text>
                                            </TouchableOpacity>
                                        )}
                                        {app.status === 'pending' && (
                                            <View style={styles.pendingBadge}>
                                                <Ionicons name="time-outline" size={14} color={Colors.powerGold} />
                                                <Text style={styles.pendingText}>{t('profile.applicationPending')}</Text>
                                            </View>
                                        )}
                                    </View>
                                </GlassCard>
                            ))
                        )}
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerGradient: {
        paddingBottom: 0,
    },
    profileHeader: {
        alignItems: 'center',
        paddingVertical: Spacing.lg,
    },
    userName: {
        ...Typography.h3,
        marginTop: Spacing.md,
    },
    userTitle: {
        ...Typography.bodySmall,
        marginTop: Spacing.xs,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        marginTop: Spacing.sm,
    },
    locationText: {
        ...Typography.caption,
    },
    tabsContainer: {
        flexDirection: 'row',
        marginTop: Spacing.lg,
        borderBottomWidth: 1,
    },
    tab: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        alignItems: 'center',
    },
    tabActive: {
        borderBottomWidth: 2,
        borderBottomColor: Colors.powerOrange,
    },
    tabText: {
        ...Typography.bodySmall,
        fontWeight: '500',
    },
    tabTextActive: {
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
    },
    section: {
        padding: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    sectionTitle: {
        ...Typography.label,
        marginBottom: Spacing.md,
    },
    bioText: {
        ...Typography.body,
        lineHeight: 24,
    },
    skillsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    addSkillButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.lg,
        marginHorizontal: Spacing.lg,
        borderRadius: BorderRadius.xl,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        ...Typography.h3,
    },
    statLabel: {
        ...Typography.caption,
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 40,
    },
    linkedInButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.sm,
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.lg,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
    },
    linkedInText: {
        ...Typography.bodySmall,
    },
    seeAllText: {
        ...Typography.label,
        color: Colors.powerOrange,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing['4xl'],
        gap: Spacing.lg,
    },
    emptyText: {
        ...Typography.body,
    },
    // Modal Styles
    modalContainer: {
        flex: 1,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.lg,
        borderBottomWidth: 2,
    },
    modalTitle: {
        ...Typography.h5,
        fontWeight: '700',
    },
    saveButton: {
        ...Typography.button,
        color: Colors.powerOrange,
        fontWeight: '700',
    },
    modalContent: {
        flex: 1,
        padding: Spacing.lg,
    },
    inputLabel: {
        ...Typography.label,
        marginBottom: Spacing.sm,
        marginTop: Spacing.lg,
    },
    textInput: {
        borderWidth: 2,
        borderRadius: BorderRadius.xl,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.base,
        fontSize: 16,
    },
    textArea: {
        height: 120,
        textAlignVertical: 'top',
        paddingTop: Spacing.base,
    },
    // Horizontal scrollable tabs content
    tabsContent: {
        paddingHorizontal: Spacing.md,
        gap: Spacing.sm,
    },
    // Application card styles
    applicationCard: {
        marginBottom: Spacing.md,
    },
    applicationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.sm,
    },
    applicationInfo: {
        flex: 1,
    },
    applicationTitle: {
        ...Typography.bodyMedium,
        fontWeight: '600',
        marginBottom: 2,
    },
    applicationOwner: {
        ...Typography.caption,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: BorderRadius.full,
    },
    statusText: {
        ...Typography.caption,
        fontWeight: '600',
    },
    applicationTech: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.xs,
        marginBottom: Spacing.sm,
    },
    applicationDate: {
        ...Typography.caption,
        marginBottom: Spacing.md,
    },
    applicationActions: {
        flexDirection: 'row',
        gap: Spacing.sm,
        flexWrap: 'wrap',
    },
    actionButtonPrimary: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        backgroundColor: Colors.powerOrange,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    actionButtonPrimaryText: {
        ...Typography.caption,
        color: Colors.powerDark,
        fontWeight: '600',
    },
    actionButtonSecondary: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        borderWidth: 1,
        borderColor: Colors.powerOrange,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    actionButtonSecondaryText: {
        ...Typography.caption,
        color: Colors.powerOrange,
        fontWeight: '600',
    },
    pendingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        backgroundColor: `${Colors.powerGold}15`,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    pendingText: {
        ...Typography.caption,
        color: Colors.powerGold,
        fontWeight: '500',
    },
});
