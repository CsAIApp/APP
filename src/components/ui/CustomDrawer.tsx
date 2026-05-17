import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { 
    useAnimatedStyle, 
    withTiming, 
    Easing 
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Palette, Typography } from '@/theme';
import { BrandLogo } from './BrandLogo';

const { width, height } = Dimensions.get('window');
const DRAWER_WIDTH = 260;

interface CustomDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CustomDrawer = ({ isOpen, onClose }: CustomDrawerProps) => {
    
    // transform: translateX(-100%) -> 0
    const drawerStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateX: withTiming(isOpen ? 0 : -DRAWER_WIDTH, {
                    duration: 350,
                    easing: Easing.bezier(0.25, 0.46, 0.45, 0.94) // Exact spec
                }) }
            ],
            opacity: withTiming(isOpen ? 1 : 0, { duration: 250 })
        };
    });

    const backdropStyle = useAnimatedStyle(() => {
        return {
            opacity: withTiming(isOpen ? 1 : 0, { duration: 300 }),
            pointerEvents: isOpen ? 'auto' : 'none'
        };
    });

    const menuItems = [
        { title: 'Ayarlar', icon: 'settings-outline' },
        { title: 'Yardım Merkezi', icon: 'help-circle-outline' },
        { title: 'Topluluk Kuralları', icon: 'people-outline' },
        { title: 'Bildirim Tercihleri', icon: 'notifications-outline' },
        { title: 'Gizlilik', icon: 'lock-closed-outline' },
    ];

    return (
        <View style={[StyleSheet.absoluteFill, { pointerEvents: isOpen ? 'auto' : 'none', zIndex: 1000 }]}>
            {/* Backdrop / Overlay */}
            <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
                <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={onClose}>
                    <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.overlay }]} />
                </TouchableOpacity>
            </Animated.View>

            {/* Drawer Surface */}
            <Animated.View style={[styles.drawerContent, drawerStyle]}>
                <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
                
                <View style={styles.contentPadded}>
                    <View style={styles.header}>
                        <BrandLogo size="md" showText={false} />
                        <Text style={styles.brandTitle}>TeamLink</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.menuContainer}>
                        {menuItems.map((item, idx) => (
                            <DrawerItem key={idx} title={item.title} icon={item.icon as any} />
                        ))}
                    </View>

                    <View style={{ flex: 1 }} />

                    <View style={[styles.divider, { backgroundColor: 'rgba(239,68,68,0.2)' }]} />
                    <DrawerItem title="Çıkış Yap" icon="log-out-outline" isDestructive />
                </View>
            </Animated.View>
        </View>
    );
};

const DrawerItem = ({ title, icon, isDestructive = false }: { title: string, icon: any, isDestructive?: boolean }) => {
    return (
        <TouchableOpacity activeOpacity={0.7} style={[styles.drawerItem, isDestructive && styles.drawerItemDestructive]}>
            <Ionicons name={icon} size={22} color={isDestructive ? Palette.red : Palette.textBody} style={{ marginRight: 12 }} />
            <Text style={[Typography.body, { color: isDestructive ? Palette.red : Palette.textBody, fontWeight: '600' }]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    drawerContent: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: DRAWER_WIDTH,
        backgroundColor: 'rgba(2,5,12,0.92)',
        borderRightWidth: 0.5,
        borderRightColor: 'rgba(249,115,22,0.2)',
        paddingTop: 60,
        paddingBottom: 40,
    },
    contentPadded: {
        flex: 1,
        paddingHorizontal: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    brandTitle: {
        ...Typography.h2,
        marginLeft: 12,
        color: Palette.orange,
        fontWeight: '800'
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(241,245,249,0.1)',
        marginBottom: 16,
    },
    menuContainer: {
        marginTop: 8,
    },
    drawerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginBottom: 4,
    },
    drawerItemDestructive: {
        marginTop: 16,
    }
});
