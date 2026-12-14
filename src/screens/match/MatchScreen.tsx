/**
 * Ekipler / Eşleşme
 *
 * - "Ekip Arkadaşı": profili tamamlanmış gerçek kullanıcılar, yeteneklerine göre uyum yüzdesiyle.
 *   Açılır menüden kimi aradığın seçilir: proje / şirket / hackathon için.
 * - "Proje": diğer kullanıcıların projeleri; aynı seçimle filtrelenir, yeteneklerinle uyumu gösterilir.
 * Liste boşsa "Henüz kimse yok" / "Henüz proje yok" gösterilir. Sahte veri yok.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, Dimensions, TouchableOpacity, Modal, Pressable, ActivityIndicator, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { RadarChart, GlassButton } from '@/components';
import { getColors, Typography } from '@/theme';
import { useTheme, useGlobalState } from '@/context';
import { ApplicationModal } from '@/components/modals/ApplicationModal';
import { DefaultAvatar } from '@/components/ui/DefaultAvatar';
import { Ionicons } from '@expo/vector-icons';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';
import { isApiConfigured } from '@/api/client';
import { fetchUsers, SEEKING_LABELS, type SeekingType } from '@/api/data';
import type { User } from '@/context/GlobalStateContext';

const { width } = Dimensions.get('window');

const SEEKING_OPTIONS: { key: SeekingType; icon: keyof typeof Ionicons.glyphMap; hint: string }[] = [
    { key: 'project', icon: 'rocket-outline', hint: 'Projesi için ekip kuranlar ve projeye katılmak isteyenler' },
    { key: 'company', icon: 'briefcase-outline', hint: 'Şirket projeleri ve staj / iş arayanlar' },
    { key: 'hackathon', icon: 'trophy-outline', hint: 'Hackathon takımı kuranlar ve takım arayanlar' },
];

// Aday ararken: proje için → projeye katılmak isteyenler; şirket → şirket/staj arayanlar; hackathon → hackathon arayanlar
const LOOKING_FOR_BY_SEEKING = { project: 'project', company: 'company', hackathon: 'hackathon' } as const;

const norm = (x: string) => x.trim().toLocaleLowerCase('tr-TR');

/** İki yetenek listesinin uyumu (0-100) */
function matchPercent(mine: string[], theirs: string[]) {
    if (!mine.length || !theirs.length) return 0;
    const set = new Set(mine.map(norm));
    const common = theirs.filter((t) => set.has(norm(t))).length;
    return Math.round((common / Math.min(mine.length, theirs.length)) * 100);
}

/** Radar için 5 eksen: karşı tarafın ilk 5 yeteneği; benimle ortaksa yüksek */
function radarFor(mine: string[], theirs: string[]): { labels: string[]; stats: [number, number, number, number, number] } | null {
    if (theirs.length < 3) return null;
    const set = new Set(mine.map(norm));
    const labels = theirs.slice(0, 5);
    while (labels.length < 5) labels.push('');
    const stats = labels.map((l) => (!l ? 0 : set.has(norm(l)) ? 92 : 55)) as [number, number, number, number, number];
    return { labels, stats };
}

