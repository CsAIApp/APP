/**
 * DefaultAvatar
 *
 * Fotoğrafı olmayan her kullanıcı için varsayılan profil görseli:
 * TeamLink renklerinde yuvarlak zemin üzerinde baş + omuz/gövde silüeti.
 * Yerel SVG — internetten görsel indirmez.
 */
import React, { useState } from 'react';
import Svg, { Circle, ClipPath, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface DefaultAvatarProps {
    size: number;
}

export function DefaultAvatar({ size }: DefaultAvatarProps) {
    // Aynı ekranda birden fazla avatar olduğunda gradient/clip id'leri çakışmasın
    const rawId = useStableId();
    const bgId = `tlAvatarBg${rawId}`;
    const clipId = `tlAvatarClip${rawId}`;

    return (
        <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityRole="image" accessibilityLabel="Profil görseli">
            <Defs>
                <LinearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#2A6296" />
                    <Stop offset="1" stopColor="#1B3F73" />
                </LinearGradient>
                <ClipPath id={clipId}>
                    <Circle cx="50" cy="50" r="50" />
                </ClipPath>
            </Defs>
            <Circle cx="50" cy="50" r="50" fill={`url(#${bgId})`} />
            {/* Baş */}
            <Circle cx="50" cy="39" r="17" fill="#E8ECF4" fillOpacity={0.92} />
            {/* Omuzlar / gövde (dairenin dışına taşan kısım kırpılır) */}
            <Path
                d="M14 100 C14 76 30 63 50 63 C70 63 86 76 86 100 Z"
                fill="#E8ECF4"
                fillOpacity={0.92}
                clipPath={`url(#${clipId})`}
            />
        </Svg>
    );
}

let idCounter = 0;
/** SVG gradient/clip id'leri için bileşen başına sabit, benzersiz bir id. */
function useStableId() {
    const [id] = useState(() => `${(idCounter += 1)}`);
    return id;
}

export default DefaultAvatar;
