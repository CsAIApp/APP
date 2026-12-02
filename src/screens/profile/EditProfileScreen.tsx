import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Keyboard, TouchableWithoutFeedback, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, GlassButton } from '@/components';
import { getColors, Typography } from '@/theme';
import { useTheme } from '@/context';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export function EditProfileScreen({ navigation }: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    
    const [name, setName] = useState('Funda Zeynep');
    const [title, setTitle] = useState('Full-Stack Developer');
    const [bio, setBio] = useState('React Native ve Node.js ağırlıklı ürünler geliştiriyorum. Açık kaynağa katkıda bulunmayı seviyorum.');
    const [university, setUniversity] = useState('Dokuz Eylül Üniversitesi');
    const [email, setEmail] = useState('ahmet@univ.edu');
    const [phone, setPhone] = useState('');
    const [linkedin, setLinkedin] = useState('');
    const [github, setGithub] = useState('');
    const [portfolio, setPortfolio] = useState('');
    
    const renderInput = (label: string, value: string, setter: (t: string) => void, placeholder: string, icon?: any, multiline = false) => (
        <View style={styles.inputWrapper}>
            <Text style={[styles.label, { color: themeColors.text.secondary }]}>{label}</Text>
            <View style={[styles.inputContainer, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }, multiline && { height: 100, alignItems: 'flex-start' }]}>
                {icon && <Ionicons name={icon} size={20} color={themeColors.text.muted} style={{ marginRight: 12, marginTop: multiline ? 12 : 0 }} />}
                <TextInput
                    style={[styles.input, { color: themeColors.text.primary }, multiline && { height: '100%', paddingTop: 12 }]}
                    value={value}
                    onChangeText={setter}
                    placeholder={placeholder}
                    placeholderTextColor={themeColors.text.muted}
                    multiline={multiline}
                    textAlignVertical={multiline ? 'top' : 'center'}
                />
            </View>
        </View>
    );

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
                <Header
                    title="Profili Düzenle"
                    showBack
                    onBack={() => navigation.goBack()}
                />

                <ScrollView 
                    contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 40 }]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.avatarSection}>
                        <View style={[styles.avatarCircle, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.elevated, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }]}>
                            <Ionicons name="camera-outline" size={32} color={themeColors.text.muted} />
                        </View>
                        <Text style={styles.changeAvatarText}>Fotoğrafı Değiştir</Text>
                    </View>

                    <View style={styles.formSection}>
                        {renderInput('AD SOYAD', name, setName, 'Adınız Soyadınız', 'person-outline')}
                        {renderInput('ÜNVAN', title, setTitle, 'Mesleğiniz veya Bölümünüz', 'briefcase-outline')}
                        {renderInput('ÜNİVERSİTE / ŞİRKET', university, setUniversity, 'Eğitim veya çalışma yeri', 'business-outline')}
                        
                        {renderInput('HAKKIMDA', bio, setBio, 'Kendinizden bahsedin...', 'document-text-outline', true)}

                        <View style={styles.divider} />
                        <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>İletişim & Sosyal</Text>

                        {renderInput('E-POSTA', email, setEmail, 'ornek@email.com', 'mail-outline')}
                        {renderInput('TELEFON', phone, setPhone, '+90 (5XX) XXX XX XX', 'call-outline')}
                        {renderInput('LINKEDIN', linkedin, setLinkedin, 'linkedin.com/in/username', 'logo-linkedin')}
                        {renderInput('GITHUB', github, setGithub, 'github.com/username', 'logo-github')}
                        {renderInput('PORTFOLYO', portfolio, setPortfolio, 'www.websiteniz.com', 'globe-outline')}

                        <View style={styles.divider} />

                        <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Yetenekler</Text>
                        <View style={styles.skillsContainer}>
                            {['React Native', 'Figma', 'Node.js', 'UI/UX'].map((skill, index) => (
                                <View key={index} style={[styles.skillBadge, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }]}>
                                    <Text style={[styles.skillText, { color: themeColors.text.primary }]}>{skill}</Text>
                                    <TouchableOpacity style={styles.removeIcon}>
                                        <Ionicons name="close-circle" size={16} color={themeColors.text.muted} />
                                    </TouchableOpacity>
                                </View>
                            ))}
                            <TouchableOpacity style={styles.addSkillBadge}>
                                <Ionicons name="add" size={16} color={tokens.brand.orange} />
                                <Text style={styles.addSkillText}>Yetenek Ekle</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={{ height: 40 }} />
                    
                    <GlassButton
                        title="DEĞİŞİKLİKLERİ KAYDET"
                        onPress={() => navigation.goBack()}
                        variant="primary"
                    />
                </ScrollView>
            </View>
        </TouchableWithoutFeedback>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    avatarSection: {
        alignItems: 'center',
        marginBottom: 32,
    },
    avatarCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    changeAvatarText: {
        ...Typography.label,
        color: tokens.brand.orange,
    },
    formSection: {
        gap: 16,
    },
    inputWrapper: {
        marginBottom: 4,
    },
    label: {
        ...Typography.caption,
        marginBottom: 8,
        marginLeft: 4,
        letterSpacing: 0.5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 52,
    },
    input: {
        flex: 1,
        ...Typography.body,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(150, 150, 150, 0.2)',
        marginVertical: 8,
    },
    sectionTitle: {
        ...Typography.cardTitle,
        marginBottom: 8,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    skillBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
    },
    skillText: {
        ...Typography.label,
        marginRight: 8,
    },
    removeIcon: {
        padding: 2,
    },
    addSkillBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(249,115,22,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(249,115,22,0.3)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        borderStyle: 'dashed',
    },
    addSkillText: {
        ...Typography.label,
        color: tokens.brand.orange,
        marginLeft: 4,
    }
}));
