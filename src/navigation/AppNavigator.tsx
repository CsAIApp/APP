/**
 * AppNavigator
 * 
 * Ana navigasyon yapısı:
 * - Auth Stack: Onboarding, Login, Register
 * - Main Tab Navigator: Home, Explore, Notifications, Profile
 * - Modal Stack: Messages, Settings, Chat, ProjectDetail
 */

import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { View, Platform, StyleSheet } from 'react-native';

// Screens
import { OnboardingScreen } from '@/screens/auth/OnboardingScreen';
import { LoginOptionsScreen } from '@/screens/auth/LoginOptionsScreen';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { RegisterScreen } from '@/screens/auth/RegisterScreen';
import { HomeScreen } from '@/screens/home/HomeScreen';
import { ExploreScreen } from '@/screens/explore/ExploreScreen';
import { NotificationsScreen } from '@/screens/notifications/NotificationsScreen';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import { MessagesScreen } from '@/screens/messages/MessagesScreen';
import { ChatScreen } from '@/screens/messages/ChatScreen';
import { SettingsScreen } from '@/screens/settings/SettingsScreen';

import { Colors, ComponentSize, Typography } from '@/theme';

// Stack & Tab types
export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
    Messages: undefined;
    Chat: { conversationId: string; userName: string; userAvatar?: string; isOnline?: boolean };
    Settings: undefined;
    ProjectDetail: { projectId: string };
};

export type AuthStackParamList = {
    Onboarding: undefined;
    LoginOptions: undefined;
    Login: undefined;
    Register: undefined;
};

export type MainTabParamList = {
    Home: undefined;
    Explore: undefined;
    Notifications: undefined;
    Profile: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Auth Navigator
function AuthNavigator() {
    return (
        <AuthStack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}
        >
            <AuthStack.Screen name="Onboarding" component={OnboardingWrapper} />
            <AuthStack.Screen name="LoginOptions" component={LoginOptionsWrapper} />
            <AuthStack.Screen name="Login" component={LoginWrapper} />
            <AuthStack.Screen name="Register" component={RegisterWrapper} />
        </AuthStack.Navigator>
    );
}

// Main Tab Navigator
function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color }) => {
                    const icons: Record<string, { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }> = {
                        Home: { active: 'home', inactive: 'home-outline' },
                        Explore: { active: 'compass', inactive: 'compass-outline' },
                        Notifications: { active: 'notifications', inactive: 'notifications-outline' },
                        Profile: { active: 'person', inactive: 'person-outline' },
                    };
                    const icon = icons[route.name];
                    return (
                        <Ionicons
                            name={focused ? icon.active : icon.inactive}
                            size={24}
                            color={color}
                        />
                    );
                },
                tabBarActiveTintColor: Colors.powerOrange,
                tabBarInactiveTintColor: Colors.text.secondary,
                tabBarStyle: {
                    backgroundColor: Platform.OS === 'ios' ? 'transparent' : 'rgba(0, 43, 74, 0.98)',
                    borderTopColor: Colors.glass.border,
                    height: ComponentSize.tabBarHeight,
                    paddingTop: 8,
                    position: 'absolute',
                },
                tabBarBackground: () =>
                    Platform.OS === 'ios' ? (
                        <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />
                    ) : null,
                tabBarLabelStyle: {
                    ...Typography.tabLabel,
                    marginBottom: 8,
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeWrapper} options={{ tabBarLabel: 'Ana Sayfa' }} />
            <Tab.Screen name="Explore" component={ExploreWrapper} options={{ tabBarLabel: 'Keşfet' }} />
            <Tab.Screen name="Notifications" component={NotificationsWrapper} options={{ tabBarLabel: 'Bildirimler' }} />
            <Tab.Screen name="Profile" component={ProfileWrapper} options={{ tabBarLabel: 'Profil' }} />
        </Tab.Navigator>
    );
}

// Screen Wrappers with navigation
function OnboardingWrapper({ navigation }: any) {
    return (
        <OnboardingScreen
            onGetStarted={() => navigation.navigate('LoginOptions')}
            onLogin={() => navigation.navigate('Login')}
            onSkip={() => navigation.replace('Main')}
        />
    );
}

function LoginOptionsWrapper({ navigation }: any) {
    return (
        <LoginOptionsScreen
            onBack={() => navigation.goBack()}
            onUniversityEmail={() => navigation.navigate('Register')}
            onLinkedIn={() => console.log('LinkedIn')}
            onApple={() => console.log('Apple')}
            onGoogle={() => console.log('Google')}
            onTerms={() => console.log('Terms')}
            onPrivacy={() => console.log('Privacy')}
        />
    );
}

