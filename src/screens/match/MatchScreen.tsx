import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassCard, RadarChart, GlassButton } from '@/components';
import { Palette, Typography } from '@/theme';

const { width, height } = Dimensions.get('window');

// Mock Candidates
const candidates = [
    {
        id: '1',
        name: 'Berke Yılmaz',
        role: 'Frontend Developer',
        matchPercent: 85, // Shows slight green pulse if > 80
        stats: [80, 50, 20, 90, 60] as [number, number, number, number, number],
        skills: ['React Native', 'TypeScript', 'Motion']
    },
    {
        id: '2',
        name: 'Aylin Çelik',
        role: 'UI/UX Designer',
        matchPercent: 92,
        stats: [40, 95, 60, 85, 75] as [number, number, number, number, number],
        skills: ['Figma', 'Prototyping', 'User Research']
    }
];

export function MatchScreen() {
    const insets = useSafeAreaInsets();
    const [currentIndex, setCurrentIndex] = useState(0);

    const candidate = candidates[currentIndex % candidates.length];
    const isHighMatch = candidate.matchPercent > 80;

    const handlePass = () => {
        setCurrentIndex(prev => prev + 1);
    };

    const handleInvite = () => {
        setCurrentIndex(prev => prev + 1);
    };

    return (
        <View style={styles.container}>
            {/* Background Ambient Pulses based on Match */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.canvas }]} />
            
            {isHighMatch && (
                <View style={[styles.glowBackground, { backgroundColor: 'rgba(16,185,129,0.1)' }]} />
            )}

            <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
                <Text style={styles.headerTitle}>Eşleşmeler</Text>
                <View style={styles.matchBadge}>
                    <Text style={styles.matchText}>%{candidate.matchPercent} Uygunluk</Text>
                </View>
            </View>

            {/* Radar Region */}
            <View style={styles.radarContainer}>
                <RadarChart stats={candidate.stats} size={width * 0.85} />
            </View>

            {/* Bottom Panel (Glassmorphism Modal-like) */}
            <GlassCard style={[styles.bottomPanel, { paddingBottom: insets.bottom + 100 }]}>
                <Text style={styles.nameText}>{candidate.name}</Text>
                <Text style={styles.roleText}>{candidate.role}</Text>

                <View style={styles.skillsContainer}>
                    {candidate.skills.map(skill => (
                        <View key={skill} style={styles.skillPill}>
                            <Text style={styles.skillText}>{skill}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.actionRow}>
                    <GlassButton 
                        title="Pas Geç" 
                        onPress={handlePass} 
                        variant="secondary" 
                        style={styles.passButton} 
                    />
                    <View style={{ width: 16 }} />
                    <GlassButton 
                        title="Davet Et" 
                        onPress={handleInvite} 
                        variant="primary" 
                        style={styles.inviteButton} 
                    />
                </View>
            </GlassCard>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Palette.canvas,
    },
    glowBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: height * 0.6,
        opacity: 0.5,
    },
    header: {
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    headerTitle: {
        ...Typography.h3,
        marginBottom: 8,
    },
    matchBadge: {
        backgroundColor: 'rgba(16,185,129,0.15)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(16,185,129,0.3)',
    },
    matchText: {
        ...Typography.caption,
        color: '#10B981', // Tailwind emerald-500
        fontWeight: '700',
    },
    radarContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomPanel: {
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        paddingTop: 32,
        paddingHorizontal: 24,
        borderBottomWidth: 0,
        borderLeftWidth: 0,
        borderRightWidth: 0,
    },
    nameText: {
        ...Typography.h2,
        marginBottom: 4,
    },
    roleText: {
        ...Typography.body,
        color: Palette.textBodyMuted,
        marginBottom: 20,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 32,
    },
    skillPill: {
        backgroundColor: 'rgba(56,189,248,0.1)', // Light blue
        borderColor: 'rgba(56,189,248,0.2)',
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    skillText: {
        ...Typography.caption,
        color: '#38BDF8', // Tailwind sky-400
        fontWeight: '600',
    },
    actionRow: {
        flexDirection: 'row',
    },
    passButton: {
        flex: 1,
    },
    inviteButton: {
        flex: 2,
    }
});
