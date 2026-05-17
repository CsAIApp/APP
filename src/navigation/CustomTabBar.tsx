import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import Animated, { useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tokens } from '@/theme';
import { 
    TabCompassIcon, 
    TabTeamsIcon, 
    TabChatIcon, 
    TabProfileIcon 
} from '@/components/icons/Icons';

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const insets = useSafeAreaInsets();
    const barHeight = 72 + insets.bottom;

    return (
        <View style={[styles.container, { height: barHeight }]}>
            <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
            <View style={styles.borderTop} />
            
            <View style={[styles.content, { paddingBottom: insets.bottom }]}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const label = options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined ? options.title : route.name;

                    const isFocused = state.index === index;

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

                    return (
                        <TabBarItem 
                            key={route.key}
                            route={route}
                            label={label as string}
                            isFocused={isFocused}
                            onPress={onPress}
                        />
                    );
                })}
            </View>
        </View>
    );
}

const TabBarItem = ({ route, label, isFocused, onPress }: { route: any, label: string, isFocused: boolean, onPress: () => void }) => {
    
    // Requested animation bezier: 200ms cubic-bezier(0.34,1.56,0.64,1)
    const bezierEasing = Easing.bezier(0.34, 1.56, 0.64, 1);
    
    const color = isFocused ? Tokens.accent.orange : 'rgba(241,245,249,0.40)';

    const getIcon = () => {
        switch (route.name) {
            case 'Explore': return <TabCompassIcon color={color} />;
            case 'Teams': return <TabTeamsIcon color={color} />;
            case 'Messages': return <TabChatIcon color={color} />;
            case 'Profile': return <TabProfileIcon color={color} />;
            default: return <TabCompassIcon color={color} />;
        }
    };

    // Requested animation: translateY(-2px) scale(1.1)
    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: withTiming(isFocused ? 1.1 : 1, { duration: 200, easing: bezierEasing }) },
                { translateY: withTiming(isFocused ? -2 : 0, { duration: 200, easing: bezierEasing }) }
            ],
            // Glow drop-shadow mapped to RN shadow props for SVG container
            ...(isFocused ? Tokens.shadow.glowOrange : {})
        };
    });

    const dotStyle = useAnimatedStyle(() => {
        return {
            opacity: withTiming(isFocused ? 1 : 0, { duration: 200 }),
            transform: [{ scale: withTiming(isFocused ? 1 : 0, { duration: 200, easing: bezierEasing }) }]
        };
    });

    return (
        <TouchableOpacity 
            activeOpacity={1} 
            onPress={onPress} 
            style={styles.tabButton}
        >
            <Animated.View style={[styles.iconContainer, animatedStyle]}>
                {getIcon()}
                
                {/* 4x4px Turuncu nokta */}
                <Animated.View style={[styles.dot, dotStyle]} />
            </Animated.View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Tokens.bg.overlay,
    },
    borderTop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 0.5,
        backgroundColor: Tokens.border.white,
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
    }
});
