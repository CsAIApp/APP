import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
  BackHandler,
} from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  withTiming,
  Easing,
  runOnJS,
  useReducedMotion,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import { useDrawer } from '../../context';
import { TeamLinkLogo } from './TeamLinkLogo';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';
import { useTour } from '@/context/TourContext';

interface CustomDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelectItem?: (title: string) => void;
}

interface MenuItemConfig {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const MENU_ITEMS: MenuItemConfig[] = [
  { title: 'Turu tekrar başlat', icon: 'sparkles-outline' },
  { title: 'Ayarlar', icon: 'settings-outline' },
  { title: 'Yardım Merkezi', icon: 'help-circle-outline' },
  { title: 'Topluluk Kuralları', icon: 'people-outline' },
  { title: 'Bildirim Tercihleri', icon: 'notifications-outline' },
  { title: 'Gizlilik', icon: 'lock-closed-outline' },
];

export const CustomDrawer: React.FC<CustomDrawerProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose,
  onSelectItem,
}) => {
    const styles = useStyles();
  const { width: windowWidth } = useWindowDimensions();
  const drawerWidth = Math.round(windowWidth * 0.78);
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const tour = useTour();

  // Compact height: covers only the logo header + the block items (does NOT cover the full left side).
  // 412 was measured for 5 items; each extra item adds one row (~buttonPrimary + divider).
  const panelHeight = insets.top + 412 + Math.max(0, MENU_ITEMS.length - 5) * (Sizing.buttonPrimary + 1);

  const {
    isOpen: ctxIsOpen,
    progress,
    closeDrawer: ctxCloseDrawer,
    syncOpenState,
  } = useDrawer();

  const actualIsOpen = propIsOpen !== undefined ? propIsOpen : ctxIsOpen;

  const handleClose = () => {
    ctxCloseDrawer();
    if (propOnClose) propOnClose();
  };

  useEffect(() => {
    if (propIsOpen === undefined) return;
    const target = propIsOpen ? 1 : 0;
    if (reducedMotion) {
      progress.value = target;
    } else {
      progress.value = withTiming(target, {
        duration: 400,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [propIsOpen, progress, reducedMotion]);

  useEffect(() => {
    if (!actualIsOpen) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      handleClose();
      return true;
    });
    return () => sub.remove();
  }, [actualIsOpen]);

  const panGesture = Gesture.Pan()
    .activeOffsetY([-8, 8])
    .onUpdate((e) => {
      'worklet';
      const delta = e.translationY / panelHeight;
      const nextVal = Math.max(0, Math.min(1, 1 + delta));
      progress.value = nextVal;
    })
    .onEnd((e) => {
      'worklet';
      const shouldClose = e.velocityY < -300 || progress.value < 0.68;
      const target: 0 | 1 = shouldClose ? 0 : 1;
      if (reducedMotion) {
        progress.value = target;
      } else {
        progress.value = withTiming(target, {
          duration: 380,
          easing: Easing.out(Easing.cubic),
        });
      }
      if (shouldClose) {
        runOnJS(syncOpenState)(false);
        if (propOnClose) {
          runOnJS(propOnClose)();
        }
      } else {
        runOnJS(syncOpenState)(true);
      }
    });

  const rootOverlayStyle = useAnimatedStyle(() => {
    return {
      pointerEvents: progress.value > 0.01 ? 'auto' : 'none',
    };
  });

  const scrimStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    };
  });

  const curtainOuterStyle = useAnimatedStyle(() => {
    const visibleHeight = interpolate(
      progress.value,
      [0, 1],
      [0, panelHeight],
      Extrapolation.CLAMP
    );
    return {
      width: drawerWidth,
      height: visibleHeight,
    };
  });

  const curtainInnerStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      progress.value,
      [0, 1],
      [-48, 0],
      Extrapolation.CLAMP
    );
    return {
      width: drawerWidth,
      height: panelHeight,
      transform: [{ translateY }],
    };
  });

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.rootOverlay, rootOverlayStyle]}
      accessibilityViewIsModal={actualIsOpen}
      importantForAccessibility={actualIsOpen ? 'yes' : 'no-hide-descendants'}
    >
      <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, scrimStyle]}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={handleClose}
          accessibilityRole="button"
          accessibilityLabel="Menüyü kapat"
        />
      </Animated.View>

      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.curtainOuter, curtainOuterStyle]}>
          <Animated.View
            style={[
              styles.curtainInner,
              {
                paddingTop: insets.top + Spacing.lg,
                paddingBottom: Spacing.screenPadding,
              },
              curtainInnerStyle,
            ]}
          >
            <View style={styles.header}>
              <TeamLinkLogo
                progress={progress}
                onPress={handleClose}
                expanded={actualIsOpen}
                variant="drawer"
                showSubtitle
              />
            </View>

            <View style={styles.headerDivider} />

            <View style={styles.menuBlocksWrapper} accessibilityRole="menu">
              {MENU_ITEMS.map((item, idx) => (
                <StaggeredDrawerBlockItem
                  key={item.title}
                  index={idx}
                  isLast={idx === MENU_ITEMS.length - 1}
                  title={item.title}
                  icon={item.icon}
                  progress={progress}
                  onPress={() => {
                    handleClose();
                    if (item.title === 'Turu tekrar başlat') {
                      tour.requestStart();
                      return;
                    }
                    if (onSelectItem) onSelectItem(item.title);
                  }}
                />
              ))}
            </View>
          </Animated.View>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
};

