import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Animated, Modal, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import {
    withTiming,
    Easing,
    runOnJS,
    useReducedMotion,
} from 'react-native-reanimated';
import { getColors, Typography } from '@/theme';
import { useTheme, useDrawer } from '@/context';
import { UserAvatar, TeamLinkLogo, CustomDrawer, ProfileCover } from '@/components';
import { useGlobalState, useToast } from '@/context';
import { pickAvatar } from '@/components/profile/ProfileForm';
import { isApiConfigured } from '@/api/client';
import { updateMyProfile } from '@/api/data';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

const { width, height } = Dimensions.get('window');

const tabs = ['Hakkında', 'Oluşturulan', 'Katılım Sağlananlar'];

export function ProfileScreen({ navigation }: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const { isOpen, progress, toggleDrawer, closeDrawer, syncOpenState } = useDrawer();
    const reducedMotion = useReducedMotion();
    const themeColors = getColors(isDarkMode);
    const [activeTab, setActiveTab] = useState('Hakkında');
    const [isPhotoModalVisible, setPhotoModalVisible] = useState(false);
    const { state, setState } = useGlobalState();
    const { showToast } = useToast();
    const me = state.user;
    const myProjects = state.projects.filter((p) => me && p.ownerId === me.id);

    const changePhoto = async (remove = false) => {
        setPhotoModalVisible(false);
        try {
            const uri = remove ? '' : await pickAvatar();
            if (uri === null || !me) return;
            setState({ user: { ...me, avatar: uri || undefined } });
            if (isApiConfigured) await updateMyProfile({ avatarUrl: uri });
            showToast(remove ? 'Fotoğraf kaldırıldı.' : 'Profil fotoğrafın güncellendi.', 'success');
        } catch {
            showToast('Fotoğraf kaydedilemedi.', 'error');
        }
    };
    
    // Animation for header background
    const scrollY = useRef(new Animated.Value(0)).current;
    
    const headerOpacity = scrollY.interpolate({
        inputRange: [0, 100],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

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
            navigation.navigate('Settings');
        } else if (title === 'Bildirim Tercihleri') {
            navigation.navigate('Notifications');
        } else {
            navigation.navigate('EmptyState', {
                title,
                message: `${title} bölümü yakında güncellenecektir.`,
                icon: 'information-circle-outline',
            });
        }
    };

    const renderHeader = () => (
        <GestureDetector gesture={headerPanDownGesture}>
            <View style={[styles.headerContainer, { height: insets.top + 60, paddingTop: insets.top }]}>
                {/* Animated solid background */}
                <Animated.View 
                    style={[
                        StyleSheet.absoluteFill, 
                        { backgroundColor: isDarkMode ? tokens.bg.header : tokens.logo.navy, opacity: headerOpacity }
                    ]} 
                />
                <View style={styles.headerBtns}>
                    <TeamLinkLogo
                        progress={progress}
                        onPress={toggleDrawer}
                        expanded={isOpen}
                        variant="header"
                        onMedia
                    />
                    <View style={{ flexDirection: 'row', gap: 16 }}>
                        <TouchableOpacity style={styles.iconBtn}>
                            <Ionicons name="search" size={24} color={tokens.text.onMedia} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Notifications')}>
                            <Ionicons name="notifications-outline" size={24} color={tokens.text.onMedia} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </GestureDetector>
    );

    const renderProfileInfo = () => (
        <View>
            {/* Cover Photo */}
            <TouchableOpacity activeOpacity={0.9} onPress={() => setPhotoModalVisible(true)}>
                <ProfileCover height={insets.top + 140} />
            </TouchableOpacity>

            <View style={styles.profileInfoWrapper}>
                <View style={styles.avatarContainer}>
                    <TouchableOpacity activeOpacity={0.9} onPress={() => setPhotoModalVisible(true)}>
                        <UserAvatar source={me?.avatar} name={me?.name ?? ''} size="2xl" style={[styles.avatarImg, { overflow: 'hidden' }]} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.editAvatarBtn} onPress={() => setPhotoModalVisible(true)}>
                        <Ionicons name="pencil" size={16} color={tokens.text.onAccent} />
                    </TouchableOpacity>
                </View>
                
                <Text style={[styles.nameText, { color: themeColors.text.primary }]}>{me?.name || 'Adını ekle'}</Text>
                {me?.title ? (
                    <Text style={[styles.titleText, { color: themeColors.text.muted }]}>{me.title}</Text>
                ) : null}

                <TouchableOpacity
                    style={styles.socialLinkBtn}
                    onPress={() => navigation.navigate('EditProfile')}
                    accessibilityRole="button"
                    testID="profile-edit-button"
                >
                    <Ionicons name="create-outline" size={16} color={tokens.brand.orange} />
                    <Text style={[styles.socialLinkText, { color: tokens.brand.orange }]}>Profili düzenle</Text>
                </TouchableOpacity>

                {me?.bio ? (
                    <Text style={[styles.bioText, { color: themeColors.text.primary }]}>{me.bio}</Text>
                ) : null}
            </View>
        </View>
    );

    const renderTabs = () => (
        <View style={[styles.tabsContainer, { borderBottomColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }]}>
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

    const renderEmpty = (icon: any, text: string, cta?: { label: string; onPress: () => void }) => (
        <View style={styles.emptyBox}>
            <Ionicons name={icon} size={36} color={themeColors.text.muted} />
            <Text style={[styles.emptyText, { color: themeColors.text.muted }]}>{text}</Text>
            {cta ? (
                <TouchableOpacity onPress={cta.onPress} style={styles.emptyCta} accessibilityRole="button">
                    <Text style={styles.emptyCtaText}>{cta.label}</Text>
                </TouchableOpacity>
            ) : null}
        </View>
    );

    const renderProjectList = () =>
        myProjects.length === 0
            ? renderEmpty('folder-open-outline', 'Henüz bir proje oluşturmadın.', {
                  label: 'Proje oluştur',
                  onPress: () => navigation.navigate('CreateProject'),
              })
            : myProjects.map((project) => (
                  <TouchableOpacity
                      key={project.id}
                      onPress={() => navigation.navigate('ProjectDetail', { projectId: project.id })}
                      style={[styles.projectCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }]}
                  >
                      <View style={styles.projectCardHeader}>
                          <View style={[styles.projectCatPill, { backgroundColor: tokens.brand.blueMuted }]}>
                              <Text style={[styles.projectCatText, { color: tokens.brand.blue }]}>{project.category.toLocaleUpperCase('tr-TR')}</Text>
                          </View>
                      </View>
                      <Text style={[styles.projectTitle, { color: themeColors.text.primary }]}>{project.name}</Text>
                      <Text style={[styles.projectDesc, { color: themeColors.text.primary }]} numberOfLines={3}>{project.description}</Text>
                  </TouchableOpacity>
              ));

    const renderContent = () => {
        if (activeTab === 'Hakkında') {
            return (
                <View style={styles.contentPadding}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Yetenekler</Text>
                    {me?.skills?.length ? (
                        <View style={styles.skillsContainer}>
                            {me.skills.map((skill, i) => (
                                <View
                                    key={skill}
                                    style={[styles.skillPill, { backgroundColor: i === 0 ? tokens.brand.orangeSubtle : (isDarkMode ? themeColors.background.primary : tokens.bg.elevated) }]}
                                >
                                    <Text style={[styles.skillText, { color: i === 0 ? tokens.brand.orange : themeColors.text.primary }]}>{skill}</Text>
                                </View>
                            ))}
                        </View>
                    ) : (
                        renderEmpty('sparkles-outline', 'Henüz yetenek eklemedin.', {
                            label: 'Yetenek ekle',
                            onPress: () => navigation.navigate('EditProfile'),
                        })
                    )}

                    <View style={styles.projectsHeader}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Projelerim</Text>
                    </View>
                    {renderProjectList()}
                </View>
            );
        }
        if (activeTab === 'Oluşturulan') {
            return <View style={styles.contentPadding}>{renderProjectList()}</View>;
        }
        return (
            <View style={styles.contentPadding}>
                {renderEmpty('people-outline', 'Henüz bir projeye katılmadın.', {
                    label: 'Projeleri keşfet',
                    onPress: () => navigation.navigate('Explore'),
                })}
            </View>
        );
    };

    const renderPhotoModal = () => (
        <Modal visible={isPhotoModalVisible} transparent animationType="fade">
            <TouchableWithoutFeedback onPress={() => setPhotoModalVisible(false)}>
                <View style={styles.modalOverlay}>
                    <TouchableWithoutFeedback>
                        <View style={[styles.modalContent, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface }]}>
                            <View style={styles.modalHandle} />
                            
                            <TouchableOpacity style={styles.modalOption} onPress={() => changePhoto(false)}>
                                <Ionicons name="images-outline" size={24} color={themeColors.text.primary} />
                                <Text style={[styles.modalOptionText, { color: themeColors.text.primary }]}>Fotoğraf Seç</Text>
                            </TouchableOpacity>
                            
