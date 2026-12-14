/**
 * ProfileCover
 *
 * Profil sayfasının varsayılan kapak görseli: TeamLink lacivert zemin, logodaki
 * 4 renkli nokta (lacivert, mavi, turuncu, sarı) ve onları bağlayan çizgilerden
 * oluşan bir "ekip ağı" deseni. Yerel SVG — internetten görsel indirmez.
 */
import React, { useState } from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Rect, Stop, G } from 'react-native-svg';

const NAVY = '#1B3F73';
const BLUE = '#2A6296';
const ORANGE = '#E87A35';
const YELLOW = '#E0B43C';
const LINE = '#5F7FC5';

// Desen 400x160'lık bir tuvalde tanımlı; "slice" ile her genişlikte kenarlar kırpılarak doldurur
const NODES: Array<{ x: number; y: number; r: number; c: string }> = [
    { x: 40, y: 38, r: 7, c: BLUE },
    { x: 92, y: 96, r: 10, c: ORANGE },
    { x: 150, y: 46, r: 8, c: YELLOW },
    { x: 214, y: 112, r: 12, c: BLUE },
    { x: 262, y: 40, r: 9, c: ORANGE },
    { x: 318, y: 92, r: 8, c: YELLOW },
    { x: 372, y: 34, r: 11, c: BLUE },
    { x: 360, y: 134, r: 7, c: ORANGE },
    { x: 20, y: 128, r: 9, c: YELLOW },
];

const LINKS: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [1, 8], [2, 4], [3, 5],
];

interface ProfileCoverProps {
    height: number;
    style?: StyleProp<ViewStyle>;
}

export function ProfileCover({ height, style }: ProfileCoverProps) {
    const id = `tlCover${useStableId()}`;

    return (
        <View style={[{ width: '100%', height, backgroundColor: NAVY, overflow: 'hidden' }, style]}>
            <Svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice">
                <Defs>
                    <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
                        <Stop offset="0" stopColor="#0D1B3A" />
                        <Stop offset="0.55" stopColor={NAVY} />
                        <Stop offset="1" stopColor="#24346B" />
                    </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="400" height="160" fill={`url(#${id})`} />

                {/* Bağlantı çizgileri */}
                <G opacity={0.45}>
                    {LINKS.map(([a, b], i) => (
                        <Line
                            key={i}
                            x1={NODES[a].x}
                            y1={NODES[a].y}
                            x2={NODES[b].x}
                            y2={NODES[b].y}
                            stroke={LINE}
                            strokeWidth={2.5}
                            strokeLinecap="round"
                        />
                    ))}
                </G>

                {/* Noktalar: hafif hale + dolu çekirdek */}
                {NODES.map((n, i) => (
                    <G key={i}>
                        <Circle cx={n.x} cy={n.y} r={n.r * 2.1} fill={n.c} opacity={0.12} />
                        <Circle cx={n.x} cy={n.y} r={n.r} fill={n.c} opacity={0.9} />
                    </G>
                ))}

                {/* Alt kısmı koyulaştır: üstteki avatar ve yazılar okunaklı kalsın */}
                <Rect x="0" y="110" width="400" height="50" fill="#0A0E17" opacity={0.25} />
            </Svg>
        </View>
    );
}

let idCounter = 0;
/** SVG gradient/clip id'leri için bileşen başına sabit, benzersiz bir id. */
function useStableId() {
    const [id] = useState(() => `${(idCounter += 1)}`);
    return id;
}

export default ProfileCover;
