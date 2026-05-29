import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Linking } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '@/theme';
import { useTheme } from '@/context';
import { getColors } from '@/theme/colors';
import { SpotlightModal } from './SpotlightModal';

interface ApplicationModalProps {
    visible: boolean;
    onClose: () => void;
    projectTitle: string;
    roles: string[];
    externalLink?: string;
}

export function ApplicationModal({ visible, onClose, projectTitle, roles, externalLink }: ApplicationModalProps) {
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [note, setNote] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (visible) {
            setSelectedRole(null);
            setNote('');
            setShowSuccess(false);
        }
    }, [visible]);

    let progress = 0;
    if (selectedRole) progress += 50;
    if (note.trim().length > 0) progress += 50;
    if (externalLink) progress = 100; // If external link, don't use internal form validation

    const handleApply = () => {
        if (externalLink) {
            Linking.openURL(externalLink).catch(e => console.error("Couldn't open link", e));
            onClose();
            return;
        }
        
        setShowSuccess(true);
        setTimeout(() => {
            onClose();
        }, 2500); // Kapanması için kutlamayı 2.5 sn göster
    };

    if (showSuccess) {
        return (
            <SpotlightModal 
                visible={showSuccess}
                type="success"
                onClose={() => {
                    setShowSuccess(false);
                    onClose();
                }}
            />
        );
    }

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />
                
                <View style={[styles.modalContainer, { backgroundColor: themeColors.background.primary }]}>
                    <View style={styles.handle} />
                    
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: themeColors.text.primary }]}>Projeye Başvur</Text>
                        <Text style={styles.subtitle}>{projectTitle}</Text>
                        
                        {/* Progress Bar */}
                        {!externalLink && (
                            <View style={styles.progressContainer}>
                                <View style={styles.progressTrack}>
                                    <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: progress === 100 ? '#22C55E' : '#F97316' }]} />
                                </View>
                                <Text style={[styles.progressText, { color: themeColors.text.muted }]}>%{progress} Tamamlandı</Text>
                            </View>
                        )}
                    </View>

                    {externalLink ? (
                        <View style={styles.externalContainer}>
                            <Ionicons name="link" size={64} color={themeColors.text.muted} style={{ alignSelf: 'center', marginBottom: 24 }} />
                            <Text style={[styles.externalTitle, { color: themeColors.text.primary }]}>Harici Başvuru Formu</Text>
                            <Text style={[styles.externalDesc, { color: themeColors.text.muted }]}>
                                Bu proje için başvurular harici bir platform üzerinden alınmaktadır. Devam etmek için aşağıdaki butona tıklayın.
                            </Text>
                        </View>
                    ) : (
                        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>Hangi rol için başvuruyorsun?</Text>
                            
                            <View style={styles.rolesContainer}>
                                {roles.length > 0 ? roles.map(role => (
                                    <TouchableOpacity 
                                        key={role} 
                                        style={[
                                            styles.roleCard, 
                                            { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.03)' : '#F8FAFC', borderColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#E2E8F0' },
                                            selectedRole === role && styles.roleCardActive
                                        ]}
                                        onPress={() => setSelectedRole(role)}
                                    >
                                        <View style={[styles.radioOuter, { borderColor: isDarkMode ? 'rgba(255,255,255,0.2)' : '#94A3B8' }, selectedRole === role && styles.radioOuterActive]}>
                                            {selectedRole === role && <View style={styles.radioInner} />}
                                        </View>
                                        <Text style={[styles.roleText, { color: themeColors.text.primary }, selectedRole === role && styles.roleTextActive]}>{role}</Text>
                                    </TouchableOpacity>
                                )) : (
                                    <Text style={{color: themeColors.text.muted}}>Özel bir rol belirtilmemiş.</Text>
                                )}
                            </View>

                            <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>Eklemek istediğin bir not var mı? (İsteğe bağlı)</Text>
                            <View style={[styles.noteInputContainer, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.03)' : '#F8FAFC', borderColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#E2E8F0' }]}>
                                <TextInput
                                    style={[styles.noteInput, { color: themeColors.text.primary }]}
                                    placeholder="Projeye neden katılmak istediğinden bahset..."
                                    placeholderTextColor={themeColors.text.muted}
                                    multiline
                                    textAlignVertical="top"
                                    value={note}
                                    onChangeText={setNote}
                                />
                            </View>
                            <View style={{ height: 40 }} />
                        </ScrollView>
                    )}

                    <View style={[styles.footer, { backgroundColor: themeColors.background.primary, borderColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#E2E8F0' }]}>
                        <TouchableOpacity 
                            style={[
                                styles.submitButton, 
                                { opacity: progress === 100 || externalLink ? 1 : 0.5, backgroundColor: progress === 100 && !externalLink ? '#22C55E' : '#F97316' }
                            ]}
                            disabled={progress < 100 && !externalLink}
                            onPress={handleApply}
                        >
                            <Text style={styles.submitButtonText}>
                                {externalLink ? "LİNK İLE DEVAM ET" : (progress === 100 ? "BAŞVURUYU GÖNDER" : "BİLGİLERİ DOLDURUN")}
                            </Text>
                            {externalLink && <Ionicons name="open-outline" size={20} color="#FFFFFF" style={{marginLeft: 8}} />}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(2,5,12,0.4)',
    },
    modalContainer: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        minHeight: '70%',
        maxHeight: '90%',
    },
    handle: {
        width: 40,
        height: 4,
        backgroundColor: 'rgba(148,163,184,0.3)',
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: 12,
        marginBottom: 20,
    },
    header: { paddingHorizontal: 24, marginBottom: 16 },
    title: { ...Typography.h2, marginBottom: 4 },
    subtitle: { ...Typography.body, color: '#F97316' },
    progressContainer: { marginTop: 16 },
    progressTrack: { height: 6, backgroundColor: 'rgba(148,163,184,0.2)', borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 3 },
    progressText: { fontSize: 12, fontFamily: 'DMSans-Medium', marginTop: 8, textAlign: 'right' },
    content: { paddingHorizontal: 24 },
    sectionTitle: { ...Typography.caption, marginBottom: 12, marginTop: 16 },
    rolesContainer: { gap: 12 },
    roleCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderWidth: 1, borderRadius: 16 },
    roleCardActive: { backgroundColor: 'rgba(249,115,22,0.08)', borderColor: 'rgba(249,115,22,0.4)' },
    radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
    radioOuterActive: { borderColor: '#F97316' },
    radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#F97316' },
    roleText: { ...Typography.body },
    roleTextActive: { fontWeight: '600' },
    noteInputContainer: { borderWidth: 1, borderRadius: 16, padding: 16, height: 120 },
    noteInput: { flex: 1, fontFamily: 'DMSans-Regular', fontSize: 14 },
    externalContainer: { paddingHorizontal: 24, paddingVertical: 40, alignItems: 'center' },
    externalTitle: { fontFamily: 'Syne-Bold', fontSize: 24, marginBottom: 12, textAlign: 'center' },
    externalDesc: { fontFamily: 'DMSans-Regular', fontSize: 15, textAlign: 'center', lineHeight: 24 },
    footer: { padding: 24, paddingBottom: 40, borderTopWidth: 1 },
    submitButton: { height: 56, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    submitButtonText: { fontFamily: 'Syne-Bold', fontSize: 15, color: '#FFFFFF', letterSpacing: 1 },
    successCard: { padding: 40, borderRadius: 24, alignItems: 'center', minWidth: 300 },
    successIconWrapper: { marginBottom: 24, backgroundColor: 'rgba(34,197,94,0.1)', padding: 16, borderRadius: 40 },
    successTitle: { fontFamily: 'Syne-Bold', fontSize: 32, marginBottom: 8 },
    successMessage: { fontFamily: 'DMSans-Medium', fontSize: 16, textAlign: 'center' }
});
