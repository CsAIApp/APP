import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Animated, Modal, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getColors } from '@/theme';
import { useTheme } from '@/context';
import { UserAvatar } from '@/components';

const { width } = Dimensions.get('window');

const tabs = ['Hakkında', 'Oluşturulan', 'Katılım Sağlananlar'];

const skills = [
    { name: 'React', type: 'normal' },
    { name: 'TypeScript', type: 'normal' },
    { name: 'UI/UX Design', type: 'highlight' },
    { name: 'Node.js', type: 'normal' },
    { name: 'Tailwind CSS', type: 'normal' },
];

const mockProjects = [
    {
        id: '1',
        category: 'YAZILIM',
        title: 'Kampüs Sosyal Ağı',
        description: 'Üniversite öğrencilerinin ders notu paylaştığı ve etkinlik düzenlediği bir platform projesi.',
        likes: 24,
        comments: 8,
        avatars: ['https://i.pravatar.cc/100?img=1', 'https://i.pravatar.cc/100?img=2'],
        extraAvatars: 2
    },
    {
        id: '2',
        category: 'TASARIM',
        title: 'Modern Kütüphane UI',
        description: 'Kütüphane otomasyon sistemleri için modern ve kullanıcı dostu arayüz tasarımı çalışması.',
        likes: 156,
        comments: 0,
        avatars: ['https://i.pravatar.cc/100?img=3'],
        extraAvatars: 1
    }
];

