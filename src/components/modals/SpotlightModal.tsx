import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Modal, Dimensions, Animated, Easing } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';

const { width } = Dimensions.get('window');

interface SpotlightModalProps {
    visible: boolean;
    type: 'success' | 'published';
    onClose: () => void;
}

export function SpotlightModal({ visible, type, onClose }: SpotlightModalProps) {
    const styles = useStyles();
    const [scale] = useState(new Animated.Value(0.8));
    const [opacity] = useState(new Animated.Value(0));
    const [glowOpacity] = useState(new Animated.Value(0));
    
    useEffect(() => {
        if (visible) {
            // Animasyonu başlat
            Animated.parallel([
                Animated.spring(scale, {
                    toValue: 1,
                    friction: 8,
                    tension: 40,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 400,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(glowOpacity, {
                    toValue: 0.6,
                    duration: 1000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                })
            ]).start();

            // Pulse animasyonu
            Animated.loop(
                Animated.sequence([
                    Animated.timing(glowOpacity, {
                        toValue: 0.8,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(glowOpacity, {
                        toValue: 0.4,
                        duration: 1000,
                        useNativeDriver: true,
                    })
                ])
            ).start();

            // 3 saniye sonra kapat
            const timer = setTimeout(() => {
                Animated.parallel([
                    Animated.timing(scale, {
                        toValue: 0.9,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacity, {
                        toValue: 0,
                        duration: 300,
                        useNativeDriver: true,
                    })
                ]).start(() => {
                    onClose();
                });
            }, 3000);

            return () => clearTimeout(timer);
        } else {
            scale.setValue(0.8);
            opacity.setValue(0);
            glowOpacity.setValue(0);
        }
    }, [visible, scale, opacity, glowOpacity, onClose]);

    if (!visible) return null;

    const isSuccess = type === 'success';
    const mainColor = isSuccess ? '#10B981' : '#8B5CF6';
    const glowColor = isSuccess ? 'rgba(16, 185, 129, 0.4)' : 'rgba(139, 92, 246, 0.4)';
    const message = isSuccess ? 'Başvurunuz\nTamamlandı' : 'Projeniz\nYayınlandı';
    const iconName = isSuccess ? 'checkmark-circle' : 'planet';

    return (
        <Modal visible={visible} transparent animationType="none">
            <View style={styles.container}>
                <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.6)' }]} />
                <View style={styles.content}>
                    <Animated.View 
                        style={[
                            styles.glowBackground,
                            { 
                                backgroundColor: glowColor,
                                opacity: glowOpacity,
                                transform: [{ scale: Animated.multiply(scale, new Animated.Value(1.2)) }] 
                            }
                        ]} 
                    />
                    <Animated.View 
                        style={[
                            styles.card, 
                            { 
                                transform: [{ scale }], 
                                opacity 
                            }
                        ]}
                    >
                        <LinearGradient
                            colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.02)']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.cardGradient}
                        >
                            <View style={[styles.iconContainer, { shadowColor: mainColor }]}>
                                <Ionicons name={iconName} size={48} color={mainColor} />
                            </View>
                            <Text style={styles.messageText}>
                                {message}
                            </Text>
                        </LinearGradient>
                    </Animated.View>
                </View>
            </View>
        </Modal>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    glowBackground: {
        position: 'absolute',
        width: width * 0.8,
        height: width * 0.8,
        borderRadius: width * 0.4,
    },
    card: {
        width: width * 0.7,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        backgroundColor: 'rgba(20, 20, 25, 0.6)',
    },
    cardGradient: {
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
        elevation: 10,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    messageText: {
        ...Typography.headline,
        color: tokens.text.onMedia,
        textAlign: 'center',
    }
}));
