/**
 * Header Component
 * 
 * Ekran başlığı bileşeni.
 * Geri butonu, başlık, ve aksiyon butonları ile.
 * Light/Dark mode uyumlu.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, getColors, Typography, Spacing, ComponentSize } from '@/theme';
import { useTheme } from '@/context';

type IconName = keyof typeof Ionicons.glyphMap;

interface HeaderAction {
    icon: IconName;
    onPress: () => void;
    badge?: number;
    color?: string;
}

interface HeaderProps {
    title?: string;
    subtitle?: string;
    showBack?: boolean;
    onBack?: () => void;
    leftAction?: HeaderAction;
    rightActions?: HeaderAction[];
    transparent?: boolean;
    centerTitle?: boolean;
    titleComponent?: React.ReactNode;
}

export function Header({
    title,
    subtitle,
    showBack = false,
    onBack,
    leftAction,
    rightActions = [],
    transparent = false,
    centerTitle = true,
    titleComponent,
}: HeaderProps) {
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const renderAction = (action: HeaderAction, index: number) => (
        <TouchableOpacity
            key={index}
            onPress={action.onPress}
            style={styles.actionButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
            <Ionicons
                name={action.icon}
                size={24}
                color={action.color || themeColors.text.primary}
            />
            {action.badge !== undefined && action.badge > 0 && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                        {action.badge > 99 ? '99+' : action.badge}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            <View
                style={[
                    styles.container,
                    { paddingTop: insets.top + Spacing.sm },
                    !transparent && { backgroundColor: themeColors.background.primary },
                ]}
            >
                {/* Left Side */}
                <View style={styles.leftContainer}>
                    {showBack && onBack && (
                        <TouchableOpacity
                            onPress={onBack}
                            style={styles.backButton}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <Ionicons name="chevron-back" size={28} color={themeColors.text.primary} />
                        </TouchableOpacity>
                    )}
                    {leftAction && renderAction(leftAction, -1)}
                </View>

                {/* Center - Title */}
                <View style={[styles.centerContainer, centerTitle && styles.centerAbsolute]} pointerEvents="box-none">
                    {titleComponent ? (
                        titleComponent
                    ) : (
                        <View style={styles.titleWrapper}>
                            {title && (
                                <Text style={[styles.title, { color: themeColors.text.primary }]} numberOfLines={1}>
                                    {title}
                                </Text>
                            )}
                            {subtitle && (
                                <Text style={[styles.subtitle, { color: themeColors.text.secondary }]} numberOfLines={1}>
                                    {subtitle}
                                </Text>
                            )}
                        </View>
                    )}
                </View>

                {/* Right Side */}
                <View style={styles.rightContainer}>
                    {rightActions.map((action, index) => renderAction(action, index))}
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.base,
        paddingBottom: Spacing.sm,
        minHeight: ComponentSize.headerHeight,
    },
    leftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        minWidth: 60,
        zIndex: 10,
        elevation: 10,
    },
    centerContainer: {
        flex: 1,
        alignItems: 'center',
    },
    centerAbsolute: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    rightContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        minWidth: 60,
        gap: Spacing.md,
        zIndex: 1,
    },
    backButton: {
        marginRight: Spacing.xs,
    },
    actionButton: {
        padding: Spacing.xs,
        position: 'relative',
    },
    titleWrapper: {
        alignItems: 'center',
    },
    title: {
        ...Typography.navTitle,
    },
    subtitle: {
        ...Typography.caption,
        marginTop: 2,
    },
    badge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: Colors.powerOrange,
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '700',
    },
});