export function ProfileScreen({ navigation }: any) {
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const [activeTab, setActiveTab] = useState('Hakkında');
    const [isPhotoModalVisible, setPhotoModalVisible] = useState(false);
    
    // Animation for header background
    const scrollY = useRef(new Animated.Value(0)).current;
    
    const headerOpacity = scrollY.interpolate({
        inputRange: [0, 100],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    const renderHeader = () => (
        <View style={[styles.headerContainer, { height: insets.top + 60, paddingTop: insets.top }]}>
            {/* Animated solid background */}
            <Animated.View 
                style={[
                    StyleSheet.absoluteFill, 
                    { backgroundColor: isDarkMode ? themeColors.background.secondary : '#004577', opacity: headerOpacity }
                ]} 
            />
            <View style={styles.headerBtns}>
                <TouchableOpacity onPress={() => navigation.push('Settings')} style={styles.iconBtn}>
                    <Ionicons name="menu" size={26} color="#FFFFFF" />
                </TouchableOpacity>
                <Text style={styles.headerLogoText}>TEAMLINK</Text>
                <View style={{ flexDirection: 'row', gap: 16 }}>
                    <TouchableOpacity style={styles.iconBtn}>
                        <Ionicons name="search" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Notifications')}>
                        <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    const renderProfileInfo = () => (
        <View>
            {/* Cover Photo */}
            <TouchableOpacity activeOpacity={0.9} onPress={() => setPhotoModalVisible(true)}>
                <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=1000&auto=format&fit=crop' }} 
                    style={[styles.coverPhoto, { height: insets.top + 140 }]} 
                />
            </TouchableOpacity>

            <View style={styles.profileInfoWrapper}>
                <View style={styles.avatarContainer}>
                    <TouchableOpacity activeOpacity={0.9} onPress={() => setPhotoModalVisible(true)}>
                        <UserAvatar source={undefined} name="Öğrenci Adı" size="2xl" style={[styles.avatarImg, { overflow: 'hidden' }]} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.editAvatarBtn} onPress={() => setPhotoModalVisible(true)}>
                        <Ionicons name="pencil" size={16} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
                
                <Text style={[styles.nameText, { color: themeColors.text.primary }]}>Öğrenci Adı</Text>
                <Text style={[styles.titleText, { color: themeColors.text.muted }]}>Yazılım Geliştirici | 3. Sınıf</Text>
                
                <View style={styles.socialLinks}>
                    <TouchableOpacity style={styles.socialLinkBtn}>
                        <Ionicons name="logo-github" size={16} color={themeColors.text.muted} />
                        <Text style={[styles.socialLinkText, { color: themeColors.text.muted }]}>GitHub</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialLinkBtn}>
                        <Ionicons name="logo-linkedin" size={16} color={themeColors.text.muted} />
                        <Text style={[styles.socialLinkText, { color: themeColors.text.muted }]}>LinkedIn</Text>
                    </TouchableOpacity>
                </View>

                <Text style={[styles.bioText, { color: themeColors.text.primary }]}>
                    Full-stack web geliştirme ile ilgileniyorum. React ve Node.js ekosisteminde projeler üretmekten keyif alıyorum.
                </Text>
            </View>
        </View>
    );

    const renderTabs = () => (
        <View style={[styles.tabsContainer, { borderBottomColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
            {tabs.map(tab => {
                const isActive = activeTab === tab;
                return (
                    <TouchableOpacity 
                        key={tab} 
                        style={[styles.tabBtn, isActive && { borderBottomColor: themeColors.text.primary }]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text style={[
                            styles.tabText, 
                            { color: isActive ? themeColors.text.primary : themeColors.text.muted },
                            isActive && { fontFamily: 'DMSans-Medium' }
                        ]}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );

    const renderContent = () => {
        if (activeTab === 'Hakkında') {
            return (
                <View style={styles.contentPadding}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Yetenekler</Text>
                    <View style={styles.skillsContainer}>
                        {skills.map(skill => (
                            <View 
                                key={skill.name} 
                                style={[
                                    styles.skillPill, 
                                    { 
                                        backgroundColor: skill.type === 'highlight' 
                                            ? 'rgba(249, 115, 22, 0.1)' 
                                            : (isDarkMode ? themeColors.background.primary : '#F1F5F9')
                                    }
                                ]}
                            >
                                <Text style={[
                                    styles.skillText, 
                                    { color: skill.type === 'highlight' ? '#EA580C' : themeColors.text.primary }
                                ]}>
                                    {skill.name}
                                </Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.projectsHeader}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Projelerim</Text>
                        <TouchableOpacity>
                            <Text style={[styles.seeAllText, { color: themeColors.text.secondary }]}>Tümünü Gör {'>'}</Text>
                        </TouchableOpacity>
                    </View>

                    {mockProjects.map(project => (
                        <View key={project.id} style={[styles.projectCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
                            <View style={styles.projectCardHeader}>
                                <View style={[styles.projectCatPill, { backgroundColor: project.category === 'TASARIM' ? 'rgba(249, 115, 22, 0.1)' : 'rgba(0, 102, 153, 0.1)' }]}>
                                    <Text style={[styles.projectCatText, { color: project.category === 'TASARIM' ? '#EA580C' : '#006699' }]}>{project.category}</Text>
                                </View>
                                <TouchableOpacity>
                                    <Ionicons name="ellipsis-vertical" size={20} color={themeColors.text.muted} />
                                </TouchableOpacity>
                            </View>
                            
                            <Text style={[styles.projectTitle, { color: themeColors.text.primary }]}>{project.title}</Text>
                            <Text style={[styles.projectDesc, { color: themeColors.text.primary }]}>{project.description}</Text>
                            
                            <View style={styles.projectFooter}>
                                <View style={styles.avatarGroup}>
                                    {project.avatars.map((uri, idx) => (
                                        <Image key={idx} source={{ uri }} style={[styles.miniAvatar, { borderColor: themeColors.background.primary, zIndex: 10 - idx }]} />
                                    ))}
                                    {project.extraAvatars > 0 && (
                                        <View style={[styles.extraAvatar, { backgroundColor: isDarkMode ? themeColors.background.primary : '#E2E8F0', borderColor: themeColors.background.primary }]}>
                                            <Text style={[styles.extraAvatarText, { color: themeColors.text.primary }]}>+{project.extraAvatars}</Text>
                                        </View>
                                    )}
                                </View>
                                <View style={styles.statsGroup}>
                                    <View style={styles.statItem}>
                                        <Ionicons name="heart-outline" size={16} color={themeColors.text.muted} />
                                        <Text style={[styles.statText, { color: themeColors.text.muted }]}>{project.likes}</Text>
                                    </View>
                                    {project.comments > 0 && (
                                        <View style={styles.statItem}>
                                            <Ionicons name="chatbubble-outline" size={16} color={themeColors.text.muted} />
                                            <Text style={[styles.statText, { color: themeColors.text.muted }]}>{project.comments}</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </View>
                    ))}
                </View>
            );
        }
        
        return (
            <View style={[styles.contentPadding, { alignItems: 'center', marginTop: 40 }]}>
                <Text style={{ color: themeColors.text.muted }}>Henüz içerik yok.</Text>
            </View>
        );
    };

    const renderPhotoModal = () => (
        <Modal visible={isPhotoModalVisible} transparent animationType="fade">
            <TouchableWithoutFeedback onPress={() => setPhotoModalVisible(false)}>
                <View style={styles.modalOverlay}>
                    <TouchableWithoutFeedback>
                        <View style={[styles.modalContent, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF' }]}>
                            <View style={styles.modalHandle} />
                            
                            <TouchableOpacity style={styles.modalOption} onPress={() => setPhotoModalVisible(false)}>
                                <Ionicons name="images-outline" size={24} color={themeColors.text.primary} />
                                <Text style={[styles.modalOptionText, { color: themeColors.text.primary }]}>Fotoğraf Seç</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={styles.modalOption} onPress={() => setPhotoModalVisible(false)}>
                                <Ionicons name="camera-outline" size={24} color={themeColors.text.primary} />
                                <Text style={[styles.modalOptionText, { color: themeColors.text.primary }]}>Fotoğraf Çek</Text>
                            </TouchableOpacity>
                            
                            <View style={[styles.modalDivider, { backgroundColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]} />
                            
                            <TouchableOpacity style={styles.modalOption} onPress={() => setPhotoModalVisible(false)}>
                                <Ionicons name="trash-outline" size={24} color="#EF4444" />
                                <Text style={[styles.modalOptionText, { color: '#EF4444' }]}>Fotoğrafı Kaldır</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            {renderHeader()}
            
            <Animated.ScrollView 
                showsVerticalScrollIndicator={false} 
                contentContainerStyle={{ paddingBottom: 100 }}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
            >
                {renderProfileInfo()}
                {renderTabs()}
                {renderContent()}
            </Animated.ScrollView>

            {renderPhotoModal()}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    headerContainer: {
        position: 'absolute',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        justifyContent: 'center',
    },
    headerBtns: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    iconBtn: { padding: 4 },
    headerLogoText: {
        fontFamily: 'Syne-Bold',
        fontSize: 20,
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
    coverPhoto: {
        width: '100%',
        backgroundColor: '#004577', // fallback
    },
    profileInfoWrapper: {
        alignItems: 'center',
        marginTop: -50, // Pulls avatar up to overlap cover photo
        paddingHorizontal: 24,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarImg: {
        width: 100, height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#FFFFFF',
    },
    editAvatarBtn: {
        position: 'absolute',
        bottom: 0, right: -4,
        backgroundColor: '#F97316',
        width: 32, height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
    },
    nameText: {
        fontFamily: 'Syne-Bold',
        fontSize: 22,
        marginBottom: 4,
    },
    titleText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        marginBottom: 12,
    },
    socialLinks: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 16,
    },
    socialLinkBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    socialLinkText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 13,
    },
    bioText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    tabsContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
    },
    tabBtn: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    tabText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
    },
    contentPadding: {
        padding: 24,
    },
    sectionTitle: {
        fontFamily: 'Syne-Bold',
        fontSize: 16,
        marginBottom: 12,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 32,
    },
    skillPill: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    skillText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 13,
    },
    projectsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    seeAllText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 13,
    },
    projectCard: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    projectCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    projectCatPill: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    projectCatText: {
        fontFamily: 'Syne-Bold',
        fontSize: 10,
        letterSpacing: 0.5,
    },
    projectTitle: {
        fontFamily: 'Syne-Bold',
        fontSize: 18,
        marginBottom: 8,
    },
    projectDesc: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 16,
    },
    projectFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    avatarGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniAvatar: {
        width: 28, height: 28,
        borderRadius: 14,
        borderWidth: 2,
        marginLeft: -8,
    },
    extraAvatar: {
        width: 28, height: 28,
        borderRadius: 14,
        borderWidth: 2,
        marginLeft: -8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    extraAvatarText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    statsGroup: {
        flexDirection: 'row',
        gap: 16,
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 13,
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
    fabInner: {
        width: 56, height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    modalContent: {
        width: '100%',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 10,
    },
    modalHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#CBD5E1',
        borderRadius: 2,
        marginBottom: 24,
    },
    modalOption: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingVertical: 16,
    },
    modalOptionText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 16,
        marginLeft: 16,
    },
    modalDivider: {
        width: '100%',
        height: 1,
        marginVertical: 8,
    }
});
