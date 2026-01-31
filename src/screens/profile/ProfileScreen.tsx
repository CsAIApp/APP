/**
 * ProfileScreen
 * 
 * Kullanıcı profil sayfası.
 * Ayarlar navbar'dan, projeler ve yetenekler gösterimi.
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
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
import { Colors, Gradients, Typography, Spacing, BorderRadius } from '@/theme';

// Mock user data
const mockUser = {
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
        owner: { name: mockUser.name },
        postedAt: 'Aktif',
        isRemote: true,
    },
];

interface ProfileScreenProps {
    onSettingsPress: () => void;
    onEditProfile: () => void;
    onProjectPress: (project: Project) => void;
    onViewAllProjects: () => void;
}

export function ProfileScreen({
    onSettingsPress,
    onEditProfile,
    onProjectPress,
    onViewAllProjects,
}: ProfileScreenProps) {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState<'about' | 'projects' | 'teams'>('about');

    const handleLinkedIn = () => {
        Linking.openURL(`https://${mockUser.linkedin}`);
    };

    const tabs = [
        { id: 'about' as const, label: 'Hakkında' },
        { id: 'projects' as const, label: 'Oluşturduğum' },
        { id: 'teams' as const, label: 'Katıldığım' },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient colors={['#004577', '#002b4a']} style={styles.headerGradient}>
                <Header
                    title="Profil"
                    transparent
                    rightActions={[
                        { icon: 'create-outline', onPress: onEditProfile },
                        { icon: 'settings-outline', onPress: onSettingsPress },
                    ]}
                />

                {/* Profile Header */}
                <View style={styles.profileHeader}>
                    <UserAvatar
                        source={mockUser.avatar}
                        name={mockUser.name}
                        size="3xl"
                        showStatus
                        status="online"
                    />
                    <Text style={styles.userName}>{mockUser.name}</Text>
                    <Text style={styles.userTitle}>{mockUser.title}</Text>
                    <View style={styles.locationRow}>
                        <Ionicons name="location-outline" size={14} color={Colors.semantic.success} />
                        <Text style={styles.locationText}>{mockUser.location}</Text>
                    </View>
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab.id}
                            onPress={() => setActiveTab(tab.id)}
                            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
                        >
                            <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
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
                            <Text style={styles.sectionTitle}>BİYOGRAFİ</Text>
                            <Text style={styles.bioText}>{mockUser.bio}</Text>
                        </View>

                        {/* Skills Section */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>YETENEKLER</Text>
                            <View style={styles.skillsGrid}>
                                {mockUser.skills.map((skill, index) => (
                                    <Badge key={index} label={skill} variant="skill" size="md" />
                                ))}
                                <TouchableOpacity style={styles.addSkillButton}>
                                    <Ionicons name="add" size={18} color={Colors.text.secondary} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Stats Section */}
                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{mockUser.stats.projects}</Text>
                                <Text style={styles.statLabel}>Proje</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{mockUser.stats.teams}</Text>
                                <Text style={styles.statLabel}>Takım</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{mockUser.stats.applications}</Text>
                                <Text style={styles.statLabel}>Profil</Text>
                            </View>
                        </View>

                        {/* LinkedIn */}
                        <TouchableOpacity onPress={handleLinkedIn} style={styles.linkedInButton}>
                            <Ionicons name="logo-linkedin" size={20} color={Colors.powerBlue} />
                            <Text style={styles.linkedInText}>{mockUser.linkedin}</Text>
                        </TouchableOpacity>
                    </>
                )}

                {activeTab === 'projects' && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>SON PROJELERİM</Text>
                            <TouchableOpacity onPress={onViewAllProjects}>
                                <Text style={styles.seeAllText}>TÜMÜNÜ GÖR</Text>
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
                        <Ionicons name="people-outline" size={48} color={Colors.text.muted} />
                        <Text style={styles.emptyText}>Henüz bir takıma katılmadınız</Text>
                        <GradientButton
                            title="Projeleri Keşfet"
                            onPress={() => { }}
                            size="md"
                            fullWidth={false}
                        />
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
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
        color: Colors.text.primary,
        marginTop: Spacing.md,
    },
    userTitle: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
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
        color: Colors.text.tertiary,
    },
    tabsContainer: {
        flexDirection: 'row',
        marginTop: Spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: Colors.glass.border,
    },
    tab: {
        flex: 1,
        paddingVertical: Spacing.md,
        alignItems: 'center',
    },
    tabActive: {
        borderBottomWidth: 2,
        borderBottomColor: Colors.powerOrange,
    },
    tabText: {
        ...Typography.bodySmall,
        color: Colors.text.muted,
        fontWeight: '500',
    },
    tabTextActive: {
        color: Colors.text.primary,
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
        color: Colors.text.muted,
        marginBottom: Spacing.md,
    },
    bioText: {
        ...Typography.body,
        color: Colors.text.secondary,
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
        backgroundColor: Colors.glass.background,
        borderWidth: 1,
        borderColor: Colors.glass.border,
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
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.xl,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        ...Typography.h3,
        color: Colors.text.primary,
    },
    statLabel: {
        ...Typography.caption,
        color: Colors.text.muted,
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: Colors.glass.border,
    },
    linkedInButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.sm,
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.lg,
        padding: Spacing.md,
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.lg,
    },
    linkedInText: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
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
        color: Colors.text.muted,
    },
});
