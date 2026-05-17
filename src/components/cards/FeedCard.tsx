import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { Tokens } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { 
    ProjectSoftwareIcon, 
    ProjectAIIcon, 
    ProjectDesignIcon, 
    ProjectHardwareIcon, 
    ProjectMobileIcon, 
    ProjectWebIcon 
} from '@/components/icons/Icons';

export type ProjectCategory = 'Yazılım' | 'AI' | 'Tasarım' | 'Donanım' | 'Mobil' | 'Web';

export interface FeedCardProps {
    id: string;
    title: string;
    description: string;
    owner: string;
    postedAt: string;
    category?: ProjectCategory | string;
    roles: Array<{ name: string; current: number; total: number }>;
    onPress: () => void;
}

export const FeedCard = ({ title, description, owner, postedAt, category = 'Yazılım', roles, onPress }: FeedCardProps) => {
    const [isPressed, setIsPressed] = useState(false);

    const getCategoryIcon = (color: string) => {
        switch (category) {
            case 'AI': return <ProjectAIIcon color={color} size={24} strokeWidth={1.8} />;
            case 'Tasarım': return <ProjectDesignIcon color={color} size={24} strokeWidth={1.8} />;
            case 'Donanım': return <ProjectHardwareIcon color={color} size={24} strokeWidth={1.8} />;
            case 'Mobil': return <ProjectMobileIcon color={color} size={24} strokeWidth={1.8} />;
            case 'Web': return <ProjectWebIcon color={color} size={24} strokeWidth={1.8} />;
            case 'Yazılım': default: return <ProjectSoftwareIcon color={color} size={24} strokeWidth={1.8} />;
        }
    };

    const iconColor = isPressed ? Tokens.accent.orange : 'rgba(241,245,249,0.35)';

    const animatedIconStyle = useAnimatedStyle(() => {
        return {
            ...(isPressed ? Tokens.shadow.glowOrange : {})
        };
    });

    const arrowStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: withSpring(isPressed ? 1.2 : 1) },
                { translateX: withSpring(isPressed ? 4 : 0) }
            ],
            opacity: withTiming(isPressed ? 1 : 0.7, { duration: 150 }),
        };
    });

    return (
        <Pressable 
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            style={({ pressed }) => [styles.container, pressed && { opacity: 0.95 }]}
        >
            <GlassCard style={styles.cardInternal}>
                {/* Header: Type Icon, Owner and Timestamp */}
                <View style={styles.header}>
                    <View style={styles.typeInfo}>
                        <Animated.View style={[styles.typeIconContainer, animatedIconStyle]}>
                            {getCategoryIcon(iconColor)}
                        </Animated.View>
                        <Text style={styles.categoryText}>{category}</Text>
                    </View>
                    
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{postedAt}</Text>
                    </View>
                </View>

                {/* Content */}
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description} numberOfLines={2}>{description}</Text>

                {/* Role Tags & Action */}
                <View style={styles.footer}>
                    <View style={styles.rolesContainer}>
                        {roles.map((role, idx) => {
                            const isFull = role.current >= role.total;
                            // Implementing Pill Tags dynamic coloring
                            // Fallback orange logic for 'roles' per spec
                            const tagStyle = isFull ? styles.tagRed : styles.tagOrange;
                            const textStyle = isFull ? styles.tagRedText : styles.tagOrangeText;

                            return (
                                <View key={idx} style={[styles.rolePill, tagStyle]}>
                                    <Text style={textStyle}>
                                        {role.name} ({role.current}/{role.total})
                                    </Text>
                                </View>
                            );
                        })}
                    </View>
                    
                    <View style={styles.ownerInfo}>
                        <View style={styles.avatarPlaceholder}>
                            <Ionicons name="person" size={12} color={Tokens.text.muted} />
                        </View>
                        <Text style={styles.ownerText}>{owner}</Text>
                    </View>

                    <Animated.View style={[styles.actionButton, arrowStyle]}>
                        <Ionicons name="arrow-forward" size={20} color={Tokens.accent.orange} />
                    </Animated.View>
                </View>
            </GlassCard>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    cardInternal: {
        width: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    typeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    typeIconContainer: {
        marginRight: 8,
    },
    categoryText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
        color: Tokens.text.muted,
        letterSpacing: 0.5,
    },
    badge: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: Tokens.r.pill,
        borderWidth: 0.5,
        borderColor: Tokens.border.white,
    },
    badgeText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 10,
        color: Tokens.text.muted,
    },
    title: {
        fontFamily: 'Syne-Bold',
        fontSize: 18,
        fontWeight: '600',
        color: Tokens.text.primary,
        marginBottom: 8,
    },
    description: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        color: Tokens.text.muted,
        lineHeight: 22,
        marginBottom: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    rolesContainer: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginRight: 16,
    },
    rolePill: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: Tokens.r.pill,
        borderWidth: 1,
    },
    tagOrange: {
        backgroundColor: Tokens.accent.orangeDim,
        borderColor: Tokens.accent.orangeGlow,
    },
    tagOrangeText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 10,
        color: Tokens.accent.orange,
    },
    tagRed: {
        backgroundColor: Tokens.accent.redDim,
        borderColor: Tokens.accent.redGlow,
    },
    tagRedText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 10,
        color: Tokens.accent.red,
    },
    ownerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarPlaceholder: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Tokens.bg.surface2,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 6,
        borderWidth: 0.5,
        borderColor: Tokens.border.white,
    },
    ownerText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 12,
        color: Tokens.text.muted,
    },
    actionButton: {
        padding: 4,
    }
});