interface StaggeredDrawerBlockItemProps {
  index: number;
  isLast: boolean;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  progress: SharedValue<number>;
  onPress: () => void;
}

const StaggeredDrawerBlockItem: React.FC<StaggeredDrawerBlockItemProps> = ({
  index,
  isLast,
  title,
  icon,
  progress,
  onPress,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
  const [isPressed, setIsPressed] = useState(false);

  const startProgress = 0.14 + index * 0.1;
  const endProgress = Math.min(1, startProgress + 0.34);

  const itemAnimStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [startProgress, endProgress],
      [0, 1],
      Extrapolation.CLAMP
    );
    const translateY = interpolate(
      progress.value,
      [startProgress, endProgress],
      [-12, 0],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  return (
    <Animated.View style={itemAnimStyle}>
      <Pressable
        onPress={onPress}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        accessibilityRole="menuitem"
        accessibilityLabel={title}
        style={[styles.blockItem, isPressed && styles.blockItemActive]}
      >
        <View style={[styles.iconBadge, isPressed && styles.iconBadgeActive]}>
          <Ionicons
            name={icon}
            size={Sizing.iconMd}
            color={
              isPressed ? tokens.brand.orange : tokens.text.primary
            }
          />
        </View>

        <Text
          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
          style={[
            styles.itemText,
            {
              color: isPressed
                ? tokens.brand.orange
                : tokens.text.primary,
            },
          ]}
        >
          {title}
        </Text>

        <Ionicons
          name="chevron-forward"
          size={Sizing.iconSm}
          color={
            isPressed ? tokens.brand.orange : tokens.text.tertiary
          }
        />
      </Pressable>

      {!isLast && <View style={styles.itemDivider} />}
    </Animated.View>
  );
};

const useStyles = makeStyles((tokens) => ({
  rootOverlay: {
    zIndex: 1000,
    elevation: 1000,
  },
  scrim: {
    backgroundColor: tokens.bg.scrim,
  },
  curtainOuter: {
    position: 'absolute',
    top: 0,
    left: 0,
    overflow: 'hidden',
    backgroundColor: tokens.bg.base,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: tokens.border.strong,
    borderBottomRightRadius: Radius.lg,
    borderBottomLeftRadius: Radius.lg,
  },
  curtainInner: {
    paddingHorizontal: Spacing.screenPadding,
    backgroundColor: tokens.bg.base,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  headerDivider: {
    height: 1,
    backgroundColor: tokens.border.subtle,
    marginBottom: Spacing.md,
  },
  menuBlocksWrapper: {
    backgroundColor: tokens.bg.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: tokens.border.subtle,
    overflow: 'hidden',
  },
  blockItem: {
    minHeight: Sizing.buttonPrimary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    backgroundColor: tokens.bg.surface,
  },
  blockItemActive: {
    backgroundColor: tokens.brand.orangeMuted,
  },
  iconBadge: {
    width: Sizing.avatarSm,
    height: Sizing.avatarSm,
    borderRadius: Radius.sm,
    backgroundColor: tokens.bg.base,
    borderWidth: 1,
    borderColor: tokens.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  iconBadgeActive: {
    borderColor: tokens.brand.orange,
    backgroundColor: tokens.brand.orangeMuted,
  },
  itemText: {
    flex: 1,
    ...Typography.bodyStrong,
  },
  itemDivider: {
    height: 1,
    backgroundColor: tokens.border.subtle,
    marginHorizontal: Spacing.md,
  },
}));

export default CustomDrawer;
