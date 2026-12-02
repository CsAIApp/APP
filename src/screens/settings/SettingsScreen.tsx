import React, { useState } from 'react';
// fallback or adjust if using i18next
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
import { Header } from '@/components';
import { getColors, Typography } from '@/theme';
import { useTheme } from '@/context';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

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

export function SettingsScreen({
    onBack,
    onLogout,
    onChangeEmail,
    onChangePassword,
    onLanguage,
}: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { isDarkMode, toggleTheme } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [newProjectNotif, setNewProjectNotif] = useState(true);
    const [messageNotif, setMessageNotif] = useState(true);
    const [profileHidden, setProfileHidden] = useState(false);

    const sections: SettingSection[] = [
        {
            title: 'Hesap Ayarları',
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
                    label: 'Şifreyi Değiştir',
                    onPress: onChangePassword,
                },
            ],
        },
        {
            title: 'Gizlilik ve Bildirimler',
            items: [
                {
                    id: 'hide-profile',
                    icon: 'eye-off-outline',
                    label: 'Profili Gizle',
                    hasSwitch: true,
                    switchValue: profileHidden,
                    onToggle: setProfileHidden,
                },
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
            title: 'Tercihler',
            items: [
                {
                    id: 'dark-mode',
                    icon: isDarkMode ? 'moon' : 'sunny-outline',
                    label: 'Karanlık Mod',
                    hasSwitch: true,
                    switchValue: isDarkMode,
                    onToggle: () => {
                        toggleTheme();
                    },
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
        {
            title: 'Destek ve Hakkında',
            items: [
                {
                    id: 'help-center',
                    icon: 'help-circle-outline',
                    label: 'Yardım Merkezi',
                    onPress: () => Alert.alert('Yardım Merkezi', 'Yakında eklenecek'),
                },
                {
                    id: 'community-rules',
                    icon: 'people-outline',
                    label: 'Topluluk Kuralları',
                    onPress: () => Alert.alert('Topluluk Kuralları', 'Yakında eklenecek'),
                },
                {
                    id: 'privacy-policy',
                    icon: 'shield-checkmark-outline',
                    label: 'Gizlilik Sözleşmesi',
                    onPress: () => Alert.alert('Gizlilik Sözleşmesi', 'Yakında eklenecek'),
                },
            ],
        }
    ];

    const renderSettingItem = (item: SettingItem, isLast: boolean) => (
        <TouchableOpacity
            key={item.id}
            onPress={item.onPress}
            disabled={item.hasSwitch}
            activeOpacity={0.7}
            style={[
                styles.settingItem,
                !isLast && { borderBottomWidth: 1, borderBottomColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }
            ]}
        >
            <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.elevated }]}>
                    <Ionicons
                        name={item.icon}
                        size={20}
                        color={themeColors.text.primary}
                    />
                </View>
                <Text style={[styles.settingLabel, { color: themeColors.text.primary }]}>{item.label}</Text>
            </View>

            <View style={styles.settingRight}>
                {item.hasSwitch ? (
                    <Switch
                        value={item.switchValue}
                        onValueChange={item.onToggle}
                        trackColor={{ false: tokens.border.strong, true: tokens.brand.orange }}
                        thumbColor={tokens.logo.containerBg}
                        ios_backgroundColor={tokens.border.strong}
                        {...({ activeThumbColor: tokens.logo.containerBg } as object)}
                    />
                ) : (
                    <>
                        {item.value && <Text style={[styles.settingValue, { color: themeColors.text.muted }]}>{item.value}</Text>}
                        <Ionicons name="chevron-forward" size={18} color={themeColors.text.muted} />
                    </>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <Header title="Ayarlar" showBack onBack={onBack} />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
                showsVerticalScrollIndicator={false}
            >
                {sections.map((section) => (
                    <View key={section.title} style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{section.title}</Text>
                        <View style={[styles.card, { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.bg.surface, borderColor: isDarkMode ? themeColors.glass.borderLight : tokens.border.subtle }]}>
                            {section.items.map((item, index) =>
                                renderSettingItem(item, index === section.items.length - 1)
                            )}
                        </View>
                    </View>
                ))}

                {/* Logout Button */}
                <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={20} color={tokens.semantic.danger} />
                    <Text style={styles.logoutText}>Çıkış Yap</Text>
                </TouchableOpacity>

                {/* Version */}
                <Text style={[styles.versionText, { color: themeColors.text.muted }]}>TEAMLINK v1.0.0</Text>
            </ScrollView>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    section: {
        paddingHorizontal: 16,
        marginBottom: 24,
    },
    sectionTitle: {
        ...Typography.caption,
        marginBottom: 8,
        marginLeft: 8,
        letterSpacing: 0.5,
    },
    card: {
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingLabel: {
        ...Typography.body,
    },
    settingRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    settingValue: {
        ...Typography.label,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginHorizontal: 16,
        marginTop: 8,
        paddingVertical: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: tokens.semantic.danger,
    },
    logoutText: {
        ...Typography.buttonSecondary,
        color: tokens.semantic.danger,
    },
    versionText: {
        ...Typography.caption,
        textAlign: 'center',
        marginTop: 32,
    },
}));
