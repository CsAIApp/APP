/**
 * TabBar Component
 * 
 * Premium özel alt navigasyon barı.
 * 4 sekme: Home, Explore, Notifications, Profile
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Colors, Typography, ComponentSize, Spacing, BorderRadius } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useColors, useTokens } from '@/context/ThemeContext';

type TabName = 'home' | 'explore' | 'notifications' | 'profile';
type IconName = keyof typeof Ionicons.glyphMap;

interface TabConfig {
    name: TabName;
    label: string;
    icon: IconName;
    iconActive: IconName;
}

const tabs: TabConfig[] = [
    { name: 'home', label: 'Pano', icon: 'grid-outline', iconActive: 'grid' },
    { name: 'explore', label: 'Keşfet', icon: 'grid-outline', iconActive: 'grid' },
    { name: 'notifications', label: 'Bildirimler', icon: 'notifications-outline', iconActive: 'notifications' },
    { name: 'profile', label: 'Profil', icon: 'person-outline', iconActive: 'person' },
];

interface TabBarProps {
    activeTab: TabName;
    onTabPress: (tab: TabName) => void;
    notificationCount?: number;
    showLabels?: boolean;
}

export function TabBar({
    activeTab,
    onTabPress,
    notificationCount = 0,
    showLabels = true,
}: TabBarProps) {
    const themeColors = useColors();
    const styles = useStyles();
    const insets = useSafeAreaInsets();

    const handlePress = async (tab: TabName) => {
        if (tab !== activeTab) {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onTabPress(tab);
    };

    return (
        <BlurView intensity={80} tint="dark" style={[styles.container, { paddingBottom: insets.bottom }]}>
            <View style={styles.tabsContainer}>
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.name;
                    const showBadge = tab.name === 'notifications' && notificationCount > 0;

                    return (
                        <TouchableOpacity
                            key={tab.name}
                            onPress={() => handlePress(tab.name)}
                            style={styles.tab}
                            activeOpacity={0.7}
                        >
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name={isActive ? tab.iconActive : tab.icon}
                                    size={ComponentSize.tabBarIconSize}
                                    color={isActive ? themeColors.powerOrange : themeColors.text.secondary}
                                />
                                {showBadge && (
                                    <View style={styles.badge}>
                                        <Text style={styles.badgeText}>
                                            {notificationCount > 99 ? '99+' : notificationCount}
                                        </Text>
                                    </View>
                                )}
                            </View>
                            {showLabels && (
                                <Text
                                    style={[
                                        styles.label,
                                        isActive && styles.labelActive,
                                    ]}
                                >
                                    {tab.label}
                                </Text>
                            )}
                            {isActive && <View style={styles.activeIndicator} />}
                        </TouchableOpacity>
                    );
                })}
            </View>
        </BlurView>
    );
}

// Floating Action Button (Tab bar üzerinde)
interface FABProps {
    onPress: () => void;
    icon?: IconName;
}

export function FloatingActionButton({ onPress, icon = 'add' }: FABProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();

    const handlePress = async () => {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onPress();
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            style={[styles.fab, { bottom: ComponentSize.tabBarHeight + insets.bottom + Spacing.base }]}
            activeOpacity={0.9}
        >
            <Ionicons name={icon} size={28} color={tokens.text.onAccent} />
        </TouchableOpacity>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Platform.OS === 'android' ? 'rgba(0, 43, 74, 0.95)' : 'transparent',
        borderTopWidth: 1,
        borderTopColor: Colors.glass.border,
    },
    tabsContainer: {
        flexDirection: 'row',
        height: ComponentSize.tabBarHeight - 20,
        paddingHorizontal: Spacing.sm,
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: Spacing.sm,
        position: 'relative',
    },
    iconContainer: {
        position: 'relative',
        marginBottom: 4,
    },
    label: {
        ...Typography.tabLabel,
        color: Colors.text.secondary,
        marginTop: 2,
    },
    labelActive: {
        color: Colors.powerOrange,
    },
    badge: {
        position: 'absolute',
        top: -4,
        right: -8,
        backgroundColor: Colors.powerOrange,
        borderRadius: BorderRadius.full,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: Colors.background.primary,
    },
    badgeText: {
        ...Typography.caption,
        color: tokens.text.onAccent,
    },
    activeIndicator: {
        position: 'absolute',
        top: 0,
        width: 24,
        height: 3,
        backgroundColor: Colors.powerOrange,
        borderRadius: BorderRadius.full,
    },
    fab: {
        position: 'absolute',
        right: Spacing.lg,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.powerOrange,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.powerOrange,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 10,
    },
}));
