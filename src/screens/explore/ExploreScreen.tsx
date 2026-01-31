/**
 * ExploreScreen
 * 
 * Keşfet sayfası - AI önerileri, filtreleme, popüler projeler.
 */

import React, { useState } from 'react';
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
import { Colors, Gradients, Typography, Spacing, BorderRadius } from '@/theme';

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

interface ExploreScreenProps {
    onProjectPress: (project: Project) => void;
    onFilterPress: () => void;
    onSearchSubmit: (query: string) => void;
}

export function ExploreScreen({
    onProjectPress,
    onFilterPress,
    onSearchSubmit,
}: ExploreScreenProps) {
    const insets = useSafeAreaInsets();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilters, setSelectedFilters] = useState<string[]>(['yazilim']);

    const filterOptions = [
        { id: 'yazilim', label: 'Yazılım', icon: 'code-slash' as const },
        { id: 'tasarim', label: 'Tasarım', icon: 'color-palette' as const },
        { id: 'pazarlama', label: 'Pazarlama', icon: 'megaphone' as const },
    ];

    const toggleFilter = (id: string) => {
        setSelectedFilters((prev) =>
            prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient colors={['#004577', '#002b4a']} style={styles.headerGradient}>
                <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
                    <View>
                        <Text style={styles.title}>Sana Özel</Text>
                        <Text style={styles.titleHighlight}>Projeler</Text>
                    </View>
                    <TouchableOpacity onPress={onFilterPress} style={styles.clearButton}>
                        <Text style={styles.clearText}>Temizle</Text>
                    </TouchableOpacity>
                </View>

                {/* Search */}
                <View style={styles.searchContainer}>
                    <SearchInput
                        placeholder="Proje veya yetenek ara..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={() => onSearchSubmit(searchQuery)}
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
                    <Text style={styles.sectionLabel}>Filtrele</Text>

                    {/* Category Filters */}
                    <View style={styles.filterRow}>
                        {filterOptions.map((filter) => (
                            <TouchableOpacity
                                key={filter.id}
                                onPress={() => toggleFilter(filter.id)}
                                activeOpacity={0.7}
                            >
                                <View
                                    style={[
                                        styles.filterChip,
                                        selectedFilters.includes(filter.id) && styles.filterChipActive,
                                    ]}
                                >
                                    <Ionicons
                                        name={filter.icon}
                                        size={16}
                                        color={selectedFilters.includes(filter.id) ? Colors.powerDark : Colors.text.secondary}
                                    />
                                    <Text
                                        style={[
                                            styles.filterChipText,
                                            selectedFilters.includes(filter.id) && styles.filterChipTextActive,
                                        ]}
                                    >
                                        {filter.label}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Duration Filter */}
                    <View style={styles.dropdownRow}>
                        <Text style={styles.filterLabel}>Kategori Seçiniz</Text>
                        <TouchableOpacity style={styles.dropdown}>
                            <Ionicons name="chevron-down" size={18} color={Colors.text.secondary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.sliderRow}>
                        <Text style={styles.filterLabel}>Proje Süresi</Text>
                        <Text style={styles.filterValue}>1 Hafta - 3 Ay</Text>
                    </View>

                    {/* Apply Filter Button */}
                    <TouchableOpacity style={styles.applyButton} activeOpacity={0.8}>
                        <Ionicons name="options" size={18} color={Colors.text.primary} />
                        <Text style={styles.applyButtonText}>Filtreleri Uygula</Text>
                    </TouchableOpacity>
                </View>

                {/* AI Recommendations */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionTitleRow}>
                            <View style={styles.aiTag}>
                                <Text style={styles.aiTagText}>AI ESLEŞMESİ</Text>
                            </View>
                            <Text style={styles.sectionTitle}>AI Önerilen Projeler</Text>
                        </View>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>Tümünü Gör</Text>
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
                                    <Text style={styles.aiCardTitle} numberOfLines={2}>
                                        {project.title}
                                    </Text>
                                    <Text style={styles.aiCardDescription} numberOfLines={2}>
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
                            <Text style={styles.sectionTitle}>Popüler Projeler</Text>
                        </View>
                    </View>

                    {popularProjects.map((project) => (
                        <TouchableOpacity key={project.id} activeOpacity={0.8}>
                            <GlassCard style={styles.popularCard} padding="md">
                                <View style={styles.popularContent}>
                                    <View style={styles.popularInfo}>
                                        <Text style={styles.popularTitle}>{project.title}</Text>
                                        <Badge label={project.category} size="sm" variant="category" />
                                    </View>
                                    <Text style={styles.popularMembers}>{project.members} başvuru</Text>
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
        backgroundColor: Colors.background.primary,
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
        color: Colors.text.primary,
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
        color: Colors.text.primary,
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
        backgroundColor: Colors.glass.background,
        borderWidth: 1,
        borderColor: Colors.glass.border,
    },
    filterChipActive: {
        backgroundColor: Colors.powerOrange,
        borderColor: Colors.powerOrange,
    },
    filterChipText: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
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
        color: Colors.text.secondary,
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
        color: Colors.text.primary,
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
        color: Colors.text.primary,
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
        color: Colors.text.primary,
        marginBottom: Spacing.xs,
    },
    aiCardDescription: {
        ...Typography.caption,
        color: Colors.text.tertiary,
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
        color: Colors.text.primary,
    },
    popularMembers: {
        ...Typography.caption,
        color: Colors.text.muted,
    },
});
