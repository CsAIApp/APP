/**
 * SettingsScreen
 * 
 * Ayarlar sayfası - Profile navbar'dan erişilir.
 * Hesap, bildirimler, tercihler ve çıkış.
 * Light/Dark mode uyumlu.
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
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
    const { t } = useTranslation();
    const { isDarkMode, toggleTheme } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [newProjectNotif, setNewProjectNotif] = useState(true);
    const [messageNotif, setMessageNotif] = useState(true);

    const sections: SettingSection[] = [
        {
            title: t('settings.accountSettings'),
            items: [
                {
                    id: 'email',
                    icon: 'mail-outline',
                    label: t('settings.email'),
                    value: 'ahmet@univ.edu',
                    onPress: onChangeEmail,
                },
                {
                    id: 'password',
                    icon: 'lock-closed-outline',
                    label: t('settings.changePassword'),
                    onPress: onChangePassword,
                },
            ],
        },
        {
            title: t('settings.notifications'),
            items: [
                {
                    id: 'project-notif',
                    icon: 'notifications-outline',
                    label: t('settings.newProjectNotifs'),
                    hasSwitch: true,
                    switchValue: newProjectNotif,
                    onToggle: setNewProjectNotif,
                },
                {
                    id: 'message-notif',
                    icon: 'chatbubble-outline',
                    label: t('settings.messageNotifs'),
                    hasSwitch: true,
                    switchValue: messageNotif,
                    onToggle: setMessageNotif,
                },
            ],
        },
        {
            title: t('settings.preferences'),
            items: [
                {
                    id: 'dark-mode',
                    icon: isDarkMode ? 'moon' : 'sunny-outline',
                    label: t('settings.darkMode'),
                    hasSwitch: true,
                    switchValue: isDarkMode,
                    onToggle: () => {
                        toggleTheme();
                        Alert.alert(
                            t('settings.themeChanged'),
                            isDarkMode ? t('settings.lightModeActive') : t('settings.darkModeActive')
                        );
                    },
                },
                {
                    id: 'privacy',
                    icon: 'eye-outline',
                    label: t('settings.profileVisibility'),
                    value: t('settings.everyone'),
                    onPress: onPrivacy,
                },
                {
                    id: 'language',
                    icon: 'globe-outline',
                    label: t('settings.appLanguage'),
                    value: t('settings.turkish'),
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
            style={[
                styles.settingItem,
                !isLast && { borderBottomWidth: 1, borderBottomColor: themeColors.glass.border }
            ]}
        >
            <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: `${item.color || Colors.powerBlue}20` }]}>
                    <Ionicons
                        name={item.icon}
                        size={20}
                        color={item.color || Colors.powerBlue}
                    />
                </View>
                <Text style={[styles.settingLabel, { color: themeColors.text.primary }]}>{item.label}</Text>
            </View>

            <View style={styles.settingRight}>
                {item.hasSwitch ? (
                    <Switch
                        value={item.switchValue}
                        onValueChange={item.onToggle}
                        trackColor={{ false: themeColors.glass.background, true: Colors.powerBlue }}
                        thumbColor={isDarkMode ? Colors.text.primary : '#FFFFFF'}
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
            <Header title={t('settings.title')} showBack onBack={onBack} />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: insets.bottom + Spacing['3xl'] }}
                showsVerticalScrollIndicator={false}
            >
                {sections.map((section) => (
                    <View key={section.title} style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.muted }]}>{section.title}</Text>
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
                    <Text style={styles.logoutText}>{t('settings.logout')}</Text>
                </TouchableOpacity>

                {/* Version */}
                <Text style={[styles.versionText, { color: themeColors.text.muted }]}>Power App v2.4.0</Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingLabel: {
        ...Typography.body,
    },
    settingRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    settingValue: {
        ...Typography.bodySmall,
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
        textAlign: 'center',
        marginTop: Spacing.xl,
    },
});
