import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Defs, Stop, Circle, LinearGradient } from 'react-native-svg';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withRepeat, 
    withTiming, 
    Easing,
    withSpring 
} from 'react-native-reanimated';
import { GlassCard } from '@/components';
import { Palette, Typography } from '@/theme';

// Rotating Avatar Ring Component
const RotatingRing = ({ size = 100 }) => {
    const spin = useSharedValue(0);
    
    useEffect(() => {
        spin.value = withRepeat(
            withTiming(360, { duration: 4000, easing: Easing.linear }), 
            -1, false
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${spin.value}deg` }]
    }));

    return (
        <Animated.View style={[{ width: size, height: size, position: 'absolute' }, animatedStyle]}>
            <Svg width={size} height={size}>
                <Defs>
                    <LinearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor={Palette.orange} />
                        <Stop offset="50%" stopColor={Palette.yellow} stopOpacity={0.8} />
                        <Stop offset="100%" stopColor="transparent" />
                    </LinearGradient>
                </Defs>
                <Circle 
                    cx={size/2} cy={size/2} r={size/2 - 2} 
                    stroke="url(#ringGrad)" strokeWidth="3" fill="none" 
                    strokeDasharray={`${size * 1.5} ${size * 0.5}`} 
                    strokeLinecap="round" 
                />
            </Svg>
        </Animated.View>
    );
};

// Bento Grid Card wrapper with press spring
const BentoCard = ({ children, style, flex, onPress }: any) => {
    const [isPressed, setIsPressed] = useState(false);
    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: withSpring(isPressed ? 0.96 : 1, { damping: 15 }) }]
    }));

    return (
        <TouchableOpacity 
            activeOpacity={1} 
            onPressIn={() => setIsPressed(true)} 
            onPressOut={() => setIsPressed(false)}
            onPress={onPress}
            style={[{ flex }, style]}
        >
            <Animated.View style={[{ flex: 1 }, animatedStyle]}>
                <GlassCard style={{ flex: 1, padding: 16 }}>
                    {children}
                </GlassCard>
            </Animated.View>
        </TouchableOpacity>
    );
};

export function ProfileScreen() {
    const insets = useSafeAreaInsets();
    
    return (
        <View style={styles.container}>
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.canvas }]} />
            
            <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                <Text style={styles.headerTitle}>Kontrol Merkezi</Text>
                <TouchableOpacity style={styles.settingsBtn}>
                    <Ionicons name="settings-outline" size={24} color={Palette.textWhite} />
                </TouchableOpacity>
            </View>

            <ScrollView 
                contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Header Block */}
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <RotatingRing size={96} />
                        <View style={styles.avatarInner}>
                            <Ionicons name="person" size={40} color={Palette.textBodyMuted} />
                        </View>
                    </View>
                    <View style={styles.profileInfo}>
                        <Text style={styles.nameText}>Funda Zeynep</Text>
                        <Text style={styles.titleText}>Full-Stack Developer</Text>
                    </View>
                </View>

                {/* Edit Profile CTA */}
                <TouchableOpacity style={styles.editBtn}>
                    <Text style={styles.editBtnText}>Profili Düzenle</Text>
                </TouchableOpacity>

                <Text style={styles.sectionTitle}>İstatistikler</Text>

                {/* Bento Grid */}
                <View style={styles.bentoGrid}>
                    <View style={styles.bentoRow}>
                        <BentoCard flex={1}>
                            <View style={styles.bentoHeader}>
                                <Ionicons name="checkmark-circle" size={20} color={Palette.orange} />
                            </View>
                            <Text style={styles.bentoValue}>12</Text>
                            <Text style={styles.bentoLabel}>Tamamlanan</Text>
                        </BentoCard>
                        <View style={{ width: 12 }} />
                        <BentoCard flex={1}>
                            <View style={styles.bentoHeader}>
                                <Ionicons name="shield-checkmark" size={20} color={Palette.yellow} />
                            </View>
                            <Text style={styles.bentoValue}>98</Text>
                            <Text style={styles.bentoLabel}>Güven Puanı</Text>
                        </BentoCard>
                    </View>
                    
                    <View style={{ height: 12 }} />

                    <View style={styles.bentoRow}>
                        <BentoCard flex={2}>
                            <View style={[styles.bentoHeader, { justifyContent: 'space-between', flexDirection: 'row', width: '100%' }]}>
                                <Text style={styles.bentoLabel}>Aktif Başvurular</Text>
                                <Ionicons name="arrow-forward" size={20} color={Palette.textBody} />
                            </View>
                            <Text style={styles.bentoValue}>3 Proje</Text>
                            <View style={styles.timelineContainer}>
                                <View style={styles.timelineDot} />
                                <View style={styles.timelineLine} />
                                <View style={styles.timelineDotPassive} />
                            </View>
                        </BentoCard>
                        <View style={{ width: 12 }} />
                        <BentoCard flex={1}>
                            <View style={styles.bentoHeader}>
                                <Ionicons name="star" size={20} color={Palette.orange} />
                            </View>
                            <Text style={[styles.bentoValue, { fontSize: 24 }]}>Pro</Text>
                            <Text style={styles.bentoLabel}>Üyelik</Text>
                        </BentoCard>
                    </View>
                </View>

                <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Yetenek & Beceriler</Text>
                
                {/* Draggable Mock List */}
                <View style={styles.skillsList}>
                    {['React Native', 'Figma', 'Node.js', 'UI/UX'].map((skill, index) => (
                        <GlassCard key={index} style={styles.skillItem}>
                            <Ionicons name="menu" size={20} color={Palette.textBodyMuted} />
                            <Text style={styles.skillText}>{skill}</Text>
                            <View style={styles.skillBadge}>
                                <Text style={styles.skillBadgeText}>İleri</Text>
                            </View>
                        </GlassCard>
                    ))}
                    <Text style={styles.hintText}>Sıralamak için basılı tut ve sürükle</Text>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Palette.canvas,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingBottom: 16,
    },
    headerTitle: {
        ...Typography.h2,
    },
    settingsBtn: {
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    avatarContainer: {
        width: 96,
        height: 96,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarInner: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileInfo: {
        marginLeft: 20,
        flex: 1,
    },
    nameText: {
        ...Typography.h1,
        marginBottom: 4,
    },
    titleText: {
        ...Typography.h3,
        color: Palette.textBodyMuted,
    },
    editBtn: {
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        borderRadius: 24,
        paddingVertical: 12,
        alignItems: 'center',
        marginBottom: 32,
    },
    editBtnText: {
        ...Typography.body,
        fontWeight: '600',
    },
    sectionTitle: {
        ...Typography.h3,
        marginBottom: 16,
    },
    bentoGrid: {
        width: '100%',
    },
    bentoRow: {
        flexDirection: 'row',
        width: '100%',
    },
    bentoHeader: {
        marginBottom: 12,
    },
    bentoValue: {
        ...Typography.display,
        fontSize: 32,
        marginBottom: 4,
    },
    bentoLabel: {
        ...Typography.caption,
        color: Palette.textBodyMuted,
    },
    timelineContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
    },
    timelineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Palette.orange,
    },
    timelineDotPassive: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    timelineLine: {
        width: 24,
        height: 2,
        backgroundColor: Palette.orange,
        marginHorizontal: 4,
    },
    skillsList: {
        gap: 12,
    },
    skillItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        paddingVertical: 12,
    },
    skillText: {
        ...Typography.body,
        marginLeft: 12,
        flex: 1,
    },
    skillBadge: {
        backgroundColor: 'rgba(249,115,22,0.15)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    skillBadgeText: {
        ...Typography.micro,
        color: Palette.orange,
    },
    hintText: {
        ...Typography.caption,
        textAlign: 'center',
        marginTop: 12,
        color: Palette.textBodyMuted,
    }
});