export function MatchScreen({ navigation }: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const { state, refresh } = useGlobalState();
    const themeColors = getColors(isDarkMode);

    const [activeTab, setActiveTab] = useState<'candidates' | 'projects'>('candidates');
    const [seeking, setSeeking] = useState<SeekingType>('project');
    const [showSeekingMenu, setShowSeekingMenu] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [people, setPeople] = useState<User[]>([]);
    const [loadingPeople, setLoadingPeople] = useState(false);
    const [showApplicationModal, setShowApplicationModal] = useState(false);

    const me = state.user;
    const mySkills = me?.skills ?? [];

    const loadPeople = useCallback(async () => {
        if (!isApiConfigured) return;
        setLoadingPeople(true);
        try {
            const list = await fetchUsers({ lookingFor: LOOKING_FOR_BY_SEEKING[seeking] });
            setPeople((list ?? []).filter((u) => u.id !== me?.id));
        } catch {
            setPeople([]);
        } finally {
            setLoadingPeople(false);
        }
    }, [seeking, me?.id]);

    useEffect(() => {
        setCurrentIndex(0);
        if (activeTab === 'candidates') loadPeople();
    }, [seeking, activeTab, loadPeople]);

    useFocusEffect(
        useCallback(() => {
            refresh().catch(() => {});
        }, [refresh]),
    );

    // Uyuma göre sıralı adaylar
    const candidates = useMemo(
        () =>
            [...people]
                .map((u) => ({ user: u, match: matchPercent(mySkills, u.skills) }))
                .sort((a, b) => b.match - a.match),
        [people, mySkills],
    );
    const candidate = candidates[currentIndex];

    // Başkalarının projeleri, seçilen türe göre
    const projects = useMemo(
        () =>
            state.projects
                .filter((p) => p.ownerId !== me?.id)
                .filter((p) => (p.seekingType ?? (p.projectType === 'company' ? 'company' : 'project')) === seeking)
                .map((p) => ({ project: p, match: matchPercent(mySkills, [...(p.stack ?? []), ...(p.roles ?? []).map((r) => r.title)]) }))
                .sort((a, b) => b.match - a.match),
        [state.projects, me?.id, seeking, mySkills],
    );
    const projectToJoin = projects[currentIndex]?.project;

    const next = () => setCurrentIndex((i) => i + 1);

    const renderTabs = () => (
        <View style={[styles.tabContainer, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.elevated }]}>
            {(['candidates', 'projects'] as const).map((t) => {
                const active = activeTab === t;
                return (
                    <TouchableOpacity
                        key={t}
                        style={[styles.tabBtn, active && [styles.tabBtnActive, { backgroundColor: themeColors.background.primary, shadowColor: '#000' }]]}
                        onPress={() => { setActiveTab(t); setCurrentIndex(0); }}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: active }}
                    >
                        <Text style={[styles.tabText, { color: active ? themeColors.text.primary : themeColors.text.muted }]}>
                            {t === 'candidates' ? 'Ekip Arkadaşı' : 'Proje'}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );

    const renderSelector = () => (
        <TouchableOpacity
            style={[styles.projectSelector, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface }]}
            onPress={() => setShowSeekingMenu(true)}
            accessibilityRole="button"
            accessibilityLabel="Kimi aradığını seç"
            testID="seeking-selector"
        >
            <Text style={[styles.selectorText, { color: themeColors.text.primary }]}>
                {activeTab === 'candidates'
                    ? SEEKING_LABELS[seeking]
                    : `${seeking === 'project' ? 'Proje' : seeking === 'company' ? 'Şirket' : 'Hackathon'} için ekip arayan projeler`}
            </Text>
            <Ionicons name="chevron-down" size={16} color={themeColors.text.primary} />
        </TouchableOpacity>
    );

    const renderEmpty = (icon: any, title: string, text: string, cta?: { label: string; onPress: () => void }) => (
        <View style={styles.emptyContainer}>
            <Ionicons name={icon} size={56} color={themeColors.text.muted} />
            <Text style={[styles.emptyTitle, { color: themeColors.text.primary }]}>{title}</Text>
            <Text style={{ ...Typography.body, color: themeColors.text.muted, textAlign: 'center', marginBottom: 20 }}>{text}</Text>
            {cta ? (
                <TouchableOpacity style={[styles.createBtn, { backgroundColor: tokens.brand.orange }]} onPress={cta.onPress}>
                    <Text style={[styles.createBtnText, { color: tokens.text.onAccent }]}>{cta.label}</Text>
                </TouchableOpacity>
            ) : null}
        </View>
    );

    const renderPanel = (title: string, subtitle: string, match: number, actionLabel: string, onAction: () => void, onTitlePress?: () => void, avatar?: string | null) => (
        <View style={[styles.bottomPanel, { paddingBottom: insets.bottom + 100, backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle, borderWidth: 1 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                {avatar !== undefined ? (
                    <View style={{ width: 48, height: 48, borderRadius: 24, overflow: 'hidden' }}>
                        {avatar ? <Image source={{ uri: avatar }} style={{ width: 48, height: 48 }} /> : <DefaultAvatar size={48} />}
                    </View>
                ) : null}
                <TouchableOpacity onPress={onTitlePress} disabled={!onTitlePress} style={{ flex: 1 }}>
                    <Text style={[styles.nameText, { color: themeColors.text.primary }]} numberOfLines={1}>{title}</Text>
                </TouchableOpacity>
                <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: tokens.brand.orangeSubtle }}>
                    <Text style={{ ...Typography.label, color: tokens.brand.orange, fontWeight: '700' }}>%{match} uyum</Text>
                </View>
            </View>
            <Text style={[styles.roleText, { color: themeColors.text.muted }]} numberOfLines={2}>{subtitle}</Text>
            <View style={styles.actionRow}>
                <GlassButton title="Pas Geç" onPress={next} variant="secondary" style={styles.passButton} textStyle={{ color: tokens.semantic.danger }} />
                <GlassButton title={actionLabel} onPress={onAction} variant="primary" style={styles.inviteButton} />
            </View>
        </View>
    );

    const renderSkills = (skills: string[]) => {
        const radar = radarFor(mySkills, skills);
        if (radar) {
            return (
                <View style={styles.radarContainer}>
                    <RadarChart stats={radar.stats} size={width * 0.8} labels={radar.labels} />
                </View>
            );
        }
        return (
            <View style={[styles.radarContainer, { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 24, alignContent: 'center' }]}>
                {skills.length ? skills.map((sk) => (
                    <View key={sk} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, backgroundColor: tokens.bg.elevated }}>
                        <Text style={{ ...Typography.label, color: themeColors.text.primary }}>{sk}</Text>
                    </View>
                )) : (
                    <Text style={{ ...Typography.body, color: themeColors.text.muted }}>Yetenek belirtilmemiş</Text>
                )}
            </View>
        );
    };

    const renderContent = () => {
        if (activeTab === 'candidates') {
            if (loadingPeople) return <ActivityIndicator color={tokens.brand.orange} style={{ flex: 1 }} />;
            if (!candidate) {
                return renderEmpty(
                    'people-outline',
                    people.length ? 'Tüm adayları gördün' : 'Henüz kimse yok',
                    people.length
                        ? 'Yeni kişiler katıldıkça burada göreceksin.'
                        : 'Bu türde ekip arayan biri henüz yok. Başka bir tür seç ya da daha sonra tekrar bak.',
                    people.length ? { label: 'Baştan göster', onPress: () => setCurrentIndex(0) } : { label: 'Türü değiştir', onPress: () => setShowSeekingMenu(true) },
                );
            }
            const u = candidate.user;
            return (
                <>
                    {renderSkills(u.skills)}
                    {renderPanel(
                        u.name || 'İsimsiz',
                        u.title || u.bio || '',
                        candidate.match,
                        'Mesaj gönder',
                        () => navigation.navigate('Chat', { conversationId: u.id, userName: u.name, userAvatar: u.avatar }),
                        undefined,
                        u.avatar ?? null,
                    )}
                </>
            );
        }
        if (!projectToJoin) {
            return renderEmpty(
                'folder-open-outline',
                projects.length ? 'Tüm projeleri gördün' : 'Henüz proje yok',
                projects.length ? 'Yeni projeler eklendikçe burada göreceksin.' : 'Bu türde ekip arayan bir proje henüz yok.',
                projects.length ? { label: 'Baştan göster', onPress: () => setCurrentIndex(0) } : { label: 'Proje oluştur', onPress: () => navigation.navigate('CreateProject') },
            );
        }
        return (
            <>
                {renderSkills([...(projectToJoin.stack ?? []), ...(projectToJoin.roles ?? []).map((r) => r.title)])}
                {renderPanel(
                    projectToJoin.name,
                    `${projectToJoin.category}${projectToJoin.ownerName ? ` · ${projectToJoin.ownerName}` : ''}`,
                    projects[currentIndex].match,
                    'Başvur',
                    () => setShowApplicationModal(true),
                    () => navigation.navigate('ProjectDetail', { projectId: projectToJoin.id }),
                )}
            </>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: 'transparent' }]}>
            <View style={[styles.header, { paddingTop: insets.top + 16 }]}>{renderTabs()}</View>
            {renderSelector()}
            {renderContent()}

            {/* Kimi arıyorsun? açılır menü */}
            <Modal visible={showSeekingMenu} transparent animationType="fade" onRequestClose={() => setShowSeekingMenu(false)}>
                <Pressable style={styles.menuOverlay} onPress={() => setShowSeekingMenu(false)}>
                    <View style={[styles.menu, { backgroundColor: themeColors.background.primary, borderColor: tokens.border.subtle }]}>
                        <Text style={{ ...Typography.cardTitle, color: themeColors.text.primary, marginBottom: 8 }}>Kimi arıyorsun?</Text>
                        {SEEKING_OPTIONS.map((o) => {
                            const active = seeking === o.key;
                            return (
                                <TouchableOpacity
                                    key={o.key}
                                    style={[styles.menuItem, active && { borderColor: tokens.brand.orange, backgroundColor: tokens.bg.elevated }]}
                                    onPress={() => { setSeeking(o.key); setShowSeekingMenu(false); }}
                                    accessibilityRole="radio"
                                    accessibilityState={{ selected: active }}
                                >
                                    <Ionicons name={o.icon} size={20} color={active ? tokens.brand.orange : themeColors.text.secondary} />
                                    <View style={{ flex: 1 }}>
                                        <Text style={{ ...Typography.label, color: themeColors.text.primary, fontWeight: '600' }}>{SEEKING_LABELS[o.key]}</Text>
                                        <Text style={{ ...Typography.caption, color: themeColors.text.muted }}>{o.hint}</Text>
                                    </View>
                                    {active ? <Ionicons name="checkmark" size={20} color={tokens.brand.orange} /> : null}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Pressable>
            </Modal>

            {projectToJoin && (
                <ApplicationModal
                    visible={showApplicationModal}
                    onClose={() => setShowApplicationModal(false)}
                    onSuccess={next}
                    projectId={projectToJoin.id}
                    projectTitle={projectToJoin.name}
                    roles={projectToJoin.roles?.map((r) => r.title) || []}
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
    inviteButton: { flex: 1 },
    menuOverlay: { flex: 1, backgroundColor: tokens.bg.scrim, justifyContent: 'center', padding: 24 },
    menu: { borderRadius: 20, borderWidth: 1, padding: 16, gap: 8 },
    menuItem: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, minHeight: 56, borderRadius: 14, borderWidth: 1, borderColor: 'transparent' },
}));
