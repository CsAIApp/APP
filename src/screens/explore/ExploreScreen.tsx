/**
 * ExploreScreen
 * 
 * Keşfet sayfası - AI önerileri, filtreleme, popüler projeler.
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
    FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
    Header,
    SearchInput,
    GlassCard,
    Badge,
    ProjectCard,
    type Project,
} from '@/components';
import { Colors, Gradients, Typography, Spacing, BorderRadius, getColors } from '@/theme';
import { useTheme } from '@/context';

// AI Önerileri
const aiRecommendations: Project[] = [
    {
        id: 'ai1',
        title: 'EcoTrack Mobil App',
        description: 'Sürdürülebilirlik odaklı mobil uygulama için UI tasarımcı arıyoruz.',
        category: 'mobil',
        technologies: ['Figma', 'Mobile'],
        owner: { name: 'Can Yılmaz' },
        postedAt: '2s önce',
    },
    {
        id: 'ai2',
        title: 'AI Chatbot Project',
        description: 'Python ve NLP bilgisi olan arkadaşlar arıyoruz.',
        category: 'ai',
        technologies: ['Python', 'NLP'],
        owner: { name: 'Selin Demir' },
        postedAt: '5s önce',
    },
];

// Popüler Projeler
const popularProjects: Array<{ id: string; title: string; category: string; members: number }> = [
    { id: 'p1', title: 'Kampüs Etkinlik Ağı', category: 'Frontend', members: 5 },
    { id: 'p2', title: 'Drone Kargo Sistemi', category: 'IoT', members: 12 },
    { id: 'p3', title: 'AR Kampüs Turu', category: 'AR/VR', members: 8 },
];

// All browsable projects for filtering
const allProjects: Project[] = [
    ...aiRecommendations,
    {
        id: 'proj1',
        title: 'E-commerce Platform',
        description: 'Modern bir e-ticaret platformu geliştiriyoruz.',
        category: 'yazilim',
        technologies: ['React', 'Node.js', 'MongoDB'],
        owner: { name: 'Ali Kaya' },
        postedAt: '1 gün önce',
    },
    {
        id: 'proj2',
        title: 'UI/UX Redesign',
        description: 'Mobil uygulama için yeniden tasarım projesi.',
        category: 'tasarim',
        technologies: ['Figma', 'Adobe XD'],
        owner: { name: 'Zeynep Yıldız' },
        postedAt: '2 gün önce',
    },
    {
        id: 'proj3',
        title: 'Social Media Campaign',
        description: 'Startup için sosyal medya pazarlama kampanyası.',
        category: 'pazarlama',
        technologies: ['Marketing', 'Social Media'],
        owner: { name: 'Mehmet Öz' },
        postedAt: '3 gün önce',
    },
    {
        id: 'proj4',
        title: 'AI Health Check',
        description: 'Sağlık verilerini analiz eden yapay zeka projesi.',
        category: 'ai',
        technologies: ['Python', 'TensorFlow', 'React'],
        owner: { name: 'Selin Demir' },
        postedAt: '1 hafta önce',
    },
    {
        id: 'proj5',
        title: 'Fintech Bridge',
        description: 'Finans teknolojileri için köprü platformu.',
        category: 'yazilim',
        technologies: ['Node.js', 'React', 'PostgreSQL'],
        owner: { name: 'Can Yılmaz' },
        postedAt: '5 gün önce',
    },
];

interface ExploreScreenProps {
    onProjectPress: (project: Project) => void;
    onFilterPress: () => void;
    onSearchSubmit: (query: string) => void;
    initialFilters?: {
        category?: string;
        technologies?: string[];
    };
}

export function ExploreScreen({
    onProjectPress,
    onFilterPress,
    onSearchSubmit,
    initialFilters,
}: ExploreScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilters, setSelectedFilters] = useState<string[]>(
        initialFilters?.category ? [initialFilters.category] : []
    );
    const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>(
        initialFilters?.technologies || []
    );
    const [filteredProjects, setFilteredProjects] = useState<Project[]>(allProjects);
    const [isFiltersApplied, setIsFiltersApplied] = useState(false);

    // Light mode için farklı gradient
    const headerGradient = isDarkMode
        ? ['#004577', '#002b4a'] as const
        : ['#FFFFFF', '#F0F4F8'] as const;

    const filterOptions = [
        { id: 'yazilim', label: t('explore.software'), icon: 'code-slash' as const },
        { id: 'tasarim', label: t('explore.design'), icon: 'color-palette' as const },
        { id: 'pazarlama', label: t('explore.marketing'), icon: 'megaphone' as const },
        { id: 'mobil', label: t('explore.mobile'), icon: 'phone-portrait' as const },
        { id: 'ai', label: t('explore.ai'), icon: 'hardware-chip' as const },
    ];

    const toggleFilter = (id: string) => {
        setSelectedFilters((prev) =>
            prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
        );
    };

    // Apply filters function
    const applyFilters = () => {
        let results = allProjects;

        // Filter by category
        if (selectedFilters.length > 0) {
            results = results.filter((p) => selectedFilters.includes(p.category));
        }

        // Filter by technologies
        if (selectedTechnologies.length > 0) {
            results = results.filter((p) =>
                p.technologies.some((tech) =>
                    selectedTechnologies.some((selectedTech) =>
                        tech.toLowerCase().includes(selectedTech.toLowerCase())
                    )
                )
            );
        }

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            results = results.filter(
                (p) =>
                    p.title.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query) ||
                    p.technologies.some((t) => t.toLowerCase().includes(query))
            );
        }

        setFilteredProjects(results);
        setIsFiltersApplied(true);
    };

    // Clear filters
    const clearFilters = () => {
        setSelectedFilters([]);
        setSelectedTechnologies([]);
        setSearchQuery('');
        setFilteredProjects(allProjects);
        setIsFiltersApplied(false);
    };

    // Apply initial filters on mount
    React.useEffect(() => {
        if (initialFilters?.category || initialFilters?.technologies?.length) {
            applyFilters();
        }
    }, []);

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <LinearGradient colors={headerGradient} style={styles.headerGradient}>
                <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
                    <View>
                        <Text style={[styles.title, { color: themeColors.text.primary }]}>{t('explore.forYou')}</Text>
                        <Text style={styles.titleHighlight}>{t('explore.projects')}</Text>
                    </View>
                    <TouchableOpacity onPress={clearFilters} style={styles.clearButton}>
                        <Text style={styles.clearText}>{t('clear')}</Text>
                    </TouchableOpacity>
                </View>

                {/* Search */}
                <View style={styles.searchContainer}>
                    <SearchInput
                        placeholder={t('explore.searchPlaceholder')}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={() => {
                            applyFilters();
                            onSearchSubmit(searchQuery);
                        }}
                    />
                </View>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Filter Section */}
                <View style={styles.filterSection}>
                    <Text style={[styles.sectionLabel, { color: themeColors.text.primary }]}>{t('explore.filter')}</Text>

                    {/* Category Filters */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.filterRow}
                    >
                        {filterOptions.map((filter) => (
                            <TouchableOpacity
                                key={filter.id}
                                onPress={() => toggleFilter(filter.id)}
                                activeOpacity={0.7}
                            >
                                <View
                                    style={[
                                        styles.filterChip,
                                        {
                                            backgroundColor: themeColors.glass.background,
                                            borderColor: themeColors.glass.border,
                                        },
                                        selectedFilters.includes(filter.id) && styles.filterChipActive,
                                    ]}
                                >
                                    <Ionicons
                                        name={filter.icon}
                                        size={16}
                                        color={selectedFilters.includes(filter.id) ? Colors.powerDark : themeColors.text.secondary}
                                    />
                                    <Text
                                        style={[
                                            styles.filterChipText,
                                            { color: themeColors.text.secondary },
                                            selectedFilters.includes(filter.id) && styles.filterChipTextActive,
                                        ]}
                                    >
                                        {filter.label}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Duration Filter */}
                    <View style={styles.dropdownRow}>
                        <Text style={[styles.filterLabel, { color: themeColors.text.secondary }]}>{t('explore.selectCategory')}</Text>
                        <TouchableOpacity style={styles.dropdown}>
                            <Ionicons name="chevron-down" size={18} color={themeColors.text.secondary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.sliderRow}>
                        <Text style={[styles.filterLabel, { color: themeColors.text.secondary }]}>{t('explore.projectDuration')}</Text>
                        <Text style={styles.filterValue}>{t('explore.durationRange')}</Text>
                    </View>

                    {/* Apply Filter Button */}
                    <TouchableOpacity style={styles.applyButton} activeOpacity={0.8} onPress={applyFilters}>
                        <Ionicons name="options" size={18} color="#FFFFFF" />
                        <Text style={styles.applyButtonText}>{t('explore.applyFilters')}</Text>
                    </TouchableOpacity>
                </View>

                {/* Filtered Results Section - Only show when filters are applied */}
                {isFiltersApplied && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View style={styles.sectionTitleRow}>
                                <Ionicons name="filter" size={18} color={Colors.powerGold} />
                                <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>{t('explore.filteredResults')} ({filteredProjects.length})</Text>
                            </View>
                        </View>

                        {filteredProjects.length === 0 ? (
                            <GlassCard padding="lg" style={styles.emptyCard}>
                                <Ionicons name="search-outline" size={40} color={themeColors.text.muted} />
                                <Text style={[styles.emptyText, { color: themeColors.text.secondary }]}>{t('explore.noResults')}</Text>
                                <Text style={[styles.emptySubtext, { color: themeColors.text.muted }]}>{t('explore.tryDifferent')}</Text>
                            </GlassCard>
                        ) : (
                            filteredProjects.map((project) => (
                                <TouchableOpacity
                                    key={project.id}
                                    activeOpacity={0.8}
                                    onPress={() => onProjectPress(project)}
                                >
                                    <GlassCard style={styles.popularCard} padding="md">
                                        <View style={styles.popularContent}>
                                            <View style={styles.popularInfo}>
                                                <Text style={[styles.popularTitle, { color: themeColors.text.primary }]}>{project.title}</Text>
                                                <Text style={[styles.projectDescription, { color: themeColors.text.tertiary }]} numberOfLines={1}>{project.description}</Text>
                                                <View style={styles.techTags}>
                                                    {project.technologies.slice(0, 2).map((tech, i) => (
                                                        <Badge key={i} label={tech} size="sm" variant="skill" />
                                                    ))}
                                                </View>
                                            </View>
                                        </View>
                                    </GlassCard>
                                </TouchableOpacity>
                            ))
                        )}
                    </View>
                )}

                {/* AI Recommendations */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionTitleRow}>
                            <View style={styles.aiTag}>
                                <Text style={styles.aiTagText}>{t('explore.aiMatch')}</Text>
                            </View>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>{t('explore.aiRecommended')}</Text>
                        </View>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>{t('seeAll')}</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalList}
                    >
                        {aiRecommendations.map((project) => (
                            <View key={project.id} style={styles.aiCard}>
                                <GlassCard padding="lg" style={styles.aiCardInner}>
                                    <View style={styles.matchBadge}>
                                        <Text style={styles.matchPercent}>98%</Text>
                                    </View>
                                    <Text style={[styles.aiCardTitle, { color: themeColors.text.primary }]} numberOfLines={2}>
                                        {project.title}
                                    </Text>
                                    <Text style={[styles.aiCardDescription, { color: themeColors.text.tertiary }]} numberOfLines={2}>
                                        {project.description}
                                    </Text>
                                    <View style={styles.techTags}>
                                        {project.technologies.map((tech, i) => (
                                            <Badge key={i} label={tech} size="sm" variant="skill" />
                                        ))}
                                    </View>
                                </GlassCard>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Popular Projects */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionTitleRow}>
                            <Ionicons name="trending-up" size={18} color={Colors.powerOrange} />
                            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>{t('explore.popularProjects')}</Text>
                        </View>
                    </View>

                    {popularProjects.map((project) => (
                        <TouchableOpacity key={project.id} activeOpacity={0.8}>
                            <GlassCard style={styles.popularCard} padding="md">
                                <View style={styles.popularContent}>
                                    <View style={styles.popularInfo}>
                                        <Text style={[styles.popularTitle, { color: themeColors.text.primary }]}>{project.title}</Text>
                                        <Badge label={project.category} size="sm" variant="category" />
                                    </View>
                                    <Text style={[styles.popularMembers, { color: themeColors.text.muted }]}>{project.members} başvuru</Text>
                                </View>
                            </GlassCard>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    title: {
        ...Typography.h2,
    },
    titleHighlight: {
        ...Typography.h2,
        color: Colors.powerGold,
    },
    clearButton: {
        padding: Spacing.sm,
    },
    clearText: {
        ...Typography.bodySmall,
        color: Colors.powerGold,
    },
    searchContainer: {
        paddingHorizontal: Spacing.lg,
    },
    scrollView: {
        flex: 1,
    },
    filterSection: {
        padding: Spacing.lg,
        gap: Spacing.base,
    },
    sectionLabel: {
        ...Typography.h5,
    },
    filterRow: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
        borderWidth: 1,
    },
    filterChipActive: {
        backgroundColor: Colors.powerOrange,
        borderColor: Colors.powerOrange,
    },
    filterChipText: {
        ...Typography.bodySmall,
    },
    filterChipTextActive: {
        color: Colors.powerDark,
        fontWeight: '600',
    },
    dropdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    filterLabel: {
        ...Typography.body,
    },
    dropdown: {
        padding: Spacing.sm,
    },
    sliderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    filterValue: {
        ...Typography.bodySmall,
        color: Colors.powerGold,
    },
    applyButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.sm,
        backgroundColor: Colors.powerBlue,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.lg,
    },
    applyButtonText: {
        ...Typography.button,
        color: '#FFFFFF',
    },
    section: {
        marginTop: Spacing.lg,
        paddingHorizontal: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.base,
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    sectionTitle: {
        ...Typography.h5,
    },
    seeAllText: {
        ...Typography.bodySmall,
        color: Colors.powerOrange,
    },
    aiTag: {
        backgroundColor: Colors.powerOrange,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    aiTagText: {
        ...Typography.caption,
        color: Colors.powerDark,
        fontWeight: '700',
        fontSize: 8,
    },
    horizontalList: {
        gap: Spacing.base,
        paddingRight: Spacing.lg,
    },
    aiCard: {
        width: 200,
    },
    aiCardInner: {
        height: 180,
    },
    matchBadge: {
        position: 'absolute',
        top: Spacing.md,
        right: Spacing.md,
        backgroundColor: Colors.semantic.success,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    matchPercent: {
        ...Typography.caption,
        color: Colors.powerDark,
        fontWeight: '700',
    },
    aiCardTitle: {
        ...Typography.bodyMedium,
        marginBottom: Spacing.xs,
    },
    aiCardDescription: {
        ...Typography.caption,
        marginBottom: Spacing.sm,
    },
    techTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.xs,
        marginTop: 'auto',
    },
    popularCard: {
        marginBottom: Spacing.sm,
    },
    popularContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    popularInfo: {
        gap: Spacing.xs,
    },
    popularTitle: {
        ...Typography.bodyMedium,
    },
    popularMembers: {
        ...Typography.caption,
    },
    // Empty state styles for filtered results
    emptyCard: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Spacing.md,
    },
    emptyText: {
        ...Typography.bodyMedium,
        marginTop: Spacing.md,
    },
    emptySubtext: {
        ...Typography.caption,
        marginTop: Spacing.xs,
    },
    projectDescription: {
        ...Typography.caption,
        marginTop: 2,
        marginBottom: Spacing.xs,
    },
});
