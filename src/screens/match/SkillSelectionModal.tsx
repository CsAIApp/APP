import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { SKILLS_POOL } from '@/constants/skills';
import { getColors, Typography } from '@/theme';
import { useTheme } from '@/context';

interface SkillSelectionModalProps {
    visible: boolean;
    onClose: () => void;
    onSave: (selectedSkills: string[]) => void;
    initialSkills?: string[];
    title?: string;
    subtitle?: string;
}

export function SkillSelectionModal({ 
    visible, 
    onClose, 
    onSave, 
    initialSkills = [],
    title = "5 Temel Yeteneğini Seç",
    subtitle = "Eşleşme oranların bu 5 yeteneğe göre hesaplanacaktır."
}: SkillSelectionModalProps) {
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [selected, setSelected] = useState<string[]>(initialSkills);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredSkills = SKILLS_POOL.filter(skill => 
        skill.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const toggleSkill = (skill: string) => {
        if (selected.includes(skill)) {
            setSelected(selected.filter(s => s !== skill));
        } else {
            if (selected.length < 5) {
                setSelected([...selected, skill]);
            }
        }
    };

    const handleSave = () => {
        if (selected.length === 5) {
            onSave(selected);
            onClose();
        }
    };

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />
                
                <View style={[styles.modalContainer, { backgroundColor: themeColors.background.primary }]}>
                    <View style={styles.handle} />
                    
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: themeColors.text.primary }]}>{title}</Text>
                        <Text style={[styles.subtitle, { color: themeColors.text.muted }]}>{subtitle}</Text>
                        <Text style={[styles.counter, { color: selected.length === 5 ? '#10B981' : '#F97316' }]}>
                            {selected.length}/5 Seçildi
                        </Text>
                    </View>

                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color={themeColors.text.muted} style={styles.searchIcon} />
                        <TextInput
                            style={[
                                styles.searchInput, 
                                { 
                                    color: themeColors.text.primary,
                                    backgroundColor: isDarkMode ? themeColors.background.secondary : '#F8FAFC',
                                    borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0'
                                }
                            ]}
                            placeholder="Yetenek ara..."
                            placeholderTextColor={themeColors.text.muted}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>

                    <ScrollView contentContainerStyle={styles.skillsScroll} showsVerticalScrollIndicator={false}>
                        <View style={styles.skillsGrid}>
                            {filteredSkills.map(skill => {
                                const isSelected = selected.includes(skill);
                                return (
                                    <TouchableOpacity 
                                        key={skill}
                                        style={[
                                            styles.skillPill,
                                            { 
                                                backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF',
                                                borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0'
                                            },
                                            isSelected && [styles.skillPillActive, { backgroundColor: 'rgba(16,185,129,0.1)', borderColor: '#10B981' }]
                                        ]}
                                        onPress={() => toggleSkill(skill)}
                                    >
                                        <Text style={[
                                            styles.skillText,
                                            { color: isSelected ? '#10B981' : themeColors.text.primary }
                                        ]}>
                                            {skill}
                                        </Text>
                                        {isSelected && <Ionicons name="checkmark-circle" size={16} color="#10B981" style={{ marginLeft: 6 }} />}
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </ScrollView>

                    <View style={[styles.footer, { backgroundColor: themeColors.background.primary, borderTopColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
                        <TouchableOpacity 
                            style={[
                                styles.saveBtn, 
                                { backgroundColor: selected.length === 5 ? themeColors.text.primary : themeColors.background.secondary }
                            ]}
                            disabled={selected.length !== 5}
                            onPress={handleSave}
                        >
                            <Text style={[
                                styles.saveBtnText, 
                                { color: selected.length === 5 ? themeColors.background.primary : themeColors.text.muted }
                            ]}>
                                {selected.length === 5 ? 'KAYDET' : '5 YETENEK SEÇMELİSİNİZ'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(2,5,12,0.4)' },
    modalContainer: { borderTopLeftRadius: 24, borderTopRightRadius: 24, height: '85%' },
    handle: { width: 40, height: 4, backgroundColor: 'rgba(148,163,184,0.3)', borderRadius: 2, alignSelf: 'center', marginTop: 12, marginBottom: 20 },
    header: { paddingHorizontal: 24, marginBottom: 16 },
    title: { ...Typography.h2, marginBottom: 4 },
    subtitle: { ...Typography.body, marginBottom: 8 },
    counter: { fontFamily: 'Syne-Bold', fontSize: 16 },
    searchContainer: { paddingHorizontal: 24, marginBottom: 16, position: 'relative' },
    searchIcon: { position: 'absolute', left: 40, top: 14, zIndex: 1 },
    searchInput: { height: 48, borderWidth: 1, borderRadius: 12, paddingLeft: 44, paddingRight: 16, fontFamily: 'DMSans-Medium', fontSize: 15 },
    skillsScroll: { paddingHorizontal: 24, paddingBottom: 100 },
    skillsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    skillPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, borderWidth: 1 },
    skillPillActive: { borderWidth: 2 },
    skillText: { fontFamily: 'DMSans-Medium', fontSize: 14 },
    footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24, borderTopWidth: 1, paddingBottom: 40 },
    saveBtn: { height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    saveBtnText: { fontFamily: 'Syne-Bold', fontSize: 15, letterSpacing: 1 }
});
