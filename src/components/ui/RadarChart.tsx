import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText, Defs, RadialGradient as SvgRadialGradient, Stop } from 'react-native-svg';
import Animated, { 
    useSharedValue, 
    useAnimatedProps, 
    withSpring, 
    withRepeat, 
    withTiming, 
    Easing 
} from 'react-native-reanimated';
import { Palette } from '../../theme';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
    stats: [number, number, number, number, number]; // 0-100 values for [Tech, Design, Marketing, Comm, Lead]
    size?: number;
}

const labels = ['Teknik', 'Tasarım', 'Pazarlama', 'İletişim', 'Liderlik'];

export const RadarChart = ({ stats, size = 280 }: Props) => {
    const center = size / 2;
    const radius = size * 0.35; // 35% of container size
    const angleStep = (Math.PI * 2) / 5;

    // Pulse animation
    const pulseValue = useSharedValue(0);

    // Enter animation values
    const animatedStats = [
        useSharedValue(0),
        useSharedValue(0),
        useSharedValue(0),
        useSharedValue(0),
        useSharedValue(0),
    ];

    useEffect(() => {
        // Continuous pulse rotation/glow
        pulseValue.value = withRepeat(
            withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
            -1,
            true
        );

        // Animate stats in
        stats.forEach((val, i) => {
            animatedStats[i].value = withSpring(val, { damping: 12, stiffness: 90 });
        });
    }, [stats]);

    const circleAnimatedProps = useAnimatedProps(() => {
        return {
            opacity: pulseValue.value
        };
    });

    // Calculate generic points for background grid
    const getGridPoints = (scale: number) => {
        let points = '';
        for (let i = 0; i < 5; i++) {
            const x = center + radius * scale * Math.cos(i * angleStep - Math.PI / 2);
            const y = center + radius * scale * Math.sin(i * angleStep - Math.PI / 2);
            points += `${x},${y} `;
        }
        return points.trim();
    };

    const animatedProps = useAnimatedProps(() => {
        let points = '';
        for (let i = 0; i < 5; i++) {
            const scale = animatedStats[i].value / 100;
            const x = center + radius * scale * Math.cos(i * angleStep - Math.PI / 2);
            const y = center + radius * scale * Math.sin(i * angleStep - Math.PI / 2);
            points += `${x},${y} `;
        }
        return { points: points.trim() };
    });

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Svg width={size} height={size}>
                <Defs>
                    <SvgRadialGradient id="pulseGrad" cx="50%" cy="50%" rx="50%" ry="50%">
                        <Stop offset="0%" stopColor="rgba(249,115,22,0.6)" />
                        <Stop offset="100%" stopColor="transparent" />
                    </SvgRadialGradient>
                    <SvgRadialGradient id="polyGrad" cx="50%" cy="50%" rx="50%" ry="50%">
                        <Stop offset="0%" stopColor="rgba(249,115,22,0.8)" />
                        <Stop offset="100%" stopColor="rgba(249,115,22,0.3)" />
                    </SvgRadialGradient>
                </Defs>

                {/* Animated Pulsing Background */}
                <AnimatedCircle 
                    cx={center} 
                    cy={center} 
                    r={radius * 1.2} 
                    fill="url(#pulseGrad)" 
                    animatedProps={circleAnimatedProps} 
                />

                {/* Grid Background */}
                {[0.2, 0.4, 0.6, 0.8, 1.0].map((scale, i) => (
                    <Polygon 
                        key={`grid-${i}`} 
                        points={getGridPoints(scale)} 
                        fill="none" 
                        stroke="rgba(241,245,249,0.1)" 
                        strokeWidth="1" 
                    />
                ))}

                {/* Axes */}
                {[0, 1, 2, 3, 4].map((i) => {
                    const x = center + radius * Math.cos(i * angleStep - Math.PI / 2);
                    const y = center + radius * Math.sin(i * angleStep - Math.PI / 2);
                    return (
                        <Line 
                            key={`axis-${i}`} 
                            x1={center} 
                            y1={center} 
                            x2={x} 
                            y2={y} 
                            stroke="rgba(241,245,249,0.1)" 
                            strokeWidth="1" 
                        />
                    );
                })}

                {/* Data Polygon */}
                <AnimatedPolygon 
                    animatedProps={animatedProps} 
                    fill="url(#polyGrad)"
                    stroke={Palette.orange}
                    strokeWidth="2"
                    strokeLinejoin="round"
                />

                {/* Labels */}
                {[0, 1, 2, 3, 4].map((i) => {
                    const labelRadius = radius * 1.35;
                    const x = center + labelRadius * Math.cos(i * angleStep - Math.PI / 2);
                    const y = center + labelRadius * Math.sin(i * angleStep - Math.PI / 2);
                    return (
                        <SvgText
                            key={`label-${i}`}
                            x={x}
                            y={y}
                            fill={Palette.textBodyMuted}
                            fontSize="10"
                            fontWeight="600"
                            textAnchor="middle"
                            alignmentBaseline="middle"
                        >
                            {labels[i]}
                        </SvgText>
                    );
                })}
            </Svg>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    }
});
