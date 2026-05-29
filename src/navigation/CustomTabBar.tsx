import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Tokens, Colors, getColors } from '@/theme';
import { useTheme } from '@/context';
import { 
    TabCompassIcon, 
    TabTeamsIcon, 
    TabChatIcon, 
    TabProfileIcon 
} from '@/components/icons/Icons';

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const barHeight = 72 + insets.bottom;

    const renderTab = (route: any, originalIndex: number) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined ? options.title : route.name;

        const isFocused = state.index === originalIndex;

        const onPress = () => {
            const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
            }
        };

        const color = isFocused ? Tokens.accent.orange : themeColors.text.muted;

        const getIcon = () => {
            switch (route.name) {
                case 'Explore': return <TabCompassIcon color={color} />;
                case 'Teams': return <TabTeamsIcon color={color} />;
                case 'Messages': return <TabChatIcon color={color} />;
                case 'Profile': return <TabProfileIcon color={color} />;
                default: return <TabCompassIcon color={color} />;
            }
        };

        return (
            <TouchableOpacity 
                key={route.key}
                activeOpacity={1} 
                onPress={onPress} 
                style={styles.tabButton}
            >
                <View style={[styles.iconContainer, isFocused ? { transform: [{ scale: 1.1 }, { translateY: -2 }], ...Tokens.shadow.glowOrange } : {}]}>
                    {getIcon()}
                    {isFocused && <View style={styles.dot} />}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { height: barHeight, backgroundColor: themeColors.background.primary }]}>
            <BlurView intensity={isDarkMode ? 40 : 80} tint={isDarkMode ? "dark" : "light"} style={StyleSheet.absoluteFill} />
            <View style={[styles.borderTop, { backgroundColor: themeColors.glass.borderLight }]} />
            
            <View style={[styles.content, { paddingBottom: insets.bottom }]}>
                {state.routes.slice(0, 2).map((route, index) => renderTab(route, index))}
                
                <TouchableOpacity 
                    activeOpacity={0.8} 
                    onPress={() => navigation.navigate('CreateProject')} 
                    style={styles.createButtonWrapper}
                >
                    <LinearGradient colors={['#F97316', '#EA580C']} style={styles.createButton}>
                        <Ionicons name="add" size={28} color="#FFFFFF" />
                    </LinearGradient>
                </TouchableOpacity>

                {state.routes.slice(2, 4).map((route, index) => renderTab(route, index + 2))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    borderTop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 0.5,
    },
    content: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    tabButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: Tokens.accent.orange,
        position: 'absolute',
        bottom: -8, // Position dot below icon cleanly without taking layout space
    },
    createButtonWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        transform: [{ translateY: -12 }],
    },
    createButton: {
        width: 52,
        height: 52,
        borderRadius: 26,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#F97316',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    }
});
