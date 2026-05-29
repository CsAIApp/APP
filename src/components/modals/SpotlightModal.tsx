import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Modal, Dimensions, Animated, Easing } from 'react-native';
import { BlurView } from 'expo-blur';
import { Typography } from '@/theme';

const { width, height } = Dimensions.get('window');

interface SpotlightModalProps {
    visible: boolean;
    type: 'success' | 'published';
    onClose: () => void;
}

export function SpotlightModal({ visible, type, onClose }: SpotlightModalProps) {
    const [scale] = useState(new Animated.Value(0.5));
    const [opacity] = useState(new Animated.Value(0));
    
    useEffect(() => {
        if (visible) {
            // Animasyonu başlat
            Animated.parallel([
                Animated.timing(scale, {
                    toValue: 1,
                    duration: 800,
                    easing: Easing.out(Easing.back(1.5)),
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                })
            ]).start();

            // 3 saniye sonra kapat
            const timer = setTimeout(() => {
                Animated.parallel([
                    Animated.timing(scale, {
                        toValue: 1.5,
                        duration: 400,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacity, {
                        toValue: 0,
                        duration: 400,
                        useNativeDriver: true,
                    })
                ]).start(() => {
                    onClose();
                });
            }, 3000);

            return () => clearTimeout(timer);
        } else {
            scale.setValue(0.5);
            opacity.setValue(0);
        }
    }, [visible, scale, opacity, onClose]);

    if (!visible) return null;

    const isSuccess = type === 'success';
    const mainColor = isSuccess ? '#22C55E' : '#A855F7';
    const message = isSuccess ? 'BAŞVURUNUZ\nTAMAMLANDI' : 'PROJENİZ\nYAYINLANDI';

    return (
        <Modal visible={visible} transparent animationType="none">
            <View style={styles.container}>
                <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
                <View style={styles.content}>
                    <Animated.View 
                        style={[
                            styles.spotlightWrapper, 
                            { 
                                transform: [{ scale }], 
                                opacity 
                            }
                        ]}
                    >
                        <View style={[styles.spotlightCore, { backgroundColor: mainColor, shadowColor: mainColor }]} />
                        <View style={[styles.spotlightRing1, { borderColor: mainColor }]} />
                        <View style={[styles.spotlightRing2, { borderColor: mainColor }]} />
                        
                        <Text style={[styles.messageText, { color: mainColor, textShadowColor: mainColor }]}>
                            {message}
                        </Text>
                    </Animated.View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    spotlightWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        width: width * 1.5,
        height: width * 1.5,
    },
    spotlightCore: {
        position: 'absolute',
        width: 150,
        height: 150,
        borderRadius: 75,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 100,
        elevation: 20,
        opacity: 0.8,
    },
    spotlightRing1: {
        position: 'absolute',
        width: 250,
        height: 250,
        borderRadius: 125,
        borderWidth: 2,
        opacity: 0.4,
    },
    spotlightRing2: {
        position: 'absolute',
        width: 350,
        height: 350,
        borderRadius: 175,
        borderWidth: 1,
        opacity: 0.2,
    },
    messageText: {
        fontFamily: 'Syne-Bold',
        fontSize: 32,
        textAlign: 'center',
        letterSpacing: 2,
        lineHeight: 40,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    }
});
