import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getColors, Typography } from '@/theme';
import { useTheme, useGlobalState } from '@/context';
import { Header, UserAvatar, GlassButton } from '@/components';
import { Applicant } from '@/context/GlobalStateContext';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

// Mocks removed as per user request to show real or empty data

export function ApplicantListScreen({ route, navigation }: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const { projectId } = route.params;
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const { state, setState } = useGlobalState();

    const project = state.projects.find(p => p.id === projectId);
    
    const [applicants, setApplicants] = useState<Applicant[]>(project?.applicants || []);
    
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    const toggleSelection = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedIds(newSet);
    };

    const handleRejectSelected = () => {
        if (selectedIds.size === 0) {
            Alert.alert('Hata', 'Lütfen en az bir başvuru seçin.');
            return;
        }

        Alert.alert(
            'Red Maili Gönder',
            `Seçili ${selectedIds.size} kişiye otomatik red maili gönderilecek. Onaylıyor musunuz?`,
            [
                { text: 'İptal', style: 'cancel' },
                { 
                    text: 'Evet, Gönder', 
                    style: 'destructive',
                    onPress: () => {
                        const updated = applicants.map(a => 
                            selectedIds.has(a.id) ? { ...a, status: 'rejected' as const } : a
                        );
                        setApplicants(updated);
                        
                        // Örnek Red Metni (Alert ile gösteriyoruz demo amaçlı)
                        const sampleName = applicants.find(a => selectedIds.has(a.id))?.userName || 'Aday';
                        Alert.alert('Mail Gönderildi', `Örnek Metin: "Merhaba, Başvurunuzu dikkatlice inceledik ve etkilendiğimizi söyleyebiliriz. Ancak üzülerek belirtiyoruz ki diğer adayların bu pozisyon için daha uygun olduğuna karar verdik. İlerleyen projelerimiz için bizi takip etmeyi unutmayın. Görüşmek üzere, ${sampleName}."`);
                        
                        setSelectedIds(new Set());
                        
                        // Update global state if these were real applicants
                        if (project) {
                            setState({
                                projects: state.projects.map(p => p.id === project.id ? { ...p, applicants: updated } : p)
                            });
                        }
                    }
                }
            ]
        );
    };

    const handleAcceptSelected = () => {
        if (selectedIds.size === 0) {
            Alert.alert('Hata', 'Lütfen en az bir başvuru seçin.');
            return;
        }
        
        const updated = applicants.map(a => 
            selectedIds.has(a.id) ? { ...a, status: 'accepted' as const } : a
        );
        setApplicants(updated);
        Alert.alert('Başarılı', 'Seçilen adaylar projeye kabul edildi!');
        setSelectedIds(new Set());
        
        if (project) {
            setState({
                projects: state.projects.map(p => p.id === project.id ? { ...p, applicants: updated } : p)
            });
        }
    };

    const exportToExcel = () => {
        Alert.alert('Excel Export', 'Başvuranlar listesi Excel (.xlsx) formatında dışa aktarıldı (Demo).');
    };

    const startChat = (applicant: Applicant) => {
        if (applicant.status !== 'accepted') {
            Alert.alert('Erişim Engellendi', 'Sadece projeye kabul edilen kişilerle konuşabilirsiniz.');
            return;
        }
        Alert.alert('Mesaj Başlat', `${applicant.userName} ile mesajlaşma başlatılıyor...`);
    };

    const renderItem = ({ item }: { item: Applicant }) => {
        const isSelected = selectedIds.has(item.id);
        const isRejected = item.status === 'rejected';

        return (
            <TouchableOpacity 
                style={[
                    styles.applicantCard, 
                    { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle },
                    isSelected && { borderColor: tokens.semantic.success, backgroundColor: tokens.status.successBg },
                    isRejected && { opacity: 0.6 }
                ]}
                onPress={() => toggleSelection(item.id)}
                activeOpacity={0.8}
            >
                {/* En soldaki TİK alanı */}
                <View style={styles.tickArea}>
                    <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                        {isSelected && <Ionicons name="checkmark" size={16} color={tokens.text.onAccent} />}
                    </View>
                </View>

                {/* Profil ve Bilgiler */}
                <View style={styles.contentArea}>
                    <View style={styles.headerRow}>
                        <UserAvatar source={undefined} name={item.userName} size="md" />
                        <View style={styles.info}>
                            <Text style={[styles.name, { color: themeColors.text.primary }]}>{item.userName}</Text>
                            <Text style={[styles.email, { color: themeColors.text.muted }]}>{item.userEmail}</Text>
                        </View>
                        {isRejected && (
                            <View style={[styles.statusBadge, { backgroundColor: 'rgba(239,68,68,0.1)' }]}>
                                <Text style={[styles.statusBadgeText, { color: tokens.semantic.danger }]}>REDDEDİLDİ</Text>
                            </View>
                        )}
                    </View>

                    {Object.entries(item.answers || {}).map(([key, value]) => (
                        <View key={key} style={styles.answerBox}>
                            <Text style={[styles.answerLabel, { color: themeColors.text.muted }]}>{key}:</Text>
                            <Text style={[styles.answerValue, { color: themeColors.text.secondary }]}>{value}</Text>
                        </View>
                    ))}

                    <View style={styles.actionsRow}>
                        {item.status === 'accepted' ? (
                            <TouchableOpacity 
                                style={[styles.actionBtn, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : tokens.bg.elevated }]}
                                onPress={() => startChat(item)}
                            >
                                <Ionicons name="chatbubble-outline" size={16} color={themeColors.text.primary} />
                                <Text style={[styles.actionText, { color: themeColors.text.primary }]}>Mesaj Yaz</Text>
                            </TouchableOpacity>
                        ) : item.status === 'rejected' ? (
                            <Text style={[styles.statusNoteText, { color: tokens.semantic.danger }]}>Bu aday reddedildi.</Text>
                        ) : (
                            <Text style={[styles.statusNoteText, { color: themeColors.text.muted }]}>Aday henüz kabul edilmedi.</Text>
                        )}
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <View style={{ paddingTop: insets.top }}>
                <Header title="Başvurular" showBack onBack={() => navigation.goBack()} />
            </View>

            <View style={[styles.toolbar, { borderBottomColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }]}>
                <TouchableOpacity style={styles.toolBtn} onPress={handleAcceptSelected}>
                    <Ionicons name="checkmark-circle-outline" size={20} color={tokens.semantic.success} />
                    <Text style={[styles.toolBtnText, { color: tokens.semantic.success }]}>Kabul Et</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.toolBtn} onPress={handleRejectSelected}>
                    <Ionicons name="close-circle-outline" size={20} color={tokens.semantic.danger} />
                    <Text style={[styles.toolBtnText, { color: tokens.semantic.danger }]}>Red Maili At</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={applicants}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 40 }]}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={{ textAlign: 'center', color: themeColors.text.muted, marginTop: 40, fontFamily: 'DMSans-Medium' }}>
                        Bu projede henüz başvuru yok.
                    </Text>
                }
            />
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: { flex: 1 },
    toolbar: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        gap: 12,
    },
    toolBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens.bg.elevated,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: tokens.border.subtle,
        gap: 6,
    },
    toolBtnText: {
        ...Typography.caption,
    },
    listContent: {
        padding: 16,
        gap: 16,
    },
    applicantCard: {
        flexDirection: 'row',
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
    },
    tickArea: {
        width: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: 'rgba(148,163,184,0.2)',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: tokens.border.strong,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxSelected: {
        backgroundColor: tokens.semantic.success,
        borderColor: tokens.semantic.success,
    },
    contentArea: {
        flex: 1,
        padding: 16,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    info: {
        marginLeft: 12,
        flex: 1,
    },
    name: {
        ...Typography.bodyStrong,
        marginBottom: 2,
    },
    email: {
        ...Typography.caption,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    statusBadgeText: {
        ...Typography.caption,
        fontWeight: '700',
    },
    statusNoteText: {
        ...Typography.caption,
        marginTop: 4,
    },
    answerBox: {
        backgroundColor: 'rgba(0,0,0,0.02)',
        padding: 8,
        borderRadius: 8,
        marginBottom: 8,
    },
    answerLabel: {
        ...Typography.caption,
        marginBottom: 2,
    },
    answerValue: {
        ...Typography.caption,
    },
    actionsRow: {
        flexDirection: 'row',
        marginTop: 8,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        gap: 6,
    },
    actionText: {
        ...Typography.caption,
    }
}));
