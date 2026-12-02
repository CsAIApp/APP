import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Tokens, Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface MatchChartProps {
    percentage: number; // 0 to 100
    size?: number;
    strokeWidth?: number;
}

export function MatchChart({ percentage, size = 64, strokeWidth = 4 }: MatchChartProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    
    // Yüzdeye karşılık gelen dashoffset (0 = tam dolu, circumference = boş)
    const targetOffset = circumference - (percentage / 100) * circumference;

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            {/* Arka plan glow'u opsiyonel */}
            <View style={[StyleSheet.absoluteFill, styles.shadowWrapper]}>
                <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
                    <Defs>
                        <LinearGradient id="match-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                            <Stop offset="0%" stopColor={tokens.brand.orange} />
                            <Stop offset="100%" stopColor={tokens.logo.yellow} />
                        </LinearGradient>
                    </Defs>
                    
                    {/* Arka plan sönük halka */}
                    <Circle 
                        cx={size / 2} 
                        cy={size / 2} 
                        r={radius} 
                        stroke={tokens.bg.elevated}
                        strokeWidth={strokeWidth} 
                        fill="none" 
                    />

                    {/* Dönen eşleşme grafiği (Animasyon kaldırıldı) */}
                    <Circle 
                        cx={size / 2} 
                        cy={size / 2} 
                        r={radius} 
                        stroke="url(#match-gradient)" 
                        strokeWidth={strokeWidth} 
                        strokeLinecap="round" 
                        fill="none"
                        strokeDasharray={circumference}
                        strokeDashoffset={targetOffset}
                        transform={`rotate(-90 ${size/2} ${size/2})`} // Grafiği tepeden (saat 12) başlatır
                    />
                </Svg>
            </View>

            {/* İç metin yüzdesi %} */}
            <View style={styles.textContainer}>
                <Text style={styles.percentageText}>{percentage}%</Text>
                <Text style={styles.matchText}>Match</Text>
            </View>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    shadowWrapper: {
        shadowColor: Tokens.accent.orange,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 4,
    },
    textContainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    percentageText: {
        ...Typography.bodyStrong,
        color: Tokens.text.primary,
    },
    matchText: {
        ...Typography.caption,
        color: Tokens.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    }
}));
