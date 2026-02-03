/**
 * Badge Component - PREMIUM EDITION
 * 
 * Kategori, yetenek ve durum etiketleri için.
 * Daha kalın, daha canlı, daha profesyonel.
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '@/theme';

type BadgeVariant = 'default' | 'category' | 'skill' | 'status' | 'outline' | 'premium' | 'glow';
type BadgeSize = 'sm' | 'md' | 'lg' | 'xl';

interface BadgeProps {
    label: string;
    variant?: BadgeVariant;
    size?: BadgeSize;
    color?: string;
    backgroundColor?: string;
    icon?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
}

export function Badge({
    label,
    variant = 'default',
    size = 'md',
    color,
    backgroundColor,
    icon,
    style,
}: BadgeProps) {
    const sizeStyles = {
        sm: {
            paddingHorizontal: Spacing.md,
            paddingVertical: 4,
            fontSize: 11,
            borderWidth: 1.5,
        },
        md: {
            paddingHorizontal: Spacing.base,
            paddingVertical: 6,
            fontSize: 12,
            borderWidth: 2,
        },
        lg: {
            paddingHorizontal: Spacing.lg,
            paddingVertical: 8,
            fontSize: 14,
            borderWidth: 2,
        },
        xl: {
            paddingHorizontal: Spacing.xl,
            paddingVertical: 10,
            fontSize: 16,
            borderWidth: 2.5,
        },
    };

    const getColors = () => {
        if (backgroundColor && color) {
            return { bg: backgroundColor, text: color, border: `${color}40` };
        }

        switch (variant) {
            case 'category':
                return {
                    bg: `${Colors.powerBlue}25`,
                    text: Colors.powerGold,
                    border: `${Colors.powerGold}40`,
                };
            case 'skill':
                return {
                    bg: Colors.glass.backgroundHover,
                    text: Colors.text.primary,
                    border: Colors.glass.borderLight,
                };
            case 'status':
                return {
                    bg: `${Colors.semantic.success}25`,
                    text: Colors.semantic.success,
                    border: `${Colors.semantic.success}50`,
                };
            case 'outline':
                return {
                    bg: 'transparent',
                    text: Colors.text.secondary,
                    border: Colors.glass.borderLight,
                };
            case 'premium':
                return {
                    bg: `${Colors.powerOrange}20`,
                    text: Colors.powerOrange,
                    border: `${Colors.powerOrange}50`,
                };
            case 'glow':
                return {
                    bg: `${Colors.powerOrange}15`,
                    text: Colors.powerGold,
                    border: Colors.powerOrange,
                };
            default:
                return {
                    bg: Colors.glass.background,
                    text: Colors.text.secondary,
                    border: Colors.glass.border,
                };
        }
    };

    const colors = getColors();
    const sizing = sizeStyles[size];

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: colors.bg,
                    paddingHorizontal: sizing.paddingHorizontal,
                    paddingVertical: sizing.paddingVertical,
                    borderWidth: sizing.borderWidth,
                    borderColor: colors.border,
                },
                variant === 'glow' && styles.glowEffect,
                style,
            ]}
        >
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                        fontSize: sizing.fontSize,
                    },
                ]}
                numberOfLines={1}
            >
                {label.toUpperCase()}
            </Text>
        </View>
    );
}

// Özel kategori badge'leri - daha canlı
export const CategoryBadge = ({ category }: { category: keyof typeof Colors.categories }) => {
    const categoryLabels: Record<string, string> = {
        yazilim: 'Yazılım',
        tasarim: 'Tasarım',
        pazarlama: 'Pazarlama',
        siber: 'Siber Güvenlik',
        veri: 'Veri Bilimi',
        mobil: 'Mobil',
        web: 'Web',
        ai: 'Yapay Zeka',
        iot: 'IoT',
        blockchain: 'Blockchain',
    };

    const categoryColor = Colors.categories[category] || Colors.powerBlue;

    return (
        <Badge
            label={categoryLabels[category] || category}
            backgroundColor={`${categoryColor}25`}
            color={categoryColor}
            size="sm"
        />
    );
};

// Durum badge'i - daha belirgin
export const StatusBadge = ({ status }: { status: 'pending' | 'approved' | 'rejected' | 'open' | 'closed' }) => {
    const config = {
        pending: { label: 'Bekliyor', color: Colors.semantic.warning },
        approved: { label: 'Onaylandı', color: Colors.semantic.success },
        rejected: { label: 'Reddedildi', color: Colors.semantic.error },
        open: { label: 'Açık', color: Colors.semantic.success },
        closed: { label: 'Kapalı', color: Colors.text.muted },
    };

    const { label, color } = config[status];

    return (
        <Badge
            label={label}
            backgroundColor={`${color}25`}
            color={color}
            size="sm"
        />
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: BorderRadius.full,
        alignSelf: 'flex-start',
    },
    iconContainer: {
        marginRight: Spacing.xs,
    },
    label: {
        ...Typography.badge,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    glowEffect: {
        shadowColor: Colors.powerOrange,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 4,
    },
});
