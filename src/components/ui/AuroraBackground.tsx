import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Palette } from '../../theme';

const { width, height } = Dimensions.get('window');

interface Props {
    children?: React.ReactNode;
}

export const AuroraBackground = ({ children }: Props) => {
    return (
        <View style={styles.container}>
            {/* Background Canvas */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.canvas }]} />
            
            {/* Static Blobs instead of Animated to prevent crash */}
            <Svg style={[styles.blob, { transform: [{ translateX: -100 }, { translateY: -50 }] }]} width={600} height={600} viewBox="0 0 600 600">
                <Defs>
                    <RadialGradient id="gradA" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
                        <Stop offset="0%" stopColor="rgba(249,115,22,0.12)" />
                        <Stop offset="100%" stopColor="transparent" />
                    </RadialGradient>
                </Defs>
                <Rect width="600" height="600" fill="url(#gradA)" />
            </Svg>

            <Svg style={[styles.blob, { transform: [{ translateX: width - 200 }, { translateY: height - 300 }] }]} width={500} height={500} viewBox="0 0 500 500">
                <Defs>
                    <RadialGradient id="gradB" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
                        <Stop offset="0%" stopColor="rgba(234,179,8,0.10)" />
                        <Stop offset="100%" stopColor="transparent" />
                    </RadialGradient>
                </Defs>
                <Rect width="500" height="500" fill="url(#gradB)" />
            </Svg>

            <Svg style={[styles.blob, { transform: [{ translateX: width / 2 - 150 }, { translateY: height / 2 - 50 }] }]} width={400} height={400} viewBox="0 0 400 400">
                <Defs>
                    <RadialGradient id="gradC" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
                        <Stop offset="0%" stopColor="rgba(239,68,68,0.06)" />
                        <Stop offset="100%" stopColor="transparent" />
                    </RadialGradient>
                </Defs>
                <Rect width="400" height="400" fill="url(#gradC)" />
            </Svg>

            {/* Content Content on top */}
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Palette.canvas,
    },
    blob: {
        position: 'absolute',
        top: 0,
        left: 0,
    }
});
