import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { CustomDrawer, SkeletonCard } from '@/components';
import { getColors } from '@/theme';
import { useTheme } from '@/context';
import { useGlobalState, Project } from '@/context/GlobalStateContext';

const { width } = Dimensions.get('window');

// Mock Data
const categories = ['Tümü', 'Yazılım', 'Tasarım', 'Pazarlama', 'Yapay Zeka'];

const recommendedProjects = [
    {
        id: 'r1',
        title: 'Campus Connect Mobile',
        category: 'Yazılım',
        description: 'Öğrencilerin kampüs içi etkinliklerini yöneten bir sosyal ağ projesi.',
        timeLeft: '3 Hafta Kaldı',
        participants: 3,
    },
    {
        id: 'r2',
        title: 'Re-Brand Identity',
        category: 'Tasarım',
        description: 'Yerel bir kafe zinciri için kurumsal kimlik ve arayüz tasarımı.',
        timeLeft: '1 Hafta Kaldı',
        participants: 2,
    }
];

const popularProjects = [
    {
        id: 'p1',
        topLabel: 'YAPAY ZEKA',
        title: 'Smart Study Assistant',
        description: 'Ders notlarını analiz ederek otomatik testler ve çalışma planları oluşturan AI tabanlı web platformu.',
        tags: ['Python', 'React', 'OpenAI API'],
        currentParticipants: 4,
        totalParticipants: 5,
    },
    {
        id: 'p2',
        topLabel: 'PAZARLAMA',
        title: 'Green Campus Campaign',
        description: 'Kampüs genelinde sürdürülebilirlik bilincini artırmak için dijital pazarlama ve etkinlik stratejisi.',
        tags: ['Social Media', 'Strategy'],
        currentParticipants: 1,
        totalParticipants: 3,
    }
];

