/**
 * AppNavigator
 * 
 * Ana navigasyon yapısı:
 * - Auth Stack
 * - Main Tab Navigator (Explore, Teams, Messages, Profile) - Uses Cinematic CustomTabBar
 * - Modal Stack
 */

import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Alert } from 'react-native';
import { NewProjectModal } from '@/components';

import { CustomTabBar } from './CustomTabBar';

// Screens
import { OnboardingScreen } from '@/screens/auth/OnboardingScreen';
import { LoginOptionsScreen } from '@/screens/auth/LoginOptionsScreen';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { RegisterScreen } from '@/screens/auth/RegisterScreen';
import { WelcomeScreen } from '@/screens/auth/WelcomeScreen';
import { MatchScreen } from '@/screens/match/MatchScreen';
import { ExploreScreen } from '@/screens/explore/ExploreScreen';
import { NotificationsScreen } from '@/screens/notifications/NotificationsScreen';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import { MessagesScreen } from '@/screens/messages/MessagesScreen';
import { ChatScreen } from '@/screens/messages/ChatScreen';
import { SettingsScreen } from '@/screens/settings/SettingsScreen';
import { ProjectDetailScreen } from '@/screens/project/ProjectDetailScreen';

// Stack & Tab types
export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
    Notifications: undefined;
    Chat: { conversationId: string; userName: string; userAvatar?: string; isOnline?: boolean };
    Settings: undefined;
    ProjectDetail: { projectId: string };
};

export type AuthStackParamList = {
    Welcome: undefined;
    Onboarding: undefined;
    LoginOptions: undefined;
    Login: undefined;
    Register: undefined;
};

export type MainTabParamList = {
    Explore: undefined;
    Teams: undefined;
    Messages: undefined;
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
            <AuthStack.Screen name="Welcome" component={WelcomeWrapper} />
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
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{ headerShown: false }}
            initialRouteName="Explore" // Ekran 2 Keşfet olacak
        >
            <Tab.Screen name="Explore" component={ExploreWrapper} options={{ tabBarLabel: 'Keşfet' }} />
            <Tab.Screen name="Teams" component={MatchWrapper} options={{ tabBarLabel: 'Ekiplerim' }} />
            <Tab.Screen name="Messages" component={MessagesWrapper} options={{ tabBarLabel: 'Mesajlar' }} />
            <Tab.Screen name="Profile" component={ProfileWrapper} options={{ tabBarLabel: 'Profil' }} />
        </Tab.Navigator>
    );
}

// Screen Wrappers with navigation
function WelcomeWrapper({ navigation }: any) {
    return <WelcomeScreen onFinish={() => navigation.replace('Onboarding')} />;
}

function OnboardingWrapper({ navigation }: any) {
    return (
        <OnboardingScreen
            onGetStarted={() => navigation.navigate('LoginOptions')}
            onLogin={() => navigation.replace('Main')}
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
            onLogin={() => navigation.replace('Main')}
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
            onRegister={() => navigation.replace('Main')}
            onLogin={() => navigation.navigate('Login')}
            onTerms={() => console.log('Terms')}
            onPrivacy={() => console.log('Privacy')}
        />
    );
}

function MatchWrapper({ navigation }: any) {
    return (
        <MatchScreen />
    );
}

function ExploreWrapper({ navigation }: any) {
    return (
        <ExploreScreen
            onProjectPress={(project: any) => navigation.navigate('ProjectDetail', { projectId: project.id })}
            onFilterPress={() => Alert.alert('Filtreler', 'Kategori, teknoloji ve süre filtrelerini seçin')}
            onSearchSubmit={(query: string) => Alert.alert('Arama', `"${query}" için ${Math.floor(Math.random() * 20) + 5} sonuç bulundu`)}
        />
    );
}

function NotificationsWrapper({ navigation }: any) {
    return (
        <NotificationsScreen
            onNotificationPress={(notif) => Alert.alert('Bildirim', `Bildirim #${notif.id} açıldı`)}
            onMarkAllRead={() => Alert.alert('Başarılı', 'Tüm bildirimler okundu olarak işaretlendi')}
        />
    );
}

function ProfileWrapper({ navigation }: any) {
    return (
        <ProfileScreen />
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
            onNewMessage={() => Alert.alert('Yeni Mesaj', 'Kişi veya grup seçin')}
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
            onSendMessage={(msg) => Alert.alert('Gönderildi', `Mesaj: ${msg}`)}
            onAttachment={() => Alert.alert('Dosya Seç', 'Galeri veya dosya seçin')}
            onCall={() => Alert.alert('Arama', `${userName} aranıyor...`)}
            onVideoCall={() => Alert.alert('Görüntülü', `${userName} görüntülü aranıyor...`)}
        />
    );
}

function SettingsWrapper({ navigation }: any) {
    return (
        <SettingsScreen
            onBack={() => navigation.goBack()}
            onLogout={() => navigation.replace('Auth')}
            onChangeEmail={() => console.log('E-posta Değiştir')}
            onChangePassword={() => console.log('Şifre Değiştir')}
            onLanguage={() => console.log('Dil Seçimi')}
            onPrivacy={() => console.log('Gizlilik')}
        />
    );
}

function ProjectDetailWrapper({ route, navigation }: any) {
    const { projectId } = route.params;
    return (
        <ProjectDetailScreen
            projectId={projectId}
            onBack={() => navigation.goBack()}
            onApply={() => Alert.alert('Başvuru Gönderildi! 🎉')}
            onContact={() => navigation.navigate('Chat', { conversationId: 'new', userName: 'Proje Sahibi', isOnline: true })}
            onShare={() => Alert.alert('Paylaş', 'Proje linki kopyalandı!')}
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
                    animation: 'fade_from_bottom',
                    gestureEnabled: true,
                }}
            >
                {!isAuthenticated ? (
                    <RootStack.Screen name="Auth" component={AuthNavigator} />
                ) : null}
                <RootStack.Screen name="Main" component={MainTabNavigator} />
                <RootStack.Screen name="Notifications" component={NotificationsWrapper} />
                <RootStack.Screen name="Chat" component={ChatWrapper} />
                <RootStack.Screen name="Settings" component={SettingsWrapper} />
                <RootStack.Screen name="ProjectDetail" component={ProjectDetailWrapper} />
            </RootStack.Navigator>
        </NavigationContainer>
    );
}
