import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import { UserAvatar } from '../cards/UserAvatar';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

interface HeaderRightAction {
  icon: keyof typeof Ionicons.glyphMap | string;
  onPress: () => void;
}

interface HeaderProps {
  title?: string;
  titleComponent?: React.ReactNode;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  onBack?: () => void;
  showNotifications?: boolean;
  notificationCount?: number;
  onNotificationPress?: () => void;
  showMenu?: boolean;
  onMenuPress?: () => void;
  showProfile?: boolean;
  profileUri?: string;
  profileName?: string;
  onProfilePress?: () => void;
  rightContent?: React.ReactNode;
  rightActions?: HeaderRightAction[];
  transparent?: boolean;
  style?: ViewStyle;
  centerTitle?: boolean;
  testID?: string;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  titleComponent,
  subtitle,
  showBack = false,
  onBackPress,
  onBack,
  showNotifications = false,
  notificationCount = 0,
  onNotificationPress,
  showMenu = false,
  onMenuPress,
  showProfile = false,
  profileUri,
  profileName = 'Kullanıcı',
  onProfilePress,
  rightContent,
  rightActions,
  transparent = true,
  style,
  centerTitle = false,
  testID,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
  const insets = useSafeAreaInsets();
  const handleBack = onBackPress || onBack;

  return (
    <View
      testID={testID}
      style={[
        styles.outer,
        { paddingTop: insets.top },
        !transparent && styles.solidBg,
        style,
      ]}
    >
      <View style={styles.bar}>
        <View style={styles.leftSection}>
          {showBack && (
            <Pressable
              testID="header-back-button"
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="Geri dön"
              style={styles.iconButton}
            >
              <Ionicons
                name="chevron-back"
                size={Sizing.iconLg}
                color={tokens.text.primary}
              />
            </Pressable>
          )}

          {showMenu && (
            <Pressable
              testID="header-menu-button"
              onPress={onMenuPress}
              accessibilityRole="button"
              accessibilityLabel="Menüyü aç"
              style={styles.iconButton}
            >
              <Ionicons
                name="menu"
                size={Sizing.iconLg}
                color={tokens.text.primary}
              />
            </Pressable>
          )}

          {titleComponent ? (
            <View style={styles.leftTitleBlock}>{titleComponent}</View>
          ) : !centerTitle && title ? (
            <View style={styles.leftTitleBlock}>
              <Text
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                numberOfLines={1}
                style={styles.title}
              >
                {title}
              </Text>
              {subtitle ? (
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  numberOfLines={1}
                  style={styles.subtitle}
                >
                  {subtitle}
                </Text>
              ) : null}
            </View>
          ) : null}
        </View>

        {centerTitle && title ? (
          <View style={styles.centerSection}>
            <Text
              maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
              numberOfLines={1}
              style={styles.centerTitleText}
            >
              {title}
            </Text>
          </View>
        ) : (
          <View style={styles.spacer} />
        )}

        <View style={styles.rightSection}>
          {rightContent}

          {rightActions &&
            rightActions.map((act, idx) => (
              <Pressable
                key={idx}
                onPress={act.onPress}
                accessibilityRole="button"
                style={styles.iconButton}
              >
                <Ionicons
                  name={act.icon as keyof typeof Ionicons.glyphMap}
                  size={Sizing.iconMd}
                  color={tokens.text.primary}
                />
              </Pressable>
            ))}

          {showNotifications && (
            <Pressable
              testID="header-notifications-button"
              onPress={onNotificationPress}
              accessibilityRole="button"
              accessibilityLabel="Bildirimler"
              style={styles.iconButton}
            >
              <Ionicons
                name="notifications-outline"
                size={Sizing.iconMd}
                color={tokens.text.primary}
              />
              {notificationCount > 0 && <View style={styles.notificationDot} />}
            </Pressable>
          )}

          {showProfile && (
            <Pressable
              testID="header-profile-button"
              onPress={onProfilePress}
              accessibilityRole="button"
              accessibilityLabel="Profil"
              style={styles.profileButton}
            >
              <UserAvatar source={profileUri} name={profileName} size="md" />
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
};

const useStyles = makeStyles((tokens) => ({
  outer: {
    width: '100%',
    backgroundColor: 'transparent',
  },
  solidBg: {
    backgroundColor: tokens.bg.base,
    borderBottomWidth: 1,
    borderBottomColor: tokens.border.subtle,
  },
  bar: {
    minHeight: Sizing.headerHeight,
    paddingHorizontal: Spacing.screenPadding,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
  },
  leftTitleBlock: {
    marginLeft: Spacing.sm,
  },
  title: {
    ...Typography.title,
    color: tokens.text.primary,
  },
  subtitle: {
    ...Typography.caption,
    color: tokens.text.secondary,
    marginTop: Spacing.xs,
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.sm,
  },
  centerTitleText: {
    ...Typography.bodyStrong,
    color: tokens.text.primary,
    textAlign: 'center',
  },
  spacer: {
    flex: 1,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    gap: Spacing.xs,
  },
  iconButton: {
    width: Sizing.minTouchTarget,
    height: Sizing.minTouchTarget,
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -Spacing.sm,
    borderRadius: Sizing.minTouchTarget / 2,
  },
  notificationDot: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: tokens.brand.orange,
    borderWidth: 1.5,
    borderColor: tokens.bg.base,
  },
  profileButton: {
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
}));

export default Header;
