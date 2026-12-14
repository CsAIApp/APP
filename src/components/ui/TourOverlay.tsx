/**
 * TourOverlay
 *
 * Rehber turunu çizer: kararmış ekran + hedefin etrafında açık "spot ışığı",
 * dokunulacak yerde yanıp sönen beyaz yarı saydam daire, oklu anlatım kutusu,
 * adım sayacı (2/6) ve "Geç" / "İleri" butonları.
 * Ana sekmelerin üstünde, tam ekran olarak render edilir.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Animated,
    Easing,
    Platform,
    Pressable,
    Text,
    View,
    useWindowDimensions,
    AccessibilityInfo,
} from 'react-native';
import { TOUR_STEPS, useTour } from '@/context/TourContext';
import { Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';

type Rect = { x: number; y: number; width: number; height: number };

const SPOT_PADDING = 8;
const DIM = 'rgba(5, 8, 16, 0.72)';
const TOOLTIP_WIDTH = 300;
const ARROW = 10;
const useNativeDriver = Platform.OS !== 'web';

export function TourOverlay() {
    const styles = useStyles();
    const tour = useTour();
    const { width: winW, height: winH } = useWindowDimensions();
    const [rect, setRect] = useState<Rect | null>(null);
    const [reduceMotion, setReduceMotion] = useState(false);
    const rootRef = useRef<View>(null);
    const pulse = useRef(new Animated.Value(0)).current;

    const step = TOUR_STEPS[tour.stepIndex];

    useEffect(() => {
        AccessibilityInfo.isReduceMotionEnabled?.()
            .then(setReduceMotion)
            .catch(() => {});
    }, []);

    // Bekleyen başlatma isteği: ekran yerleşsin, Keşfet'e geç, turu aç
    useEffect(() => {
        if (!tour.pending || tour.active) return;
        tour.navigate('Explore');
        const t = setTimeout(() => tour.begin(), 700);
        return () => clearTimeout(t);
    }, [tour.pending, tour.active, tour.navigate, tour.begin]);

    // Hedefin ekrandaki yerini ölç (overlay'in kendi konumuna göre)
    const measure = useCallback(() => {
        if (!tour.active || !step) return;
        const target = tour.getTarget(step.target);
        const root = rootRef.current;
        if (!target || !root) {
            setRect(null);
            return;
        }
        root.measureInWindow((rx, ry) => {
            target.measureInWindow((x, y, width, height) => {
                if (!width || !height) {
                    setRect(null);
                    return;
                }
                setRect({ x: x - rx, y: y - ry, width, height });
            });
        });
    }, [tour.active, step, tour.getTarget]);

    useEffect(() => {
        if (!tour.active || !step) return;
        setRect(null);
        if (step.tab) tour.navigate(step.tab);
        // Sekme değişimi / yerleşim için kısa bekleme, sonra ölç
        const t1 = setTimeout(measure, 120);
        const t2 = setTimeout(measure, 450);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, [tour.active, tour.stepIndex, winW, winH, measure, step, tour.navigate]);

    // Hedef bulunamazsa (ör. liste boş) adımı atla
    useEffect(() => {
        if (!tour.active || rect) return;
        const t = setTimeout(() => {
            const target = step && tour.getTarget(step.target);
            if (!target) tour.next();
        }, 1500);
        return () => clearTimeout(t);
    }, [tour.active, rect, step, tour.getTarget, tour.next]);

    // Yanıp sönen daire
    useEffect(() => {
        if (!tour.active || reduceMotion) {
            pulse.setValue(0.5);
            return;
        }
        const loop = Animated.loop(
            Animated.timing(pulse, {
                toValue: 1,
                duration: 1400,
                easing: Easing.out(Easing.ease),
                useNativeDriver,
            }),
        );
        pulse.setValue(0);
        loop.start();
        return () => loop.stop();
    }, [tour.active, reduceMotion, pulse]);

    if (!tour.active || !step) return null;

    const total = TOUR_STEPS.length;
    const isLast = tour.stepIndex === total - 1;

    // Spot ışığı alanı
    const spot = rect
        ? {
              x: Math.max(0, rect.x - SPOT_PADDING),
              y: Math.max(0, rect.y - SPOT_PADDING),
              w: Math.min(winW, rect.width + SPOT_PADDING * 2),
              h: rect.height + SPOT_PADDING * 2,
          }
        : null;

    // Anlatım kutusu: hedef ekranın alt yarısındaysa üstünde, değilse altında
    const tooltipW = Math.min(TOOLTIP_WIDTH, winW - 32);
    const centerX = spot ? spot.x + spot.w / 2 : winW / 2;
    const below = spot ? spot.y + spot.h / 2 < winH / 2 : true;
    const tooltipLeft = Math.min(Math.max(16, centerX - tooltipW / 2), winW - tooltipW - 16);
    const arrowLeft = Math.min(Math.max(16, centerX - tooltipLeft - ARROW), tooltipW - 16 - ARROW * 2);
    const tooltipPos = spot
        ? below
            ? { top: spot.y + spot.h + ARROW + 6 }
            : { bottom: winH - spot.y + ARROW + 6 }
        : { top: winH / 2 - 80 };

    // Dokunma noktası: hedefin ortası
    const dotSize = spot ? Math.min(56, Math.max(36, Math.min(spot.w, spot.h) * 0.7)) : 0;
    const pulseScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1.6] });
    const pulseOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] });

    return (
        <View ref={rootRef} style={styles.root} pointerEvents="box-none" collapsable={false}>
            {/* Kararmış ekran: spot ışığının çevresindeki 4 parça */}
            {spot ? (
                <>
                    <Pressable style={[styles.dim, { top: 0, left: 0, right: 0, height: spot.y }]} onPress={() => {}} />
                    <Pressable
                        style={[styles.dim, { top: spot.y + spot.h, left: 0, right: 0, bottom: 0 }]}
                        onPress={() => {}}
                    />
                    <Pressable style={[styles.dim, { top: spot.y, left: 0, width: spot.x, height: spot.h }]} onPress={() => {}} />
                    <Pressable
                        style={[styles.dim, { top: spot.y, left: spot.x + spot.w, right: 0, height: spot.h }]}
                        onPress={() => {}}
                    />
                    {/* Spot ışığı çerçevesi: dokununca sonraki adıma geçer */}
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`${step.title}. Sonraki adım`}
                        onPress={tour.next}
                        style={[styles.spot, { top: spot.y, left: spot.x, width: spot.w, height: spot.h }]}
                    />
                    {/* Dokunulacak yer: yanıp sönen beyaz daire */}
                    <View
                        pointerEvents="none"
                        style={{
                            position: 'absolute',
                            left: spot.x + spot.w / 2 - dotSize / 2,
                            top: spot.y + spot.h / 2 - dotSize / 2,
                            width: dotSize,
                            height: dotSize,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Animated.View
                            style={[
                                styles.pulseRing,
                                {
                                    width: dotSize,
                                    height: dotSize,
                                    borderRadius: dotSize / 2,
                                    opacity: reduceMotion ? 0.3 : pulseOpacity,
                                    transform: [{ scale: reduceMotion ? 1 : pulseScale }],
                                },
                            ]}
                        />
                        <View
                            style={[
                                styles.pulseCore,
                                { width: dotSize * 0.42, height: dotSize * 0.42, borderRadius: dotSize * 0.21 },
                            ]}
                        />
                    </View>
                </>
            ) : (
                <View style={[styles.dim, { top: 0, left: 0, right: 0, bottom: 0 }]} />
            )}

            {/* Anlatım kutusu + ok */}
            <View
                style={[styles.tooltip, { width: tooltipW, left: tooltipLeft }, tooltipPos]}
                accessibilityLiveRegion="polite"
            >
                {spot && (
                    <View
                        style={[
                            styles.arrow,
                            { left: arrowLeft },
                            below ? styles.arrowUp : styles.arrowDown,
                        ]}
                    />
                )}
                <Text style={styles.counter}>
                    {tour.stepIndex + 1}/{total}
                </Text>
                <Text style={styles.title}>{step.title}</Text>
                <Text style={styles.text}>{step.text}</Text>
                <View style={styles.actions}>
                    <Pressable
                        onPress={tour.finish}
                        accessibilityRole="button"
                        hitSlop={8}
                        style={styles.skipBtn}
                        testID="tour-skip"
                    >
                        <Text style={styles.skipText}>Geç</Text>
                    </Pressable>
                    <Pressable
                        onPress={tour.next}
                        accessibilityRole="button"
                        style={styles.nextBtn}
                        testID="tour-next"
                    >
                        <Text style={styles.nextText}>{isLast ? 'Başla' : 'İleri'}</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const TOOLTIP_BG = '#F7F9FC';

const useStyles = makeStyles((tokens) => ({
    root: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        elevation: 1000,
    },
    dim: {
        position: 'absolute',
        backgroundColor: DIM,
    },
    spot: {
        position: 'absolute',
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.55)',
    },
    pulseRing: {
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
    },
    pulseCore: {
        backgroundColor: 'rgba(255, 255, 255, 0.35)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.7)',
    },
    tooltip: {
        position: 'absolute',
        backgroundColor: TOOLTIP_BG,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 18,
        elevation: 12,
    },
    arrow: {
        position: 'absolute',
        width: 0,
        height: 0,
        borderLeftWidth: ARROW,
        borderRightWidth: ARROW,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
    },
    arrowUp: {
        top: -ARROW,
        borderBottomWidth: ARROW,
        borderBottomColor: TOOLTIP_BG,
    },
    arrowDown: {
        bottom: -ARROW,
        borderTopWidth: ARROW,
        borderTopColor: TOOLTIP_BG,
    },
    counter: {
        ...Typography.caption,
        color: tokens.brand.orangeDeep,
        marginBottom: 2,
    },
    title: {
        ...Typography.bodyStrong,
        color: '#010028',
        marginBottom: 4,
    },
    text: {
        ...Typography.label,
        color: '#334155',
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    skipBtn: {
        paddingVertical: 8,
        paddingHorizontal: 4,
        minHeight: 44,
        justifyContent: 'center',
    },
    skipText: {
        ...Typography.label,
        color: '#64748B',
    },
    nextBtn: {
        backgroundColor: tokens.brand.orange,
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 20,
        minHeight: 44,
        justifyContent: 'center',
    },
    nextText: {
        ...Typography.label,
        color: tokens.text.onAccent,
        fontWeight: '700',
    },
}));

export default TourOverlay;
