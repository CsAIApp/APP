import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getColors } from '@/theme';
import { useTheme, useGlobalState } from '@/context';
import { Header, UserAvatar, GlassButton } from '@/components';
import { Applicant } from '@/context/GlobalStateContext';

// Mock veriler (Eğer projede applicant yoksa bunları göster)
const MOCK_APPLICANTS: Applicant[] = [
    {
        id: 'a1', userId: 'u99', userName: 'Mehmet Yılmaz', userEmail: 'mehmet@example.com',
        answers: { 'Rol': 'Frontend Dev', 'Not': 'React Native konusunda 2 yıl tecrübem var.' },
        status: 'pending', appliedAt: Date.now() - 86400000
    },
    {
        id: 'a2', userId: 'u98', userName: 'Ayşe Demir', userEmail: 'ayse@example.com',
        answers: { 'Rol': 'UI Designer', 'Not': 'Portfolyomu inceleyebilirsiniz.' },
        status: 'pending', appliedAt: Date.now() - 172800000
    },
    {
        id: 'a3', userId: 'u97', userName: 'Can Korkmaz', userEmail: 'can@example.com',
        answers: { 'Rol': 'Backend Dev', 'Not': 'Node.js uzmanıyım.' },
        status: 'pending', appliedAt: Date.now() - 300000000
    }
];

export function ApplicantListScreen({ route, navigation }: any) {
    const { projectId } = route.params;
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const { state, setState } = useGlobalState();

    const project = state.projects.find(p => p.id === projectId);
    
    // Projenin applicants'ı yoksa mock data kullan (Demo amaçlı)
    const [applicants, setApplicants] = useState<Applicant[]>(project?.applicants?.length ? project.applicants : MOCK_APPLICANTS);
    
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

    const exportToExcel = () => {
        Alert.alert('Excel Export', 'Başvuranlar listesi Excel (.xlsx) formatında dışa aktarıldı (Demo).');
    };

    const startChat = (applicant: Applicant) => {
        Alert.alert('Mesaj Başlat', `${applicant.userName} ile mesajlaşma başlatılıyor...`);
        // Normalde MessagesScreen'e veya ChatScreen'e yönlendirilir
    };

    const renderItem = ({ item }: { item: Applicant }) => {
        const isSelected = selectedIds.has(item.id);
        const isRejected = item.status === 'rejected';

        return (
            <TouchableOpacity 
                style={[
                    styles.applicantCard, 
                    { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' },
                    isSelected && { borderColor: '#22C55E', backgroundColor: isDarkMode ? 'rgba(34,197,94,0.1)' : '#F0FDF4' },
                    isRejected && { opacity: 0.6 }
                ]}
                onPress={() => toggleSelection(item.id)}
                activeOpacity={0.8}
            >
                {/* En soldaki TİK alanı */}
                <View style={styles.tickArea}>
                    <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                        {isSelected && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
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
                                <Text style={{ color: '#EF4444', fontSize: 10, fontWeight: 'bold' }}>REDDEDİLDİ</Text>
                            </View>
                        )}
                    </View>

                    {Object.entries(item.answers).map(([key, value]) => (
                        <View key={key} style={styles.answerBox}>
                            <Text style={[styles.answerLabel, { color: themeColors.text.muted }]}>{key}:</Text>
                            <Text style={[styles.answerValue, { color: themeColors.text.secondary }]}>{value}</Text>
                        </View>
                    ))}

                    <View style={styles.actionsRow}>
                        <TouchableOpacity 
                            style={[styles.actionBtn, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F1F5F9' }]}
                            onPress={() => startChat(item)}
                        >
                            <Ionicons name="chatbubble-outline" size={16} color={themeColors.text.primary} />
                            <Text style={[styles.actionText, { color: themeColors.text.primary }]}>Mesaj Yaz</Text>
                        </TouchableOpacity>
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

            <View style={[styles.toolbar, { borderBottomColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
                <TouchableOpacity style={styles.toolBtn} onPress={exportToExcel}>
                    <Ionicons name="download-outline" size={20} color="#10B981" />
                    <Text style={[styles.toolBtnText, { color: '#10B981' }]}>Excel'e Çek</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.toolBtn} onPress={handleRejectSelected}>
                    <Ionicons name="close-circle-outline" size={20} color="#EF4444" />
                    <Text style={[styles.toolBtnText, { color: '#EF4444' }]}>Otomatik Red Maili At</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={applicants}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 40 }]}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={{ textAlign: 'center', color: themeColors.text.muted, marginTop: 40 }}>Henüz başvuru bulunmuyor.</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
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
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        gap: 6,
    },
    toolBtnText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 13,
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
        borderColor: '#94A3B8',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxSelected: {
        backgroundColor: '#22C55E',
        borderColor: '#22C55E',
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
        fontFamily: 'DMSans-Bold',
        fontSize: 16,
        marginBottom: 2,
    },
    email: {
        fontFamily: 'DMSans-Regular',
        fontSize: 12,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    answerBox: {
        backgroundColor: 'rgba(0,0,0,0.02)',
        padding: 8,
        borderRadius: 8,
        marginBottom: 8,
    },
    answerLabel: {
        fontFamily: 'DMSans-Medium',
        fontSize: 11,
        marginBottom: 2,
    },
    answerValue: {
        fontFamily: 'DMSans-Regular',
        fontSize: 13,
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
        fontFamily: 'DMSans-Medium',
        fontSize: 13,
    }
});
