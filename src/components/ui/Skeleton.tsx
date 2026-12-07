import React, { useEffect } from 'react';
import { View, StyleSheet, DimensionValue } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Tokens } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface SkeletonProps {
    width?: DimensionValue;
    height?: DimensionValue;
    borderRadius?: number;
    style?: any;
}

export function Skeleton({ width = '100%', height = 20, borderRadius = Tokens.r.sm, style }: SkeletonProps) {
    const tokens = useTokens();
    const styles = useStyles();
    return (
        <View style={[styles.container, { width, height, borderRadius }, style]}>
            <View style={[StyleSheet.absoluteFill, styles.shimmer]}>
                <LinearGradient
                    colors={[
                        tokens.bg.surface, 
                        tokens.bg.elevated, 
                        tokens.bg.surface
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                />
            </View>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        backgroundColor: Tokens.bg.surface1, // Base Level 1
        overflow: 'hidden', // Mask the shimmer
        borderColor: Tokens.border.faint,
        borderWidth: 0.5,
    },
    shimmer: {
        width: '300%', // Make the gradient wide enough to sweep across
        marginLeft: '-100%',
    }
}));
