/**
 * HomeScreen
 * 
 * Ana sayfa - Proje feed'i.
 * Kategori filtreleri, proje kartları, navbar ile mesajlara erişim.
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    FlatList,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
    Header,
    ProjectCard,
    Badge,
    FloatingActionButton,
    UserAvatar,
    BrandLogo,
    type Project,
} from '@/components';
import { Colors, Gradients, Typography, Spacing, BorderRadius, getColors } from '@/theme';
import { useTheme } from '@/context';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

// Kategori filtreleri
const categories = [
    { id: 'all', labelKey: 'home.categories.all' },
    { id: 'yazilim', labelKey: 'home.categories.software' },
    { id: 'tasarim', labelKey: 'home.categories.design' },
    { id: 'pazarlama', labelKey: 'home.categories.marketing' },
    { id: 'siber', labelKey: 'home.categories.cyber' },
    { id: 'veri', labelKey: 'home.categories.data' },
];

// Mock projeler
const mockProjects: Project[] = [
    {
        id: '1',
        title: 'E-learning Platform for STEM',
        description: 'We are building a React Native app to help high school students learn physics through interactive simulations and gamified quizzes.',
        category: 'yazilim',
        technologies: ['React Native', 'Node.js', 'MongoDB'],
        owner: { name: 'Ahmet Yılmaz', role: 'Bilgisayar Müh. 3. Sınıf' },
        postedAt: '4s önce',
        isRemote: true,
        duration: '3 Ay',
        applicationsCount: 12,
    },
    {
        id: '2',
        title: 'Sustainable Campus UI/UX',
        description: 'Redesigning the university\'s sustainability portal. We need a creative UI/UX designer to make the interface more engaging.',
        category: 'tasarim',
        technologies: ['Figma', 'User Research'],
        owner: { name: 'Zeynep Kaya', role: 'Endüstri Tasarımı 4. Sınıf' },
        postedAt: 'Dün',
        duration: '2 Ay',
    },
    {
        id: '3',
        title: 'White Hat Hackers Club',
        description: 'Join our CTF team! We are preparing for the national cybersecurity competition. Knowledge of web security is a plus.',
        category: 'diger',
        technologies: ['Python', 'Linux', 'Web Security'],
        owner: { name: 'Elif Y.', role: 'Yazılım Müh. 4. Sınıf' },
        postedAt: '3 gün önce',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400',
    },
];

interface HomeScreenProps {
    onMessagesPress: () => void;
    onNotificationsPress: () => void;
    onProjectPress: (project: Project) => void;
    onNewProject: () => void;
    onProfilePress: () => void;
}

export function HomeScreen({
    onMessagesPress,
    onNotificationsPress,
    onProjectPress,
    onNewProject,
    onProfilePress,
}: HomeScreenProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [selectedCategory, setSelectedCategory] = useState('all');
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        // TODO: Fetch new projects
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsRefreshing(false);
    };

    const filteredProjects = selectedCategory === 'all'
        ? mockProjects
        : mockProjects.filter((p) => p.category === selectedCategory);

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <LinearGradient
                colors={isDarkMode ? ['#0052A3', '#001829'] : [tokens.bg.surface, tokens.bg.elevated]}
                style={styles.headerGradient}
            >
                {/* Custom Header with Logo & Actions */}
                <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
                    <TouchableOpacity onPress={onProfilePress}>
                        <UserAvatar name="Kullanıcı" size="sm" showStatus status="online" />
                    </TouchableOpacity>

                    <BrandLogo size="sm" />

                    <View style={styles.headerActions}>
                        <TouchableOpacity onPress={onMessagesPress} style={styles.headerButton}>
                            <Ionicons name="mail-outline" size={24} color={themeColors.text.primary} />
                            <View style={styles.badgeDot} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Category Filter */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesContainer}
                >
                    {categories.map((category) => (
                        <TouchableOpacity
                            key={category.id}
                            onPress={() => setSelectedCategory(category.id)}
                            activeOpacity={0.7}
                        >
                            {selectedCategory === category.id ? (
                                <LinearGradient
                                    colors={Gradients.accent}
                                    style={styles.categoryPill}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                >
                                    <Text style={[styles.categoryTextActive, { color: tokens.text.onAccent }]}>{t(category.labelKey)}</Text>
                                </LinearGradient>
                            ) : (
                                <View style={[styles.categoryPillInactive, { backgroundColor: themeColors.glass.background }]}>
                                    <Text style={[styles.categoryText, { color: themeColors.text.secondary }]}>{t(category.labelKey)}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </LinearGradient>

            {/* Projects List */}
            <FlatList
                data={filteredProjects}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProjectCard
                        project={item}
                        onPress={() => onProjectPress(item)}
                    />
                )}
                contentContainerStyle={[
                    styles.projectsList,
                    { paddingBottom: insets.bottom + 100 },
                ]}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={handleRefresh}
                        tintColor={themeColors.powerOrange}
                    />
                }
                ListHeaderComponent={
                    <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>{t('home.latestProjects')}</Text>
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="folder-open-outline" size={48} color={themeColors.text.muted} />
                        <Text style={[styles.emptyText, { color: themeColors.text.muted }]}>{t('home.noProjects')}</Text>
                    </View>
                }
            />

        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    headerGradient: {
        paddingBottom: Spacing.base,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.base,
        paddingBottom: Spacing.base,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    logoText: {
        ...Typography.h5,
        color: Colors.text.primary,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
    },
    headerButton: {
        position: 'relative',
        padding: Spacing.xs,
    },
    badgeDot: {
        position: 'absolute',
        top: 4,
        right: 4,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.powerOrange,
        borderWidth: 1.5,
        borderColor: Colors.background.primary,
    },
    categoriesContainer: {
        paddingHorizontal: Spacing.base,
        gap: Spacing.sm,
    },
    categoryPill: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
        marginRight: Spacing.sm,
    },
    categoryPillInactive: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.glass.background,
        marginRight: Spacing.sm,
    },
    categoryTextActive: {
        ...Typography.bodySmall,
        color: Colors.powerDark,
        fontWeight: '600',
    },
    categoryText: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        fontWeight: '500',
    },
    projectsList: {
        paddingHorizontal: Spacing.base,
        paddingTop: Spacing.lg,
    },
    sectionTitle: {
        ...Typography.h5,
        color: Colors.text.primary,
        marginBottom: Spacing.base,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing['4xl'],
        gap: Spacing.base,
    },
    emptyText: {
        ...Typography.body,
        color: Colors.text.muted,
    },
}));
