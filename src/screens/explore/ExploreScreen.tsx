import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CustomDrawer, SkeletonCard, BrandLogo } from '@/components';
import { FeedCard, type FeedCardProps } from '@/components/cards/FeedCard';
import { Palette } from '@/theme';

// Mock Data
const mockProjects: FeedCardProps[] = [
    {
        id: '1',
        title: 'Cinematic AI Generator',
        description: 'Metinden film sahneleri üreten yapay zeka destekli video render motoru.',
        owner: 'Ahmet Yılmaz',
        postedAt: '2s önce',
        roles: [{ name: 'Arayüz Tasarımcısı', current: 1, total: 2 }, { name: 'Python Dev', current: 0, total: 3 }],
        onPress: () => {}
    },
    {
        id: '2',
        title: 'Neural Finance API',
        description: 'Gerçek zamanlı borsa analizi yapan düşük gecikmeli veri akışı platformu.',
        owner: 'Selin Demir',
        postedAt: '4s önce',
        roles: [{ name: 'Veri Bilimcisi', current: 2, total: 2 }, { name: 'DevOps', current: 0, total: 1 }],
        onPress: () => {}
    },
    {
        id: '3',
        title: 'Holographic Display UX',
        description: 'Yeni nesil gözlüksüz AR donanımları için kontrol ve yönetim arayüzü tasarımı.',
        owner: 'Can Sönmez',
        postedAt: '12s önce',
        roles: [{ name: 'React Native', current: 1, total: 2 }, { name: '3D Artist', current: 1, total: 3 }],
        onPress: () => {}
    }
];

export function ExploreScreen({ navigation }: any) {
    const insets = useSafeAreaInsets();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate network loading for 1.5s to show shimmering skeletons
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const renderHeader = () => (
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity onPress={() => setIsDrawerOpen(true)}>
                <View style={styles.avatarPlaceholder} />
            </TouchableOpacity>
            
            <View style={styles.logoCenter}>
                <BrandLogo size="md" showText={false} />
            </View>

            <TouchableOpacity style={styles.bellContainer}>
                <Ionicons name="notifications-outline" size={24} color={Palette.textBody} />
                <View style={styles.notificationGlow} />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            {renderHeader()}

            {isLoading ? (
                <View style={styles.feedScroll}>
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                </View>
            ) : (
                <FlatList 
                    data={mockProjects}
                    keyExtractor={item => item.id}
                    contentContainerStyle={[styles.feedScroll, { paddingBottom: 100 }]}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <FeedCard 
                            {...item} 
                            onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}
                        />
                    )}
                />
            )}

            <CustomDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Palette.canvas,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: 'rgba(241,245,249,0.05)',
    },
    avatarPlaceholder: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Palette.surface,
        borderWidth: 1,
        borderColor: 'rgba(241,245,249,0.1)',
    },
    logoCenter: {
        flex: 1,
        alignItems: 'center',
    },
    bellContainer: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notificationGlow: {
        position: 'absolute',
        top: 6,
        right: 6,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Palette.red,
        shadowColor: Palette.red,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 6,
        elevation: 4,
    },
    feedScroll: {
        padding: 20,
    }
});