<View style={[styles.modalDivider, { backgroundColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }]} />
                            
                            <TouchableOpacity style={styles.modalOption} onPress={() => changePhoto(true)}>
                                <Ionicons name="trash-outline" size={24} color={tokens.semantic.danger} />
                                <Text style={[styles.modalOptionText, { color: tokens.semantic.danger }]}>Fotoğrafı Kaldır</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );

    return (
        <View style={[styles.container, { backgroundColor: 'transparent' }]}>
            <View
                style={styles.container}
                importantForAccessibility={isOpen ? 'no-hide-descendants' : 'auto'}
                accessibilityElementsHidden={isOpen}
            >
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
            </View>

            <CustomDrawer
                isOpen={isOpen}
                onClose={closeDrawer}
                onSelectItem={handleDrawerItemSelect}
            />

            {renderPhotoModal()}
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: { flex: 1 },
    emptyBox: { alignItems: 'center', paddingVertical: 28, gap: 10 },
    emptyText: { ...Typography.body, textAlign: 'center' },
    emptyCta: { paddingHorizontal: 18, minHeight: 44, justifyContent: 'center', borderRadius: 12, backgroundColor: tokens.brand.orange },
    emptyCtaText: { ...Typography.label, color: tokens.text.onAccent, fontWeight: '700' },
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
        ...Typography.cardTitle,
        color: tokens.text.onMedia,
    },
    coverPhoto: {
        width: '100%',
        backgroundColor: tokens.logo.navy, // fallback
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
        borderColor: tokens.border.subtle,
    },
    editAvatarBtn: {
        position: 'absolute',
        bottom: 0, right: -4,
        backgroundColor: tokens.brand.orange,
        width: 32, height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: tokens.border.subtle,
    },
    nameText: {
        ...Typography.title,
        marginBottom: 4,
    },
    titleText: {
        ...Typography.label,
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
        ...Typography.label,
    },
    bioText: {
        ...Typography.body,
        textAlign: 'center',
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
        ...Typography.label,
    },
    contentPadding: {
        padding: 24,
    },
    sectionTitle: {
        ...Typography.cardTitle,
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
        ...Typography.label,
    },
    projectsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    seeAllText: {
        ...Typography.label,
    },
    projectCard: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 20,
        marginBottom: 16,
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
        ...Typography.caption,
        letterSpacing: 0.5,
    },
    projectTitle: {
        ...Typography.cardTitle,
        marginBottom: 8,
    },
    projectDesc: {
        ...Typography.label,
        marginBottom: 4,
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
        backgroundColor: tokens.bg.scrim,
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
        backgroundColor: tokens.border.subtle,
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
        ...Typography.body,
        marginLeft: 16,
    },
    modalDivider: {
        width: '100%',
        height: 1,
        marginVertical: 8,
    }
}));
