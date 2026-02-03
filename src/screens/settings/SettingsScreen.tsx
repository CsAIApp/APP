/**
 * SettingsScreen
 * 
 * Ayarlar sayfası - Profile navbar'dan erişilir.
 * Hesap, bildirimler, tercihler ve çıkış.
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
    Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, GlassCard } from '@/components';
import { Colors, getColors, Typography, Spacing, BorderRadius } from '@/theme';
import { useTheme } from '@/context';

type IconName = keyof typeof Ionicons.glyphMap;

interface SettingItem {
    id: string;
    icon: IconName;
    label: string;
    value?: string;
    hasSwitch?: boolean;
    switchValue?: boolean;
    onPress?: () => void;
    onToggle?: (value: boolean) => void;
    color?: string;
}

interface SettingSection {
    title: string;
    items: SettingItem[];
}

interface SettingsScreenProps {
    onBack: () => void;
    onLogout: () => void;
    onChangeEmail: () => void;
    onChangePassword: () => void;
    onLanguage: () => void;
    onPrivacy: () => void;
}

export function SettingsScreen({
    onBack,
    onLogout,
    onChangeEmail,
    onChangePassword,
    onLanguage,
    onPrivacy,
}: SettingsScreenProps) {
    const insets = useSafeAreaInsets();
    const { isDarkMode, toggleTheme } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [newProjectNotif, setNewProjectNotif] = useState(true);
    const [messageNotif, setMessageNotif] = useState(true);

    const sections: SettingSection[] = [
        {
            title: 'HESAP AYARLARI',
            items: [
                {
                    id: 'email',
                    icon: 'mail-outline',
                    label: 'E-posta',
                    value: 'ahmet@univ.edu',
                    onPress: onChangeEmail,
                },
                {
                    id: 'password',
                    icon: 'lock-closed-outline',
                    label: 'Şifre Değiştir',
                    onPress: onChangePassword,
                },
            ],
        },
        {
            title: 'BİLDİRİMLER',
            items: [
                {
                    id: 'project-notif',
                    icon: 'notifications-outline',
                    label: 'Yeni Proje Bildirimleri',
                    hasSwitch: true,
                    switchValue: newProjectNotif,
                    onToggle: setNewProjectNotif,
                },
                {
                    id: 'message-notif',
                    icon: 'chatbubble-outline',
                    label: 'Mesaj Bildirimleri',
                    hasSwitch: true,
                    switchValue: messageNotif,
                    onToggle: setMessageNotif,
                },
            ],
        },
        {
            title: 'TERCİHLER',
            items: [
                {
                    id: 'dark-mode',
                    icon: isDarkMode ? 'moon' : 'sunny-outline',
                    label: 'Karanlık Mod',
                    hasSwitch: true,
                    switchValue: isDarkMode,
                    onToggle: () => {
                        toggleTheme();
                        Alert.alert(
                            'Tema Değiştirildi',
                            isDarkMode ? 'Aydınlık mod aktif' : 'Karanlık mod aktif'
                        );
                    },
                },
                {
                    id: 'privacy',
                    icon: 'eye-outline',
                    label: 'Profil Görünürlüğü',
                    value: 'Herkes',
                    onPress: onPrivacy,
                },
                {
                    id: 'language',
                    icon: 'globe-outline',
                    label: 'Uygulama Dili',
                    value: 'Türkçe',
                    onPress: onLanguage,
                },
            ],
        },
    ];

    const renderSettingItem = (item: SettingItem, isLast: boolean) => (
        <TouchableOpacity
            key={item.id}
            onPress={item.onPress}
            disabled={item.hasSwitch}
            activeOpacity={0.7}
            style={[styles.settingItem, !isLast && styles.settingItemBorder]}
        >
            <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, item.color && { backgroundColor: `${item.color}20` }]}>
                    <Ionicons
                        name={item.icon}
                        size={20}
                        color={item.color || Colors.powerBlue}
                    />
                </View>
                <Text style={styles.settingLabel}>{item.label}</Text>
            </View>

            <View style={styles.settingRight}>
                {item.hasSwitch ? (
                    <Switch
                        value={item.switchValue}
                        onValueChange={item.onToggle}
                        trackColor={{ false: Colors.glass.background, true: Colors.powerBlue }}
                        thumbColor={Colors.text.primary}
                    />
                ) : (
                    <>
                        {item.value && <Text style={styles.settingValue}>{item.value}</Text>}
                        <Ionicons name="chevron-forward" size={18} color={Colors.text.muted} />
                    </>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Header title="Ayarlar" showBack onBack={onBack} />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: insets.bottom + Spacing['3xl'] }}
                showsVerticalScrollIndicator={false}
            >
                {sections.map((section) => (
                    <View key={section.title} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        <GlassCard padding="none" borderRadius="xl">
                            {section.items.map((item, index) =>
                                renderSettingItem(item, index === section.items.length - 1)
                            )}
                        </GlassCard>
                    </View>
                ))}

                {/* Logout Button */}
                <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={20} color={Colors.semantic.error} />
                    <Text style={styles.logoutText}>Çıkış Yap</Text>
                </TouchableOpacity>

                {/* Version */}
                <Text style={styles.versionText}>Power App v2.4.0</Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    scrollView: {
        flex: 1,
    },
    section: {
        paddingHorizontal: Spacing.base,
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        ...Typography.label,
        color: Colors.text.muted,
        marginBottom: Spacing.sm,
        marginLeft: Spacing.xs,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: Spacing.base,
        paddingHorizontal: Spacing.base,
    },
    settingItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: Colors.glass.border,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: BorderRadius.md,
        backgroundColor: `${Colors.powerBlue}20`,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingLabel: {
        ...Typography.body,
        color: Colors.text.primary,
    },
    settingRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    settingValue: {
        ...Typography.bodySmall,
        color: Colors.text.muted,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.sm,
        marginHorizontal: Spacing.base,
        marginTop: Spacing.lg,
        paddingVertical: Spacing.base,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        borderColor: Colors.semantic.error,
    },
    logoutText: {
        ...Typography.button,
        color: Colors.semantic.error,
    },
    versionText: {
        ...Typography.caption,
        color: Colors.text.muted,
        textAlign: 'center',
        marginTop: Spacing.xl,
    },
});
