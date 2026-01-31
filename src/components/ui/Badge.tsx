/**
 * Badge Component
 * 
 * Kategori, yetenek ve durum etiketleri için.
 * Renkli, küçük, okunabilir.
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '@/theme';

type BadgeVariant = 'default' | 'category' | 'skill' | 'status' | 'outline';
type BadgeSize = 'sm' | 'md' | 'lg';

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
            paddingHorizontal: Spacing.sm,
            paddingVertical: 2,
            fontSize: 10,
        },
        md: {
            paddingHorizontal: Spacing.md,
            paddingVertical: 4,
            fontSize: 12,
        },
        lg: {
            paddingHorizontal: Spacing.base,
            paddingVertical: 6,
            fontSize: 14,
        },
    };

    const getColors = () => {
        if (backgroundColor && color) {
            return { bg: backgroundColor, text: color };
        }

        switch (variant) {
            case 'category':
                return {
                    bg: `${Colors.powerBlue}20`,
                    text: Colors.powerGold,
                };
            case 'skill':
                return {
                    bg: Colors.glass.background,
                    text: Colors.text.primary,
                };
            case 'status':
                return {
                    bg: `${Colors.semantic.success}20`,
                    text: Colors.semantic.success,
                };
            case 'outline':
                return {
                    bg: 'transparent',
                    text: Colors.text.secondary,
                };
            default:
                return {
                    bg: Colors.glass.background,
                    text: Colors.text.secondary,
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
                    borderWidth: variant === 'outline' ? 1 : 0,
                    borderColor: Colors.glass.border,
                },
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
                {label}
            </Text>
        </View>
    );
}

// Özel kategori badge'leri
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
    };

    return (
        <Badge
            label={categoryLabels[category] || category}
            backgroundColor={`${Colors.categories[category]}20`}
            color={Colors.categories[category]}
            size="sm"
        />
    );
};

// Durum badge'i
export const StatusBadge = ({ status }: { status: 'pending' | 'approved' | 'rejected' }) => {
    const config = {
        pending: { label: 'Bekliyor', color: Colors.semantic.warning },
        approved: { label: 'Onaylandı', color: Colors.semantic.success },
        rejected: { label: 'Reddedildi', color: Colors.semantic.error },
    };

    const { label, color } = config[status];

    return (
        <Badge
            label={label}
            backgroundColor={`${color}20`}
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
        marginRight: 4,
    },
    label: {
        ...Typography.badge,
        fontWeight: '600',
    },
});