function LoginWrapper({ navigation }: any) {
    return (
        <LoginScreen
            onBack={() => navigation.goBack()}
            onLogin={(email, password) => {
                console.log('Login:', email);
                navigation.replace('Main');
            }}
            onForgotPassword={() => console.log('Forgot')}
            onRegister={() => navigation.navigate('Register')}
            onGoogle={() => console.log('Google')}
            onLinkedIn={() => console.log('LinkedIn')}
            onApple={() => console.log('Apple')}
        />
    );
}

function RegisterWrapper({ navigation }: any) {
    return (
        <RegisterScreen
            onBack={() => navigation.goBack()}
            onRegister={(data) => {
                console.log('Register:', data);
                navigation.replace('Main');
            }}
            onLogin={() => navigation.navigate('Login')}
            onTerms={() => console.log('Terms')}
            onPrivacy={() => console.log('Privacy')}
        />
    );
}

function HomeWrapper({ navigation }: any) {
    return (
        <HomeScreen
            onMessagesPress={() => navigation.navigate('Messages')}
            onNotificationsPress={() => navigation.navigate('Notifications')}
            onProjectPress={(project) => navigation.navigate('ProjectDetail', { projectId: project.id })}
            onNewProject={() => console.log('New Project')}
            onProfilePress={() => navigation.navigate('Profile')}
        />
    );
}

function ExploreWrapper({ navigation }: any) {
    return (
        <ExploreScreen
            onProjectPress={(project) => navigation.navigate('ProjectDetail', { projectId: project.id })}
            onFilterPress={() => console.log('Filter')}
            onSearchSubmit={(query) => console.log('Search:', query)}
        />
    );
}

function NotificationsWrapper({ navigation }: any) {
    return (
        <NotificationsScreen
            onNotificationPress={(notif) => console.log('Notification:', notif.id)}
            onMarkAllRead={() => console.log('Mark all read')}
        />
    );
}

function ProfileWrapper({ navigation }: any) {
    return (
        <ProfileScreen
            onSettingsPress={() => navigation.navigate('Settings')}
            onEditProfile={() => console.log('Edit Profile')}
            onProjectPress={(project) => navigation.navigate('ProjectDetail', { projectId: project.id })}
            onViewAllProjects={() => console.log('View All')}
        />
    );
}

function MessagesWrapper({ navigation }: any) {
    return (
        <MessagesScreen
            onBack={() => navigation.goBack()}
            onConversationPress={(conv) =>
                navigation.navigate('Chat', {
                    conversationId: conv.id,
                    userName: conv.name,
                    userAvatar: conv.avatar,
                    isOnline: conv.isOnline,
                })
            }
            onNewMessage={() => console.log('New Message')}
        />
    );
}

function ChatWrapper({ route, navigation }: any) {
    const { userName, userAvatar, isOnline, conversationId } = route.params;
    return (
        <ChatScreen
            conversationId={conversationId}
            userName={userName}
            userAvatar={userAvatar}
            isOnline={isOnline}
            onBack={() => navigation.goBack()}
            onSendMessage={(msg) => console.log('Send:', msg)}
            onAttachment={() => console.log('Attachment')}
            onCall={() => console.log('Call')}
            onVideoCall={() => console.log('Video Call')}
        />
    );
}

function SettingsWrapper({ navigation }: any) {
    return (
        <SettingsScreen
            onBack={() => navigation.goBack()}
            onLogout={() => navigation.replace('Auth')}
            onChangeEmail={() => console.log('Change Email')}
            onChangePassword={() => console.log('Change Password')}
            onLanguage={() => console.log('Language')}
            onPrivacy={() => console.log('Privacy')}
        />
    );
}

// Root Navigator
export function AppNavigator() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    return (
        <NavigationContainer>
            <RootStack.Navigator
                screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_bottom',
                }}
            >
                {!isAuthenticated ? (
                    <RootStack.Screen name="Auth" component={AuthNavigator} />
                ) : null}
                <RootStack.Screen name="Main" component={MainTabNavigator} />
                <RootStack.Screen name="Messages" component={MessagesWrapper} />
                <RootStack.Screen name="Chat" component={ChatWrapper} />
                <RootStack.Screen name="Settings" component={SettingsWrapper} />
            </RootStack.Navigator>
        </NavigationContainer>
    );
}
