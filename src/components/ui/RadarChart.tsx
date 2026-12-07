import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText, Defs, RadialGradient as SvgRadialGradient, Stop } from 'react-native-svg';
import { Palette, getColors } from '../../theme';
import { useTheme } from '../../context';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface Props {
    stats: [number, number, number, number, number]; // 0-100 values
    size?: number;
    labels?: string[];
}

const DEFAULT_LABELS = ['Teknik', 'Tasarım', 'Pazarlama', 'İletişim', 'Liderlik'];

export const RadarChart = ({ stats, size = 280, labels = DEFAULT_LABELS }: Props) => {
    const tokens = useTokens();
    const styles = useStyles();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const center = size / 2;
    const radius = size * 0.28; // 28% of container size to leave space for labels
    const angleStep = (Math.PI * 2) / 5;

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

    // Calculate points for data polygon
    const getDataPoints = () => {
        let points = '';
        for (let i = 0; i < 5; i++) {
            const scale = stats[i] / 100;
            const x = center + radius * scale * Math.cos(i * angleStep - Math.PI / 2);
            const y = center + radius * scale * Math.sin(i * angleStep - Math.PI / 2);
            points += `${x},${y} `;
        }
        return points.trim();
    };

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

                {/* Static Background instead of Animated Pulsing */}
                <Circle 
                    cx={center} 
                    cy={center} 
                    r={radius * 1.2} 
                    fill="url(#pulseGrad)" 
                    opacity={0.5} 
                />

                {/* Grid Background */}
                {[0.2, 0.4, 0.6, 0.8, 1.0].map((scale, i) => (
                    <Polygon 
                        key={`grid-${i}`} 
                        points={getGridPoints(scale)} 
                        fill="none" 
                        stroke={tokens.border.subtle} 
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
                            stroke={tokens.border.subtle} 
                            strokeWidth="1" 
                        />
                    );
                })}

                {/* Data Polygon */}
                <Polygon 
                    points={getDataPoints()} 
                    fill="url(#polyGrad)"
                    stroke={tokens.brand.orange}
                    strokeWidth="2"
                    strokeLinejoin="round"
                />

                {/* Data Polygon Points */}
                {[0, 1, 2, 3, 4].map((i) => {
                    const scale = stats[i] / 100;
                    const x = center + radius * scale * Math.cos(i * angleStep - Math.PI / 2);
                    const y = center + radius * scale * Math.sin(i * angleStep - Math.PI / 2);
                    return (
                        <Circle 
                            key={`point-${i}`} 
                            cx={x} 
                            cy={y} 
                            r="4" 
                            fill={tokens.bg.surface} 
                            stroke={tokens.brand.orange} 
                            strokeWidth="2" 
                        />
                    );
                })}

                {/* Labels */}
                {[0, 1, 2, 3, 4].map((i) => {
                    const x = center + (radius * 1.3) * Math.cos(i * angleStep - Math.PI / 2);
                    const y = center + (radius * 1.3) * Math.sin(i * angleStep - Math.PI / 2);
                    
                    // Simple text alignment
                    let anchor = "middle";
                    if (i === 1 || i === 2) anchor = "start";
                    if (i === 3 || i === 4) anchor = "end";

                    // Prevent long labels from breaking layout by abbreviating or breaking
                    let labelText = labels[i] || '';
                    if (labelText.length > 15) {
                        labelText = labelText.substring(0, 12) + '...';
                    }

                    return (
                        <SvgText
                            key={`label-${i}`}
                            x={x}
                            y={y + 4} // slight vertical adjust
                            fill={themeColors.text.primary}
                            fontSize="11"
                            fontFamily="DMSans-Medium"
                            textAnchor={anchor as any}
                        >
                            {labelText}
                        </SvgText>
                    );
                })}
            </Svg>
        </View>
    );
};

const useStyles = makeStyles((tokens) => ({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    }
}));
