import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '@/theme';
import { useTheme } from '@/context';
import { getColors } from '@/theme/colors';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

// Örnek kişiler (Sadece mesajlaşabildiği kişiler/aktif bağlantılar)
const MOCK_CONTACTS = [
    { id: '1', name: 'Can Yılmaz', role: 'Frontend Developer' },
    { id: '2', name: 'Selin Demir', role: 'UI/UX Designer' },
    { id: '3', name: 'Ahmet Kaya', role: 'Backend Developer' },
    { id: '4', name: 'Zeynep Yıldız', role: 'Project Manager' },
    { id: '5', name: 'Burak Korkmaz', role: 'Data Scientist' },
];

interface CreateGroupRoomModalProps {
    visible: boolean;
    onClose: () => void;
    onCreateRoom: (roomName: string, selectedUsers: string[]) => void;
}

export function CreateGroupRoomModal({ visible, onClose, onCreateRoom }: CreateGroupRoomModalProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    
    const [roomName, setRoomName] = useState('');
    const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());

    const toggleUser = (id: string) => {
        const newSet = new Set(selectedUsers);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            if (newSet.size >= 50) {
                // Max 50 people
                return;
            }
            newSet.add(id);
        }
        setSelectedUsers(newSet);
    };

    const handleCreate = () => {
        if (selectedUsers.size === 0 || !roomName.trim()) return;
        onCreateRoom(roomName, Array.from(selectedUsers));
        setRoomName('');
        setSelectedUsers(newSet => { newSet.clear(); return newSet; });
        onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />
                
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={[styles.modalContainer, { backgroundColor: themeColors.background.primary }]}>
                    <View style={styles.handle} />
                    
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: themeColors.text.primary }]}>Yeni Grup Odası Kur</Text>
                        <Text style={styles.subtitle}>En fazla 50 kişi seçebilirsiniz ({selectedUsers.size}/50)</Text>
                    </View>

                    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>Oda Adı</Text>
                        <TextInput
                            style={[
                                styles.input, 
                                { 
                                    color: themeColors.text.primary, 
                                    backgroundColor: tokens.bg.elevated,
                                    borderColor: tokens.border.subtle
                                }
                            ]}
                            placeholder="Örn: Proje Geliştirme Odası"
                            placeholderTextColor={themeColors.text.muted}
                            value={roomName}
                            onChangeText={setRoomName}
                        />

                        <Text style={[styles.sectionTitle, { color: themeColors.text.muted, marginTop: 24 }]}>Kişileri Seçin</Text>
                        <View style={styles.usersList}>
                            {MOCK_CONTACTS.map(user => {
                                const isSelected = selectedUsers.has(user.id);
                                return (
                                    <TouchableOpacity 
                                        key={user.id} 
                                        style={[
                                            styles.userCard, 
                                            { backgroundColor: tokens.bg.elevated, borderColor: tokens.border.subtle },
                                            isSelected && styles.userCardActive
                                        ]}
                                        onPress={() => toggleUser(user.id)}
                                    >
                                        <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
                                            {isSelected && <Ionicons name="checkmark" size={14} color={tokens.text.onAccent} />}
                                        </View>
                                        <View style={{ flex: 1, marginLeft: 12 }}>
                                            <Text style={[styles.userName, { color: themeColors.text.primary }]}>{user.name}</Text>
                                            <Text style={[styles.userRole, { color: themeColors.text.muted }]}>{user.role}</Text>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                        <View style={{ height: 40 }} />
                    </ScrollView>

                    <View style={[styles.footer, { backgroundColor: themeColors.background.primary, borderColor: tokens.border.subtle }]}>
                        <TouchableOpacity 
                            style={[
                                styles.createButton, 
                                { opacity: selectedUsers.size > 0 && roomName.trim() ? 1 : 0.5 }
                            ]}
                            disabled={selectedUsers.size === 0 || !roomName.trim()}
                            onPress={handleCreate}
                        >
                            <Text style={styles.createButtonText}>ODAYI OLUŞTUR</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
}

const useStyles = makeStyles((tokens) => ({
    modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: tokens.bg.scrim },
    modalContainer: { borderTopLeftRadius: 24, borderTopRightRadius: 24, minHeight: '70%', maxHeight: '90%' },
    handle: { width: 40, height: 4, backgroundColor: tokens.border.strong, borderRadius: 2, alignSelf: 'center', marginTop: 12, marginBottom: 20 },
    header: { paddingHorizontal: 24, marginBottom: 16 },
    title: { ...Typography.h2, marginBottom: 4 },
    subtitle: { ...Typography.body, color: tokens.brand.orange },
    content: { paddingHorizontal: 24 },
    sectionTitle: { ...Typography.caption, marginBottom: 12 },
    input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, height: 48, ...Typography.body },
    usersList: { gap: 12 },
    userCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderWidth: 1, borderRadius: 16 },
    userCardActive: { backgroundColor: 'rgba(34,197,94,0.08)', borderColor: 'rgba(34,197,94,0.4)' },
    checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: tokens.border.strong, alignItems: 'center', justifyContent: 'center' },
    checkboxActive: { backgroundColor: tokens.semantic.success, borderColor: tokens.semantic.success },
    userName: { ...Typography.body },
    userRole: { ...Typography.caption, marginTop: 2 },
    footer: { padding: 24, paddingBottom: 40, borderTopWidth: 1 },
    createButton: { height: 56, borderRadius: 16, backgroundColor: tokens.semantic.success, alignItems: 'center', justifyContent: 'center' },
    createButtonText: { ...Typography.buttonPrimary, color: tokens.text.onAccent, letterSpacing: 1 }
}));
