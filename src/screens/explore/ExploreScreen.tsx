import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Image,
    Dimensions,
    RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import {
    withTiming,
    Easing,
    runOnJS,
    useReducedMotion,
} from 'react-native-reanimated';
import {
    CustomDrawer,
    SkeletonCard,
    TeamLinkLogo,
    ProjectCard,
    FontComparisonModal,
    DefaultAvatar,
} from '@/components';
import {
    Typography,
    Spacing,
    Radius,
    Sizing,
    MAX_FONT_SIZE_MULTIPLIER,
    MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '@/theme';
import { useDrawer, useTourTarget } from '@/context';
import { useGlobalState } from '@/context/GlobalStateContext';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

const { height } = Dimensions.get('window');

const categories = ['Tümü', 'Yazılım', 'Tasarım', 'Pazarlama', 'Yapay Zeka'];

export interface ExploreScreenProps {
    navigation?: any;
    isLoading?: boolean;
    onSearchSubmit?: (query: string) => void;
}

export function ExploreScreen({
    navigation,
    isLoading = false,
    onSearchSubmit,
}: ExploreScreenProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { state, refresh } = useGlobalState();
    const [refreshing, setRefreshing] = useState(false);
    const { isOpen, progress, toggleDrawer, closeDrawer, syncOpenState } = useDrawer();
    const reducedMotion = useReducedMotion();

    const [activeCategory, setActiveCategory] = useState('Tümü');
    const [searchQuery, setSearchQuery] = useState('');
    const [isFontModalVisible, setIsFontModalVisible] = useState(false);

    // Filter projects by category and search query
    const filteredProjects = useMemo(() => {
        return state.projects.filter((project) => {
            const matchesCategory =
                activeCategory === 'Tümü' ||
                project.category.toLocaleLowerCase('tr-TR') ===
                    activeCategory.toLocaleLowerCase('tr-TR');
            const query = searchQuery.trim().toLocaleLowerCase('tr-TR');
            if (!query) return matchesCategory;
            const inName = project.name.toLocaleLowerCase('tr-TR').includes(query);
            const inCategory = project.category.toLocaleLowerCase('tr-TR').includes(query);
            const inStack = (project.stack || []).some((s) =>
                s.toLocaleLowerCase('tr-TR').includes(query)
            );
            return matchesCategory && (inName || inCategory || inStack);
        });
    }, [state.projects, activeCategory, searchQuery]);

    // Recommended projects (first 2) and deduplicated Popular projects (remaining projects not in Recommended)
    const recommendedProjects = useMemo(
        () => filteredProjects.slice(0, 2),
        [filteredProjects]
    );

    const popularProjects = useMemo(() => {
        const recommendedIds = new Set(recommendedProjects.map((p) => p.id));
        const remaining = filteredProjects.filter((p) => !recommendedIds.has(p.id));
        return remaining;
    }, [filteredProjects, recommendedProjects]);

    // Pan-down gesture from Header to pull down the top-to-bottom Drawer
    const headerPanDownGesture = Gesture.Pan()
        .activeOffsetY([8, 999])
        .failOffsetX([-25, 25])
        .onUpdate((e) => {
            'worklet';
            if (e.translationY <= 0 && !isOpen) return;
            const nextVal = Math.max(0, Math.min(1, e.translationY / (height * 0.45)));
            progress.value = nextVal;
        })
        .onEnd((e) => {
            'worklet';
            const shouldOpen = e.velocityY > 320 || progress.value > 0.32;
            const target: 0 | 1 = shouldOpen ? 1 : 0;
            if (reducedMotion) {
                progress.value = target;
            } else {
                progress.value = withTiming(target, {
                    duration: 380,
                    easing: Easing.out(Easing.cubic),
                });
            }
            runOnJS(syncOpenState)(shouldOpen);
        });

    const handleDrawerItemSelect = (title: string) => {
        if (title === 'Ayarlar' || title === 'Gizlilik') {
            navigation?.navigate('Settings');
        } else if (title === 'Bildirim Tercihleri') {
            navigation?.navigate('Notifications');
        } else {
            navigation?.navigate('EmptyState', {
                title,
                message: `${title} bölümü yakında güncellenecektir.`,
                icon: 'information-circle-outline',
            });
        }
    };

    const handleNavigateProject = (project: { id: string }) => {
        navigation?.navigate('ProjectDetail', { projectId: project.id });
    };

    // Rehber turu hedefleri
    const categoriesTarget = useTourTarget('explore-categories');
    const firstCardTarget = useTourTarget('explore-card');

    const renderHeader = () => (
        <GestureDetector gesture={headerPanDownGesture}>
            <View style={[styles.header, { paddingTop: insets.top + Spacing.xs }]}>
                <View style={styles.headerLeft}>
                    <TeamLinkLogo
                        progress={progress}
                        onPress={toggleDrawer}
                        expanded={isOpen}
                        variant="header"
                    />
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity
                        style={styles.fontCompareBtn}
                        onPress={() => setIsFontModalVisible(true)}
                        accessibilityRole="button"
                        accessibilityLabel="Font Karşılaştırma Önizlemesi"
                        testID="open-font-comparison-button"
                    >
                        <Text
                            style={styles.fontCompareBtnText}
                            allowFontScaling
                            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                        >
                            Aa
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconBtn}
                        onPress={() => navigation?.navigate('Notifications')}
                        accessibilityRole="button"
                        accessibilityLabel="Bildirimler"
                    >
                        <Ionicons
                            name="notifications-outline"
                            size={24}
                            color={tokens.text.primary}
                        />
                        <View style={styles.notificationDot} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => navigation?.navigate('Profile')}
                        style={styles.avatarBtn}
                        accessibilityRole="button"
                        accessibilityLabel="Profil"
                    >
                        {state.user?.avatar ? (
                            <Image source={{ uri: state.user.avatar }} style={{ width: 36, height: 36 }} />
                        ) : (
                            <DefaultAvatar size={36} />
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </GestureDetector>
    );

    const renderSearchBar = () => (
        <View
            style={[
                styles.searchContainer,
                {
                    backgroundColor: tokens.bg.surface,
                    borderColor: tokens.border.card,
                },
            ]}
        >
            <Ionicons name="search" size={20} color={tokens.text.tertiary} />
            <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={() => onSearchSubmit?.(searchQuery)}
                returnKeyType="search"
                placeholder="Proje veya takım arkadaşı ara"
                placeholderTextColor={tokens.text.tertiary}
                allowFontScaling
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                style={[styles.searchInput, { color: tokens.text.primary }]}
                testID="explore-search-input"
            />
        </View>
    );

    const renderCategories = () => (
        <View ref={categoriesTarget} collapsable={false}>
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
        >
            {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                    <TouchableOpacity
                        key={cat}
                        accessibilityRole="button"
                        accessibilityState={{ selected: isActive }}
                        style={[
                            styles.categoryPill,
                            {
                                backgroundColor: isActive
                                    ? tokens.brand.orange
                                    : tokens.bg.surface,
                                borderColor: isActive
                                    ? tokens.brand.orange
                                    : tokens.border.card,
                            },
                        ]}
                        onPress={() => setActiveCategory(cat)}
                        testID={`category-pill-${cat}`}
                    >
                        <Text
                            allowFontScaling
                            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                            style={[
                                styles.categoryText,
                                {
                                    color: isActive
                                        ? tokens.text.onAccent
                                        : tokens.text.primary,
                                },
                            ]}
                        >
                            {cat}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Background content hidden from accessibility tree while Drawer is open */}
            <View
                style={styles.container}
                importantForAccessibility={isOpen ? 'no-hide-descendants' : 'auto'}
                accessibilityElementsHidden={isOpen}
            >
                {renderHeader()}

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 110 }}
                    keyboardShouldPersistTaps="handled"
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={async () => {
                                setRefreshing(true);
                                await refresh().catch(() => {});
                                setRefreshing(false);
                            }}
                            tintColor={tokens.brand.orange}
                        />
                    }
                >
                    {renderSearchBar()}
                    {renderCategories()}

                    {isLoading ? (
                        <View style={styles.skeletonContainer} testID="explore-skeleton-list">
                            <SkeletonCard />
                            <SkeletonCard />
                        </View>
                    ) : (
                        <>
                            {/* Senin için Seçtiklerimiz */}
                            {recommendedProjects.length > 0 && (
                                <>
                                    <View style={styles.sectionHeader}>
                                        <Text
                                            allowFontScaling
                                            maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
                                            style={[
                                                styles.sectionTitle,
                                                { color: tokens.text.primary },
                                            ]}
                                        >
                                            Senin için Seçtiklerimiz
                                        </Text>
                                        <TouchableOpacity
                                            onPress={() => navigation?.navigate('Teams')}
                                            style={styles.seeAllHit}
                                            accessibilityRole="button"
                                        >
                                            <Text
                                                allowFontScaling
                                                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                                                style={[
                                                    styles.seeAllText,
                                                    { color: tokens.brand.orange },
                                                ]}
                                            >
                                                Tümünü gör
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                    <ScrollView
                                        horizontal
                                        showsHorizontalScrollIndicator={false}
                                        contentContainerStyle={styles.horizontalScroll}
                                        testID="recommended-projects-list"
                                    >
                                        {recommendedProjects.map((project, index) => (
                                            <View
                                                key={project.id}
                                                ref={index === 0 ? firstCardTarget : undefined}
                                                collapsable={false}
                                            >
                                                <ProjectCard
                                                    project={project}
                                                    variant="horizontal"
                                                    onPress={handleNavigateProject}
                                                    testID={`recommended-card-${project.id}`}
                                                />
                                            </View>
                                        ))}
                                    </ScrollView>
                                </>
                            )}

                            {/* Popüler Projeler */}
                            {popularProjects.length > 0 && (
                                <>
                                    <View style={[styles.sectionHeader, { marginTop: Spacing.sm }]}>
                                        <Text
                                            allowFontScaling
                                            maxFontSizeMultiplier={MAX_HEADING_FONT_SIZE_MULTIPLIER}
                                            style={[
                                                styles.sectionTitle,
                                                { color: tokens.text.primary },
                                            ]}
                                        >
                                            Popüler Projeler
                                        </Text>
                                    </View>
                                    <View
                                        style={styles.verticalList}
                                        testID="popular-projects-list"
                                    >
                                        {popularProjects.map((project) => (
                                            <ProjectCard
                                                key={project.id}
                                                project={project}
                                                variant="vertical"
                                                onPress={handleNavigateProject}
                                                testID={`popular-card-${project.id}`}
                                            />
                                        ))}
                                    </View>
                                </>
                            )}

                            {/* Boş durum: hiç proje yok ya da filtreye uyan yok */}
                            {filteredProjects.length === 0 && (
                                <View style={styles.emptyBox} testID="explore-empty">
                                    <Ionicons name="folder-open-outline" size={40} color={tokens.text.tertiary} />
                                    <Text style={[styles.emptyTitle, { color: tokens.text.primary }]}>
                                        {state.projects.length === 0 ? 'Henüz proje yok' : 'Bu filtrede proje yok'}
                                    </Text>
                                    <Text style={[styles.emptyText, { color: tokens.text.secondary }]}>
                                        {state.projects.length === 0
                                            ? 'İlk projeyi sen oluştur; yeteneklere uygun kişiler başvursun.'
                                            : 'Başka bir kategori seç ya da aramayı değiştir.'}
                                    </Text>
                                    {state.projects.length === 0 ? (
                                        <TouchableOpacity
                                            style={[styles.emptyCta, { backgroundColor: tokens.brand.orange }]}
                                            onPress={() => navigation?.navigate('CreateProject')}
                                            accessibilityRole="button"
                                        >
                                            <Text style={[styles.emptyCtaText, { color: tokens.text.onAccent }]}>Proje oluştur</Text>
                                        </TouchableOpacity>
                                    ) : null}
                                </View>
                            )}
                        </>
                    )}
                </ScrollView>
            </View>

            <CustomDrawer
                isOpen={isOpen}
                onClose={closeDrawer}
                onSelectItem={handleDrawerItemSelect}
            />

            <FontComparisonModal
                visible={isFontModalVisible}
                onClose={() => setIsFontModalVisible(false)}
            />
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.sm,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    fontCompareBtn: {
        minHeight: 36,
        paddingHorizontal: Spacing.xs + 2,
        borderRadius: Radius.sm,
        backgroundColor: tokens.bg.elevated,
        borderWidth: 1,
        borderColor: tokens.border.subtle,
        alignItems: 'center',
        justifyContent: 'center',
    },
    fontCompareBtnText: {
        ...Typography.label,
        color: tokens.text.secondary,
    },
    iconBtn: {
        minWidth: Sizing.minTouchTarget,
        minHeight: Sizing.minTouchTarget,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notificationDot: {
        position: 'absolute',
        top: 8,
        right: 10,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: tokens.banner.red,
        borderWidth: 1,
        borderColor: tokens.text.primary,
    },
    avatarBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        overflow: 'hidden',
    },
    avatarImg: {
        width: '100%',
        height: '100%',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: Spacing.md,
        marginTop: Spacing.xs,
        paddingHorizontal: Spacing.md,
        minHeight: Sizing.inputHeight,
        borderRadius: Radius.lg,
        borderWidth: 1,
    },
    searchInput: {
        flex: 1,
        marginLeft: Spacing.xs,
        ...Typography.body,
        paddingVertical: Spacing.xs,
    },
    categoriesScroll: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        gap: Spacing.xs,
    },
    categoryPill: {
        minHeight: Sizing.filterChipHeight,
        paddingHorizontal: Spacing.lg - 4,
        paddingVertical: Spacing.xs + 2,
        borderRadius: Radius.full,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    categoryText: {
        ...Typography.chip,
    },
    skeletonContainer: {
        padding: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        marginBottom: Spacing.sm,
    },
    sectionTitle: {
        ...Typography.title,
    },
    seeAllHit: {
        minHeight: Sizing.minTouchTarget,
        justifyContent: 'center',
        paddingHorizontal: Spacing.xs,
    },
    seeAllText: {
        ...Typography.label,
    },
    emptyBox: { alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xl, gap: 8 },
    emptyTitle: { ...Typography.cardTitle, textAlign: 'center' },
    emptyText: { ...Typography.body, textAlign: 'center' },
    emptyCta: { marginTop: 8, paddingHorizontal: 20, minHeight: 48, borderRadius: 12, justifyContent: 'center' },
    emptyCtaText: { ...Typography.label, fontWeight: '700' },
    horizontalScroll: {
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.xl,
        gap: Spacing.md,
    },
    verticalList: {
        paddingHorizontal: Spacing.md,
        gap: Spacing.md,
    },
}));