export function ExploreScreen({ navigation, onProjectPress }: any) {
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const { state } = useGlobalState();
    const themeColors = getColors(isDarkMode);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('Tümü');

    const recommendedProjects = state.projects.slice(0, 2);
    const popularProjects = state.projects.slice(1);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    const renderHeader = () => (
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
            <View style={styles.headerLeft}>
                <TouchableOpacity onPress={() => setIsDrawerOpen(true)} style={styles.iconBtn}>
                    <Ionicons name="menu" size={26} color={themeColors.text.primary} />
                </TouchableOpacity>
                <Text style={[styles.logoText, { color: themeColors.text.primary }]}>TEAMLINK</Text>
            </View>
            <View style={styles.headerRight}>
                <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Notifications')}>
                    <Ionicons name="notifications-outline" size={24} color={themeColors.text.primary} />
                    <View style={styles.notificationDot} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.avatarBtn}>
                    <Image source={{ uri: 'https://i.pravatar.cc/100?img=33' }} style={styles.avatarImg} />
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderSearchBar = () => (
        <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
            <Ionicons name="search" size={20} color={themeColors.text.muted} />
            <TextInput 
                placeholder="AI ile proje veya takım arkadaşı bul... ✨"
                placeholderTextColor={themeColors.text.muted}
                style={[styles.searchInput, { color: themeColors.text.primary }]}
            />
        </View>
    );

    const renderCategories = () => (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
            {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                    <TouchableOpacity 
                        key={cat} 
                        style={[
                            styles.categoryPill, 
                            { 
                                backgroundColor: isActive ? themeColors.text.primary : (isDarkMode ? themeColors.background.secondary : '#FFFFFF'),
                                borderColor: isActive ? themeColors.text.primary : (isDarkMode ? themeColors.glass.borderLight : '#E2E8F0')
                            }
                        ]}
                        onPress={() => setActiveCategory(cat)}
                    >
                        <Text style={[styles.categoryText, { color: isActive ? themeColors.background.primary : themeColors.text.primary }]}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );

    const renderRecommendedCard = (item: Project) => {
        if (item.isPrivate) {
            return (
                <TouchableOpacity 
                    key={item.id} 
                    activeOpacity={0.9}
                    style={[styles.recCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0', justifyContent: 'center', alignItems: 'center' }]}
                    onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}
                >
                    <Ionicons name="lock-closed-outline" size={32} color={themeColors.text.muted} style={{marginBottom: 8}} />
                    <Text style={[styles.recTitle, { color: themeColors.text.primary, textAlign: 'center' }]} numberOfLines={1}>{item.name}</Text>
                    <Text style={{color: themeColors.text.muted, fontSize: 12, marginTop: 4}}>Gizli Proje</Text>
                </TouchableOpacity>
            );
        }

        return (
            <TouchableOpacity 
                key={item.id} 
                activeOpacity={0.9}
                style={[styles.recCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}
                onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}
            >
                <View style={styles.recImagePlaceholder}>
                    <LinearGradient colors={isDarkMode ? ['#1E293B', '#0F172A'] : ['#E2E8F0', '#CBD5E1']} style={StyleSheet.absoluteFill} />
                    <View style={[styles.recBadge, { backgroundColor: isDarkMode ? themeColors.background.primary : '#FFFFFF' }]}>
                        <Text style={[styles.recBadgeText, { color: themeColors.text.secondary }]}>{item.category}</Text>
                    </View>
                </View>
                <View style={styles.recContent}>
                    <Text style={[styles.recTitle, { color: themeColors.text.primary }]} numberOfLines={1}>{item.name}</Text>
                    <Text style={[styles.recDesc, { color: themeColors.text.muted }]} numberOfLines={2}>{item.description}</Text>
                    
                    <View style={styles.recFooter}>
                        <View style={styles.avatarGroup}>
                            <View style={[styles.miniAvatar, { backgroundColor: '#CBD5E1', zIndex: 3 }]} />
                            <View style={[styles.miniAvatar, { backgroundColor: '#94A3B8', zIndex: 2, marginLeft: -8 }]} />
                            <View style={[styles.miniAvatar, { backgroundColor: themeColors.text.primary, zIndex: 1, marginLeft: -8, alignItems: 'center', justifyContent: 'center' }]}>
                                <Text style={{ fontSize: 10, color: themeColors.background.primary, fontWeight: 'bold' }}>+{item.teamSize}</Text>
                            </View>
                        </View>
                        <Text style={[styles.timeLeft, { color: themeColors.text.muted }]}>{item.duration || 'Belirtilmedi'}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    const renderPopularCard = (item: Project) => {
        if (item.isPrivate) {
            return (
                <View key={item.id} style={[styles.popCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0', paddingVertical: 24, alignItems: 'center' }]}>
                    <Ionicons name="lock-closed-outline" size={32} color={themeColors.text.muted} style={{marginBottom: 8}} />
                    <Text style={[styles.popTitle, { color: themeColors.text.primary }]}>{item.name}</Text>
                    <Text style={{color: themeColors.text.muted, fontSize: 12, marginTop: 4}}>Bu proje gizlidir</Text>
                    
                    <View style={[styles.popFooter, { width: '100%', marginTop: 24 }]}>
                        <View style={styles.participantsBox}>
                            <Ionicons name="eye-off-outline" size={16} color={themeColors.text.secondary} />
                            <Text style={[styles.participantsText, { color: themeColors.text.primary }]}>Gizli Kadro</Text>
                        </View>
                        <TouchableOpacity 
                            style={[styles.applyBtn, { backgroundColor: themeColors.text.primary }]}
                            onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}
                        >
                            <Text style={[styles.applyBtnText, { color: themeColors.background.primary }]}>İncele</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            );
        }

        const typeLabel = item.projectType === 'company' ? 'ŞİRKET PROJESİ' : 'BİREYSEL PROJE';
        const typeColor = item.projectType === 'company' ? '#F59E0B' : '#3B82F6';

        return (
            <View key={item.id} style={[styles.popCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
                <View style={styles.popHeader}>
                    <Text style={[styles.popTopLabel, { color: typeColor }]}>{typeLabel}</Text>
                    <Text style={[styles.popTopLabel, { color: themeColors.text.secondary }]}>{item.duration || 'Süre Belirtilmedi'}</Text>
                </View>
                <Text style={[styles.popTitle, { color: themeColors.text.primary }]}>{item.name}</Text>
                <Text style={[styles.popDesc, { color: themeColors.text.primary }]} numberOfLines={3}>{item.description}</Text>
                
                <View style={styles.tagsContainer}>
                    {item.stack && item.stack.map((tag: string) => (
                        <View key={tag} style={[styles.tagPill, { backgroundColor: isDarkMode ? themeColors.background.primary : '#F1F5F9' }]}>
                            <Text style={[styles.tagText, { color: themeColors.text.primary }]}>{tag}</Text>
                        </View>
                    ))}
                    {item.roles && item.roles.map((role) => (
                        <View key={role.title} style={[styles.tagPill, { backgroundColor: isDarkMode ? 'rgba(245,158,11,0.1)' : '#FEF3C7', borderColor: '#F59E0B', borderWidth: 0.5 }]}>
                            <Text style={[styles.tagText, { color: '#F59E0B' }]}>{role.title}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.popFooter}>
                    <View style={styles.participantsBox}>
                        <Ionicons name="people" size={16} color={themeColors.text.secondary} />
                        <Text style={[styles.participantsText, { color: themeColors.text.primary }]}>
                            {item.teamSize}/{item.teamCapacity || '?'} Katılımcı
                        </Text>
                    </View>
                    <TouchableOpacity 
                        style={[styles.applyBtn, { backgroundColor: themeColors.text.primary }]}
                        onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}
                    >
                        <Text style={[styles.applyBtnText, { color: themeColors.background.primary }]}>Başvur</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            {renderHeader()}
            
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }} keyboardShouldPersistTaps="handled">
                {renderSearchBar()}
                {renderCategories()}

                {isLoading ? (
                    <View style={{ padding: 20 }}><SkeletonCard /><SkeletonCard /></View>
                ) : (
                    <>
                        {/* Senin İçin Seçtiklerimiz */}
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Senin İçin Seçtiklerimiz</Text>
                                <Text style={[styles.sectionSubtitle, { color: themeColors.text.muted }]}>Yeteneklerine en uygun projeler</Text>
                            </View>
                            <TouchableOpacity onPress={() => navigation.navigate('Teams')}>
                                <Text style={[styles.seeAllText, { color: themeColors.text.secondary }]}>Tümünü Gör</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
                            {recommendedProjects.map(renderRecommendedCard)}
                        </ScrollView>

                        {/* Popüler Projeler */}
                        <View style={[styles.sectionHeader, { marginTop: 12 }]}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Popüler Projeler</Text>
                        </View>
                        <View style={styles.verticalList}>
                            {popularProjects.map(renderPopularCard)}
                        </View>
                    </>
                )}
            </ScrollView>

            <CustomDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

            {/* Create Project FAB */}
            <TouchableOpacity 
                style={styles.fab} 
                activeOpacity={0.8}
                onPress={() => navigation?.navigate('CreateProject')}
            >
                <LinearGradient colors={['#F97316', '#EA580C']} style={styles.fabGradient}>
                    <Ionicons name="add" size={28} color="#FFFFFF" />
                </LinearGradient>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingBottom: 12,
    },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    headerRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    iconBtn: { padding: 4 },
    logoText: { fontFamily: 'Syne-Bold', fontSize: 20, letterSpacing: 0.5 },
    notificationDot: {
        position: 'absolute',
        top: 4, right: 6,
        width: 8, height: 8,
        borderRadius: 4,
        backgroundColor: '#EF4444',
        borderWidth: 1,
        borderColor: '#FFFFFF',
    },
    avatarBtn: {
        width: 32, height: 32,
        borderRadius: 16,
        overflow: 'hidden',
    },
    avatarImg: { width: '100%', height: '100%' },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 16,
        marginTop: 8,
        paddingHorizontal: 16,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontFamily: 'DMSans-Regular',
        fontSize: 15,
    },
    categoriesScroll: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 8,
    },
    categoryPill: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
    },
    categoryText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 14,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    sectionTitle: {
        fontFamily: 'Syne-Bold',
        fontSize: 18,
    },
    sectionSubtitle: {
        fontFamily: 'DMSans-Regular',
        fontSize: 12,
        marginTop: 2,
    },
    seeAllText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 13,
    },
    horizontalScroll: {
        paddingHorizontal: 16,
        paddingBottom: 24,
        gap: 16,
    },
    recCard: {
        width: width * 0.7,
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 3,
    },
    recImagePlaceholder: {
        height: 120,
        width: '100%',
        position: 'relative',
    },
    recBadge: {
        position: 'absolute',
        top: 12, left: 12,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    recBadgeText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
    },
    recContent: {
        padding: 16,
    },
    recTitle: {
        fontFamily: 'DMSans-Medium',
        fontSize: 15,
        marginBottom: 6,
    },
    recDesc: {
        fontFamily: 'DMSans-Regular',
        fontSize: 13,
        lineHeight: 18,
        marginBottom: 16,
    },
    recFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    avatarGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniAvatar: {
        width: 24, height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    timeLeft: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
    },
    verticalList: {
        paddingHorizontal: 16,
        gap: 16,
    },
    popCard: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 3,
    },
    popHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    popTopLabel: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
        letterSpacing: 0.5,
    },
    popTitle: {
        fontFamily: 'Syne-Bold',
        fontSize: 17,
        marginBottom: 8,
    },
    popDesc: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 16,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 20,
    },
    tagPill: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    tagText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
    },
    popFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    participantsBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,102,153,0.08)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        gap: 6,
    },
    participantsText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
    },
    applyBtn: {
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 12,
    },
    applyBtnText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 14,
    },
    fab: {
        position: 'absolute',
        bottom: 100, right: 20,
        elevation: 8,
        shadowColor: '#F97316',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    fabGradient: {
        width: 56, height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    }
});
