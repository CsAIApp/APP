import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { Spacing, Sizing } from '../theme';
import {
  TabTeamsIcon,
  TabChatIcon,
  TabProfileIcon,
} from '../components/icons/Icons';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';
import { useTour, useTourTarget } from '@/context/TourContext';
import type { TourTargetId } from '@/context/TourContext';

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const tokens = useTokens();
    const styles = useStyles();
  const insets = useSafeAreaInsets();
  const barHeight = 72 + insets.bottom;
  const tour = useTour();
  const createTarget = useTourTarget('tab-create');
  const teamsTarget = useTourTarget('tab-Teams');
  const messagesTarget = useTourTarget('tab-Messages');
  const profileTarget = useTourTarget('tab-Profile');
  const tabTargets: Record<string, (v: View | null) => void> = {
    Teams: teamsTarget,
    Messages: messagesTarget,
    Profile: profileTarget,
  };

  // Rehber turu adımlar arasında sekme değiştirebilsin
  useEffect(() => {
    tour.setNavigate((name) => navigation.navigate(name as never));
    return () => tour.setNavigate(null);
  }, [navigation, tour.setNavigate]);

  const renderTab = (route: any, originalIndex: number) => {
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

    const color = isFocused
      ? tokens.brand.orange
      : tokens.text.tertiary;

    const getIcon = () => {
      switch (route.name) {
        case 'Explore':
          return <Feather name="grid" size={Sizing.iconMd} color={color} />;
        case 'Teams':
          return <TabTeamsIcon color={color} />;
        case 'Messages':
          return <TabChatIcon color={color} />;
        case 'Profile':
          return <TabProfileIcon color={color} />;
        default:
          return <Feather name="grid" size={Sizing.iconMd} color={color} />;
      }
    };

    return (
      <TouchableOpacity
        key={route.key}
        ref={tabTargets[route.name] as any}
        activeOpacity={0.85}
        onPress={onPress}
        accessibilityRole="tab"
        accessibilityState={{ selected: isFocused }}
        style={styles.tabButton}
      >
        <View style={styles.iconContainer}>
          {getIcon()}
          {isFocused && <View style={styles.dot} />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          height: barHeight,
          backgroundColor: tokens.bg.base,
        },
      ]}
    >
      <View style={styles.borderTop} />

      <View style={[styles.content, { paddingBottom: insets.bottom }]}>
        {state.routes.slice(0, 2).map((route, index) => renderTab(route, index))}

        <TouchableOpacity
          ref={createTarget as any}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('CreateProject')}
          style={styles.createButtonWrapper}
          accessibilityRole="button"
          accessibilityLabel="Yeni proje oluştur"
        >
          <View style={styles.createButton}>
            <Ionicons
              name="add"
              size={28}
              color={tokens.text.onAccent}
            />
          </View>
        </TouchableOpacity>

        {state.routes
          .slice(2, 4)
          .map((route, index) => renderTab(route, index + 2))}
      </View>
    </View>
  );
}

const useStyles = makeStyles((tokens) => ({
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
    height: 1,
    backgroundColor: tokens.border.subtle,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabButton: {
    flex: 1,
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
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
    backgroundColor: tokens.brand.orange,
    position: 'absolute',
    bottom: -Spacing.sm,
  },
  createButtonWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateY: -Spacing.md }],
  },
  createButton: {
    width: Sizing.buttonPrimary,
    height: Sizing.buttonPrimary,
    borderRadius: Sizing.buttonPrimary / 2,
    backgroundColor: tokens.brand.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

export default CustomTabBar;
