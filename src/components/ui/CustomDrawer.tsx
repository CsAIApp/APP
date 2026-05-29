import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Palette, Typography } from '@/theme';
import { BrandLogo } from './BrandLogo';

const { width, height } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.75;

interface CustomDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CustomDrawer = ({ isOpen, onClose }: CustomDrawerProps) => {

    const menuItems = [
        { title: 'Ayarlar', icon: 'settings-outline' },
        { title: 'Yardım Merkezi', icon: 'help-circle-outline' },
        { title: 'Topluluk Kuralları', icon: 'people-outline' },
        { title: 'Bildirim Tercihleri', icon: 'notifications-outline' },
        { title: 'Gizlilik', icon: 'lock-closed-outline' },
    ];

    return (
        <View style={[StyleSheet.absoluteFill, { pointerEvents: isOpen ? 'auto' : 'none', zIndex: 1000 }]}>
            <View style={[StyleSheet.absoluteFill, { opacity: isOpen ? 1 : 0 }]}>
                <TouchableOpacity 
                    style={StyleSheet.absoluteFill} 
                    activeOpacity={1} 
                    onPress={onClose}
                >
                    <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.overlay }]} />
                </TouchableOpacity>
            </View>

            <View style={[styles.drawerContent, { transform: [{ translateX: isOpen ? 0 : -DRAWER_WIDTH }] }]}>
                <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
                
                <View style={styles.contentPadded}>
                    <View style={styles.header}>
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
            </View>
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
