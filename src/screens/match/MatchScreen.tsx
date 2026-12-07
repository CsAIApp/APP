import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassCard, RadarChart, GlassButton } from '@/components';
import { getColors, Typography } from '@/theme';
import { useTheme, useGlobalState } from '@/context';
import { SkillSelectionModal } from './SkillSelectionModal';
import { ApplicationModal } from '@/components/modals/ApplicationModal';
import { Ionicons } from '@expo/vector-icons';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

const { width, height } = Dimensions.get('window');

// Mock Data
const MOCK_CANDIDATES = [
    {
        id: '1',
        name: 'Berke Yılmaz',
        role: 'Frontend Developer',
        matchPercent: 85,
        stats: [80, 50, 20, 90, 60] as [number, number, number, number, number],
        skills: ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'GraphQL']
    },
    {
        id: '2',
        name: 'Aylin Çelik',
        role: 'UI/UX Designer',
        matchPercent: 92,
        stats: [40, 95, 60, 85, 75] as [number, number, number, number, number],
        skills: ['Figma', 'Prototyping', 'User Research', 'Adobe XD', 'Wireframing']
    }
];

export function MatchScreen({ navigation }: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const { state } = useGlobalState();
    const themeColors = getColors(isDarkMode);
    
    // UI State
    const [activeTab, setActiveTab] = useState<'candidates' | 'projects'>('candidates');
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    
    // Skills State
    const [mySkills, setMySkills] = useState<string[]>([]);
    const [showSkillModal, setShowSkillModal] = useState(false);
    
    // Application Modal State
    const [showApplicationModal, setShowApplicationModal] = useState(false);

    // Derived State
    const myProjects = state.projects.filter(p => p.ownerId === state.user?.id);
    
    useEffect(() => {
        if (myProjects.length > 0 && !selectedProjectId) {
            setSelectedProjectId(myProjects[0].id);
        }
    }, [myProjects]);

    // Candidate Match Logic (Ekip Arkadaşı Eşleşme)
    const currentProject = myProjects.find(p => p.id === selectedProjectId);
    
    // Filter candidates (mocking that we check if they already applied to this project)
    const validCandidates = MOCK_CANDIDATES.filter(c => {
        if (!currentProject) return true;
        const alreadyApplied = currentProject.applicants?.some(a => a.id === c.id);
        return !alreadyApplied;
    });

    const candidate = validCandidates[currentIndex % Math.max(validCandidates.length, 1)];

    // Project Match Logic (Proje Eşleşme)
    // Filter projects (mocking global projects)
    const otherProjects = state.projects.filter(p => p.ownerId !== state.user?.id);
    const validProjects = otherProjects.filter(p => {
        // Here we could filter out projects we already applied to
        return true; 
    });
    const projectToJoin = validProjects[currentIndex % Math.max(validProjects.length, 1)];

    // Initial Skills Check
    useEffect(() => {
        if (mySkills.length !== 5) {
            setShowSkillModal(true);
        }
    }, []);

    const handlePass = () => {
        setCurrentIndex(prev => prev + 1);
    };

    const handleAction = () => {
        if (activeTab === 'candidates') {
            // Davet Et
            Alert.alert("Davet Gönderildi", `${candidate?.name} adlı kullanıcıya projeniz için davet gönderildi.`);
            setCurrentIndex(prev => prev + 1);
        } else {
            // Başvur
            if (!projectToJoin) return;
            // Mocking the scenario where project owner already invited the user
            const hasInvite = false; // Change this to test the feature
            
            if (hasInvite) {
                Alert.alert("Zaten Davetlisiniz!", "Projeden size zaten bir davet geldi.", [{ text: "Tamam" }]);
                setCurrentIndex(prev => prev + 1);
            } else {
                setShowApplicationModal(true);
            }
        }
    };

    const renderTabs = () => (
        <View style={[styles.tabContainer, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.elevated }]}>
            <TouchableOpacity 
                style={[styles.tabBtn, activeTab === 'candidates' && [styles.tabBtnActive, { backgroundColor: themeColors.background.primary, shadowColor: '#000' }]]}
                onPress={() => { setActiveTab('candidates'); setCurrentIndex(0); }}
            >
                <Text style={[styles.tabText, { color: activeTab === 'candidates' ? themeColors.text.primary : themeColors.text.muted }]}>
                    Ekip Arkadaşı
                </Text>
            </TouchableOpacity>
            <TouchableOpacity 
                style={[styles.tabBtn, activeTab === 'projects' && [styles.tabBtnActive, { backgroundColor: themeColors.background.primary, shadowColor: '#000' }]]}
                onPress={() => { setActiveTab('projects'); setCurrentIndex(0); }}
            >
                <Text style={[styles.tabText, { color: activeTab === 'projects' ? themeColors.text.primary : themeColors.text.muted }]}>
                    Proje
                </Text>
            </TouchableOpacity>
        </View>
    );

    const renderEmptyProjects = () => (
        <View style={styles.emptyContainer}>
            <Ionicons name="folder-open-outline" size={64} color={themeColors.text.muted} />
            <Text style={[styles.emptyTitle, { color: themeColors.text.primary }]}>Henüz bir projen yok.</Text>
            <TouchableOpacity 
                style={[styles.createBtn, { backgroundColor: themeColors.text.primary }]}
                onPress={() => navigation.navigate('CreateProject')}
            >
                <Text style={[styles.createBtnText, { color: themeColors.background.primary }]}>Şimdi bir proje yayınlamak için buraya tıkla</Text>
            </TouchableOpacity>
        </View>
    );

    const renderContent = () => {
        if (activeTab === 'candidates' && myProjects.length === 0) return renderEmptyProjects();

        if (mySkills.length !== 5) {
            return (
                <View style={styles.emptyContainer}>
                    <Ionicons name="color-filter-outline" size={64} color={themeColors.text.muted} />
                    <Text style={[styles.emptyTitle, { color: themeColors.text.primary, textAlign: 'center', marginTop: 16 }]}>
                        Eşleşmeleri görmek için 5 temel yeteneğini belirlemelisin.
                    </Text>
                    <TouchableOpacity 
                        style={[styles.createBtn, { backgroundColor: themeColors.text.primary }]}
                        onPress={() => setShowSkillModal(true)}
                    >
                        <Text style={[styles.createBtnText, { color: themeColors.background.primary }]}>Keşfe Başla!</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        if (activeTab === 'candidates') {
            if (!candidate) return (
                <View style={styles.emptyContainer}>
                    <Text style={{ color: themeColors.text.primary }}>Tüm uygun adayları gördünüz.</Text>
                </View>
            );

            return (
                <>
                    {/* Project Selector Placeholder (Simple Text for now) */}
                    <TouchableOpacity style={[styles.projectSelector, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface }]}>
                        <Text style={[styles.selectorText, { color: themeColors.text.primary }]}>
                            {currentProject?.name} için Ekip Arkadaşı Aranıyor
                        </Text>
                        <Ionicons name="chevron-down" size={16} color={themeColors.text.primary} />
                    </TouchableOpacity>

                    <View style={styles.radarContainer}>
                        <RadarChart stats={candidate.stats} size={width * 0.8} labels={candidate.skills} />
                    </View>

                    <View style={[styles.bottomPanel, { paddingBottom: insets.bottom + 100, backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle, borderWidth: 1 }]}>
                        <TouchableOpacity onPress={() => navigation.navigate('Profile', { userId: candidate.id })}>
                            <Text style={[styles.nameText, { color: themeColors.text.primary }]}>{candidate.name}</Text>
                        </TouchableOpacity>
                        <Text style={[styles.roleText, { color: themeColors.text.muted }]}>{candidate.role}</Text>

                        <View style={styles.actionRow}>
                            <GlassButton title="Pas Geç" onPress={handlePass} variant="secondary" style={styles.passButton} textStyle={{ color: tokens.semantic.danger }} />
                            <View style={{ width: 16 }} />
                            <GlassButton title="Davet Et" onPress={handleAction} variant="primary" style={styles.inviteButton} />
                        </View>
                    </View>
                </>
            );
        } else {
            if (!projectToJoin) return (
                <View style={styles.emptyContainer}>
                    <Text style={{ color: themeColors.text.primary }}>Tüm uygun projeleri gördünüz.</Text>
                </View>
            );

            return (
                <>
                    <View style={styles.radarContainer}>
                        {/* Assuming user's selected skills are matched against the project's requirements */}
                        <RadarChart stats={[80, 70, 90, 60, 50]} size={width * 0.8} labels={mySkills.length === 5 ? mySkills : undefined} />
                    </View>

                    <View style={[styles.bottomPanel, { paddingBottom: insets.bottom + 100, backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle, borderWidth: 1 }]}>
                        <TouchableOpacity onPress={() => navigation.navigate('ProjectDetail', { projectId: projectToJoin.id })}>
                            <Text style={[styles.nameText, { color: themeColors.text.primary }]}>{projectToJoin.name}</Text>
                        </TouchableOpacity>
                        <Text style={[styles.roleText, { color: themeColors.text.muted }]}>{projectToJoin.category}</Text>

                        <View style={styles.actionRow}>
                            <GlassButton title="Pas Geç" onPress={handlePass} variant="secondary" style={styles.passButton} textStyle={{ color: tokens.semantic.danger }} />
                            <View style={{ width: 16 }} />
                            <GlassButton title="Başvur" onPress={handleAction} variant="primary" style={styles.inviteButton} />
                        </View>
                    </View>
                </>
            );
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: 'transparent' }]}>
            <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                {renderTabs()}
            </View>

            {renderContent()}

            <SkillSelectionModal 
                visible={showSkillModal} 
                onClose={() => setShowSkillModal(false)}
                onSave={(skills) => setMySkills(skills)}
                initialSkills={mySkills}
            />

            {projectToJoin && (
                <ApplicationModal 
                    visible={showApplicationModal}
                    onClose={() => {
                        setShowApplicationModal(false);
                        setCurrentIndex(prev => prev + 1);
                    }}
                    projectTitle={projectToJoin.name}
                    roles={projectToJoin.roles?.map(r => r.title) || ['Katılımcı']}
                    externalLink={projectToJoin.externalLink}
                />
            )}
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: { flex: 1 },
    header: { paddingHorizontal: 24, paddingBottom: 16 },
    tabContainer: { flexDirection: 'row', padding: 4, borderRadius: 16 },
    tabBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
    tabBtnActive: { elevation: 2, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
    tabText: { ...Typography.label },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
    emptyTitle: { ...Typography.cardTitle, marginTop: 16, marginBottom: 24, textAlign: 'center' },
    createBtn: { paddingHorizontal: 24, paddingVertical: 16, borderRadius: 16 },
    createBtnText: { ...Typography.label },
    projectSelector: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 24, marginHorizontal: 24, borderRadius: 16, marginTop: 8 },
    selectorText: { ...Typography.label, marginRight: 8 },
    radarContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    bottomPanel: { borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingTop: 32, paddingHorizontal: 24 },
    nameText: { ...Typography.headline, marginBottom: 4 },
    roleText: { ...Typography.body, marginBottom: 24 },
    actionRow: { flexDirection: 'row', gap: 16 },
    passButton: { flex: 1 },
    inviteButton: { flex: 1 }
}));
