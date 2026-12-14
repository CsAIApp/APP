import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Linking, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { isApiConfigured } from '@/api/client';
import { applyToProject } from '@/api/data';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '@/theme';
import { useTheme } from '@/context';
import { getColors } from '@/theme/colors';
import { SpotlightModal } from './SpotlightModal';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface ApplicationModalProps {
    visible: boolean;
    onClose: () => void;
    onSuccess?: () => void;
    projectTitle: string;
    roles: string[];
    externalLink?: string;
    /** Sunucudaki proje (başvuru buraya kaydedilir) */
    projectId?: string;
}

export function ApplicationModal({ visible, onClose, onSuccess, projectTitle, roles, externalLink, projectId }: ApplicationModalProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [note, setNote] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (visible) {
            setSelectedRole(null);
            setNote('');
            setShowSuccess(false);
            setError(null);
        }
    }, [visible]);

    // Not isteğe bağlı: rol seçmek (rol yoksa hiçbir şey) yeterli
    const roleDone = roles.length === 0 || Boolean(selectedRole);
    let progress = roleDone ? (note.trim().length > 0 ? 100 : 80) : (note.trim().length > 0 ? 30 : 0);
    if (externalLink) progress = 100; // If external link, don't use internal form validation
    const canSubmit = Boolean(externalLink) || roleDone;

    const handleApply = () => {
        if (externalLink) {
            Linking.openURL(externalLink).catch(e => console.error("Couldn't open link", e));
            onClose();
            return;
        }
        
        const finish = () => {
            onClose();
            if (onSuccess) setTimeout(() => onSuccess(), 300);
        };
        if (!isApiConfigured || !projectId || !/^\d+$/.test(projectId)) {
            finish();
            return;
        }
        setSending(true);
        setError(null);
        const message = [selectedRole ? `Rol: ${selectedRole}` : '', note.trim()].filter(Boolean).join('\n');
        applyToProject(projectId, message)
            .then(finish)
            .catch((e: any) => setError(e?.message || 'Başvuru gönderilemedi. Tekrar dene.'))
            .finally(() => setSending(false));
    };

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.6)' }]} />
                <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />
                
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ width: '100%', maxHeight: '92%' }}
                >
                <View style={[styles.modalContainer, { backgroundColor: themeColors.background.primary }]}>
                    <View style={styles.handle} />
                    
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: themeColors.text.primary }]}>Projeye Başvur</Text>
                        <Text style={styles.subtitle}>{projectTitle}</Text>
                        
                        {/* Progress Bar */}
                        {!externalLink && (
                            <View style={styles.progressContainer}>
                                <View style={styles.progressTrack}>
                                    <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: progress === 100 ? tokens.semantic.success : tokens.brand.orange }]} />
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
                        <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                            <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>Hangi rol için başvuruyorsun?</Text>
                            
                            <View style={styles.rolesContainer}>
                                {roles.length > 0 ? roles.map(role => (
                                    <TouchableOpacity 
                                        key={role} 
                                        style={[
                                            styles.roleCard, 
                                            { backgroundColor: tokens.bg.elevated, borderColor: tokens.border.subtle },
                                            selectedRole === role && styles.roleCardActive
                                        ]}
                                        onPress={() => setSelectedRole(role)}
                                    >
                                        <View style={[styles.radioOuter, { borderColor: tokens.border.strong }, selectedRole === role && styles.radioOuterActive]}>
                                            {selectedRole === role && <View style={styles.radioInner} />}
                                        </View>
                                        <Text style={[styles.roleText, { color: themeColors.text.primary }, selectedRole === role && styles.roleTextActive]}>{role}</Text>
                                    </TouchableOpacity>
                                )) : (
                                    <Text style={{color: themeColors.text.muted}}>Özel bir rol belirtilmemiş.</Text>
                                )}
                            </View>

                            <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>Eklemek istediğin bir not var mı? (İsteğe bağlı)</Text>
                            <View style={[styles.noteInputContainer, { backgroundColor: tokens.bg.elevated, borderColor: tokens.border.subtle }]}>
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

                    <View style={[styles.footer, { backgroundColor: themeColors.background.primary, borderColor: tokens.border.subtle }]}>
                        {error ? <Text style={{ ...Typography.label, color: tokens.semantic.danger, textAlign: 'center', marginBottom: 10 }}>{error}</Text> : null}
                        <TouchableOpacity 
                            style={[
                                styles.submitButton, 
                                { backgroundColor: canSubmit ? tokens.brand.orange : tokens.bg.elevated, borderWidth: canSubmit ? 0 : 1, borderColor: tokens.border.subtle }
                            ]}
                            disabled={!canSubmit || sending}
                            onPress={handleApply}
                            testID="apply-submit"
                        >
                            {sending ? <ActivityIndicator color={tokens.text.onAccent} /> : (
                            <Text style={[styles.submitButtonText, !canSubmit && { color: tokens.text.secondary }]}>
                                {externalLink ? "LİNK İLE DEVAM ET" : (canSubmit ? "BAŞVURUYU GÖNDER" : "BİR ROL SEÇ")}
                            </Text>)}
                            {externalLink && <Ionicons name="open-outline" size={20} color={tokens.text.onAccent} style={{marginLeft: 8}} />}
                        </TouchableOpacity>
                    </View>
                </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
}

const useStyles = makeStyles((tokens) => ({
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: tokens.bg.scrim,
    },
    modalContainer: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        minHeight: 420,
        maxHeight: '100%',
    },
    handle: {
        width: 40,
        height: 4,
        backgroundColor: tokens.border.strong,
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: 12,
        marginBottom: 20,
    },
    header: { paddingHorizontal: 24, marginBottom: 16 },
    title: { ...Typography.h2, marginBottom: 4 },
    subtitle: { ...Typography.body, color: tokens.brand.orange },
    progressContainer: { marginTop: 16 },
    progressTrack: { height: 6, backgroundColor: 'rgba(148,163,184,0.2)', borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 3 },
    progressText: { ...Typography.caption, marginTop: 8, textAlign: 'right' },
    content: { paddingHorizontal: 24 },
    sectionTitle: { ...Typography.caption, marginBottom: 12, marginTop: 16 },
    rolesContainer: { gap: 12 },
    roleCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderWidth: 1, borderRadius: 16 },
    roleCardActive: { backgroundColor: 'rgba(249,115,22,0.08)', borderColor: 'rgba(249,115,22,0.4)' },
    radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
    radioOuterActive: { borderColor: tokens.brand.orange },
    radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: tokens.brand.orange },
    roleText: { ...Typography.body },
    roleTextActive: { fontWeight: '600' },
    noteInputContainer: { borderWidth: 1, borderRadius: 16, padding: 16, height: 120 },
    noteInput: { flex: 1, ...Typography.label },
    externalContainer: { paddingHorizontal: 24, paddingVertical: 40, alignItems: 'center' },
    externalTitle: { ...Typography.title, marginBottom: 12, textAlign: 'center' },
    externalDesc: { ...Typography.body, textAlign: 'center' },
    footer: { padding: 24, paddingBottom: 40, borderTopWidth: 1 },
    submitButton: { height: 56, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    submitButtonText: { ...Typography.buttonPrimary, color: tokens.text.onAccent, letterSpacing: 1 },
    successCard: { padding: 40, borderRadius: 24, alignItems: 'center', minWidth: 300 },
    successIconWrapper: { marginBottom: 24, backgroundColor: 'rgba(34,197,94,0.1)', padding: 16, borderRadius: 40 },
    successTitle: { ...Typography.headline, marginBottom: 8 },
    successMessage: { ...Typography.body, textAlign: 'center' }
}));
