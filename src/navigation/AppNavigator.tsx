/**
 * AppNavigator
 * 
 * Ana navigasyon yapısı:
 * - Auth Stack
 * - Main Tab Navigator (Explore, Teams, Messages, Profile) - Uses Cinematic CustomTabBar
 * - Modal Stack
 */

import React, { useEffect, useRef, useState } from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme, CommonActions, useIsFocused } from '@react-navigation/native';
import type { ThemeTokens } from '@/theme';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Alert, Platform, View } from 'react-native';
import { AppBackground, NewProjectModal } from '@/components';
import { useGlobalState, useToast, useTour } from '@/context';
import { TourOverlay } from '@/components/ui/TourOverlay';
import { authApi, isApiConfigured } from '@/api';

import { CustomTabBar } from './CustomTabBar';

// Screens
import { OnboardingScreen } from '@/screens/auth/OnboardingScreen';
import { LoginOptionsScreen } from '@/screens/auth/LoginOptionsScreen';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { RegisterScreen } from '@/screens/auth/RegisterScreen';
import { WelcomeScreen } from '@/screens/auth/WelcomeScreen';
import { SplashScreen } from '@/screens/auth/SplashScreen';
import { MatchScreen } from '@/screens/match/MatchScreen';
import { ExploreScreen } from '@/screens/explore/ExploreScreen';
import { NotificationsScreen } from '@/screens/notifications/NotificationsScreen';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import { EditProfileScreen } from '@/screens/profile/EditProfileScreen';
import { EmptyStateScreen } from '@/screens/shared/EmptyStateScreen';
import { MessagesScreen } from '@/screens/messages/MessagesScreen';
import { ChatScreen } from '@/screens/messages/ChatScreen';
import { SettingsScreen } from '@/screens/settings/SettingsScreen';
import { ProjectDetailScreen } from '@/screens/project/ProjectDetailScreen';
import { CreateProjectScreen } from '@/screens/project/CreateProjectScreen';
import { ApplicantListScreen } from '@/screens/project/ApplicantListScreen';
import { ProfileSetupScreen } from '@/screens/onboarding/ProfileSetupScreen';
import { PermissionsScreen } from '@/screens/onboarding/PermissionsScreen';
import { useTheme, useTokens } from '@/context/ThemeContext';

// Stack & Tab types
export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
    Notifications: undefined;
    Chat: { conversationId: string; userName: string; userAvatar?: string; isOnline?: boolean };
    Settings: undefined;
    ProjectDetail: { projectId: string };
    EditProfile: undefined;
    EmptyState: { title?: string; message?: string; icon?: string };
    CreateProject: undefined;
    ApplicantList: { projectId: string };
    ProfileSetup: undefined;
    Permissions: undefined;
};

export type AuthStackParamList = {
    Splash: undefined;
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
    const tokens = useTokens();
    return (
        <AuthStack.Navigator
            initialRouteName="Welcome"
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
                contentStyle: { backgroundColor: tokens.bg.base },
            }}
        >
            <AuthStack.Screen name="Welcome" component={WelcomeWrapper} />
            <AuthStack.Screen name="Onboarding" component={OnboardingWrapper} />
            <AuthStack.Screen name="LoginOptions" component={LoginOptionsWrapper} />
            <AuthStack.Screen name="Login" component={LoginWrapper} />
            <AuthStack.Screen name="Register" component={RegisterWrapper} />
            <AuthStack.Screen name="Splash" component={SplashWrapper} options={{ animation: 'none' }} />
        </AuthStack.Navigator>
    );
}

const buildNavTheme = (tokens: ThemeTokens, isDarkMode: boolean) => ({
    ...(isDarkMode ? DarkTheme : DefaultTheme),
    colors: {
        ...(isDarkMode ? DarkTheme : DefaultTheme).colors,
        primary: tokens.brand.orange,
        background: tokens.bg.base,
        card: tokens.bg.base,
        text: tokens.text.primary,
        border: tokens.border.subtle,
    },
});

function resetToRootRoute(navigation: any, routeName: keyof RootStackParamList) {
    const rootNav = navigation.getParent() ?? navigation;
    rootNav.dispatch(
        CommonActions.reset({
            index: 0,
            routes: [{ name: routeName }],
        })
    );
}

/**
 * Sekme sahneleri şeffaf (arkadaki AppBackground görünsün diye). Native'de pasif sekmeler
 * react-native-screens ile ayrılıyor, ama web'de yalnızca arkaya (z-index -1) itiliyor ve
 * şeffaf oldukları için üst üste biniyorlardı. Web'de odakta olmayan sekmeyi gizliyoruz
 * (bağlı kalıyor, durumu korunuyor).
 */
function TabSceneLayout({ children }: { children: React.ReactNode }) {
    const focused = useIsFocused();
    if (Platform.OS !== 'web') return <>{children}</>;
    return <View style={{ flex: 1, display: focused ? 'flex' : 'none' }}>{children}</View>;
}

// Main Tab Navigator
function MainTabNavigator({ navigation }: any) {
    const { state, refresh } = useGlobalState();
    const [loaded, setLoaded] = useState(!isApiConfigured);

    // Sunucudan gerçek profil ve projeleri yükle
    useEffect(() => {
        refresh().finally(() => setLoaded(true));
    }, [refresh]);

    // Profili eksik hesap (ör. eski kayıt): önce profil oluşturma
    useEffect(() => {
        if (!isApiConfigured || !loaded || !state.user) return;
        if (!state.user.profileCompleted) navigation.navigate('ProfileSetup');
    }, [loaded, state.user, navigation]);

    return (
        <AppBackground intensity="list">
            <Tab.Navigator
                tabBar={(props) => <CustomTabBar {...props} />}
                screenLayout={({ children }) => <TabSceneLayout>{children}</TabSceneLayout>}
                screenOptions={{
                    headerShown: false,
                    sceneStyle: { backgroundColor: 'transparent' },
                }}
                initialRouteName="Explore"
            >
                <Tab.Screen name="Explore" component={ExploreWrapper} options={{ tabBarLabel: 'Keşfet' }} />
                <Tab.Screen name="Teams" component={MatchWrapper} options={{ tabBarLabel: 'Ekiplerim' }} />
                <Tab.Screen name="Messages" component={MessagesWrapper} options={{ tabBarLabel: 'Mesajlar' }} />
                <Tab.Screen name="Profile" component={ProfileWrapper} options={{ tabBarLabel: 'Profil' }} />
            </Tab.Navigator>
            {/* Rehber turu: sekmelerin ve sekme çubuğunun üstünde */}
            <TourOverlay />
        </AppBackground>
    );
}

// Screen Wrappers with navigation
function WelcomeWrapper({ navigation }: any) {
    const { showToast } = useToast();
    const tour = useTour();
    const [demoLoading, setDemoLoading] = useState(false);

    // Stand / sunum: kayıt olmadan hazır demo hesabıyla tek dokunuşta içeri
    const handleDemo = async () => {
        if (!isApiConfigured) {
            tour.requestStart({ onlyIfUnseen: true });
            resetToRootRoute(navigation, 'Main');
            return;
        }
        if (demoLoading) return;
        setDemoLoading(true);
        try {
            await authApi.loginAsDemo();
            tour.requestStart({ onlyIfUnseen: true });
            resetToRootRoute(navigation, 'Main');
        } catch (error) {
            showToast(errorMessage(error, 'Demo açılamadı, tekrar dene.'), 'error');
        } finally {
            setDemoLoading(false);
        }
    };

    return (
        <WelcomeScreen
            onFinish={() => navigation.navigate('LoginOptions')}
            // Demo modu (sunucusuz) ya da demo hesabı tanımlı derleme: buton görünür
            onDemo={!isApiConfigured || authApi.isDemoAccountConfigured ? handleDemo : undefined}
            demoLoading={demoLoading}
        />
    );
}

function SplashWrapper({ navigation }: any) {
    const handleFinish = async () => {
        // Kayıtlı oturum varsa doğrudan ana ekrana geç
        if (await authApi.hasSession()) {
            resetToRootRoute(navigation, 'Main');
            return;
        }
        navigation.replace('Onboarding');
    };
    return <SplashScreen onFinish={handleFinish} />;
}

function OnboardingWrapper({ navigation }: any) {
    return <OnboardingScreen navigation={navigation} />;
}

function LoginOptionsWrapper({ navigation }: any) {
    return (
        <LoginOptionsScreen
            onBack={() => navigation.goBack()}
            onUniversityEmail={() => navigation.navigate('Register')}
            onLinkedIn={() => console.log('LinkedIn')}
            onApple={() => console.log('Apple')}
            onGoogle={() => console.log('Google')}
            onGitHub={() => console.log('GitHub')}
            onTerms={() => console.log('Terms')}
            onPrivacy={() => console.log('Privacy')}
        />
    );
}

/** Hata mesajını kullanıcıya gösterilecek metne çevirir. */
function errorMessage(error: unknown, fallback: string) {
    return error instanceof Error && error.message ? error.message : fallback;
}

function LoginWrapper({ navigation }: any) {
    const { showToast } = useToast();
    const busy = useRef(false);

    const handleLogin = async (email: string, password: string) => {
        // Backend adresi yoksa demo modu: eskisi gibi doğrudan içeri al
        if (!isApiConfigured) {
            resetToRootRoute(navigation, 'Main');
            return;
        }
        if (busy.current) return;
        busy.current = true;
        try {
            await authApi.login(email, password);
            resetToRootRoute(navigation, 'Main');
        } catch (error) {
            showToast(errorMessage(error, 'Giriş yapılamadı.'), 'error');
        } finally {
            busy.current = false;
        }
    };

    return (
        <LoginScreen
            onBack={() => navigation.goBack()}
            onLogin={handleLogin}
            onForgotPassword={() => console.log('Forgot')}
            onRegister={() => navigation.navigate('Register')}
            onGoogle={() => console.log('Google')}
            onLinkedIn={() => console.log('LinkedIn')}
            onApple={() => console.log('Apple')}
            onGitHub={() => console.log('GitHub')}
        />
    );
}

function RegisterWrapper({ navigation }: any) {
    const { showToast } = useToast();
    const { setState, refresh } = useGlobalState();

    const handleRegister = async (data: { name: string; email: string; password: string }) => {
        if (!isApiConfigured) {
            setState({ user: { id: 'me', name: data.name, email: data.email, bio: '', skills: [], activityScore: 0 } });
            resetToRootRoute(navigation, 'ProfileSetup');
            return;
        }
        try {
            await authApi.register(data.name, data.email, data.password);
            await refresh();
            // Yeni hesap: önce profil oluşturma, sonra izinler, sonra rehber turu
            resetToRootRoute(navigation, 'ProfileSetup');
        } catch (error) {
            showToast(errorMessage(error, 'Kayıt tamamlanamadı.'), 'error');
        }
    };

    return (
        <RegisterScreen
            onBack={() => navigation.goBack()}
            onRegister={handleRegister}
            onLogin={() => navigation.navigate('Login')}
            onTerms={() => console.log('Terms')}
            onPrivacy={() => console.log('Privacy')}
        />
    );
}

function MatchWrapper({ navigation }: any) {
    return (
        <MatchScreen navigation={navigation} />
    );
}

function ExploreWrapper({ navigation }: any) {
    return (
        <ExploreScreen
            navigation={navigation}
            onSearchSubmit={(query: string) => Alert.alert('Arama', `"${query}" için sonuçlar filtrelendi`)}
        />
    );
}

function NotificationsWrapper({ navigation }: any) {
    return (
        <NotificationsScreen
            onNotificationPress={(notif) => Alert.alert('Bildirim', `Bildirim #${notif.id} açıldı`)}
            onMarkAllRead={() => Alert.alert('Başarılı', 'Tüm bildirimler okundu olarak işaretlendi')}
            onBack={() => navigation.goBack()}
            onContactOwner={(projectId, ownerName) => 
                navigation.navigate('Chat', { 
                    conversationId: 'new', 
                    userName: ownerName, 
                    isOnline: true 
                })
            }
            onSimilarProjects={(category, technologies) => 
                navigation.navigate('EmptyState', { 
                    title: 'Benzer Projeler', 
                    message: `${category} kategorisindeki projeler aranıyor...`, 
                    icon: 'search-outline' 
                })
            }
        />
    );
}

function ProfileWrapper({ navigation }: any) {
    return (
        <ProfileScreen navigation={navigation} />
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
            onNewMessage={() => navigation.navigate('Teams')}
        />
    );
}

function ChatWrapper({ route, navigation }: any) {
    const { userName, userAvatar, isOnline, conversationId } = route?.params || {};
    return (
        <AppBackground intensity="list">
            <ChatScreen
                conversationId={conversationId}
                userName={userName}
                userAvatar={userAvatar}
                isOnline={isOnline}
                onBack={() => navigation.goBack()}
            />
        </AppBackground>
    );
}

function SettingsWrapper({ navigation }: any) {
    const { setState } = useGlobalState();
    return (
        <SettingsScreen
            onBack={() => navigation.goBack()}
            onLogout={async () => {
                await authApi.logout();
                if (isApiConfigured) setState({ user: null, projects: [], myProjects: [], messages: [] });
                resetToRootRoute(navigation, 'Auth');
            }}
            onChangeEmail={() => console.log('E-posta Değiştir')}
            onChangePassword={() => console.log('Şifre Değiştir')}
            onLanguage={() => console.log('Dil Seçimi')}
            onPrivacy={() => console.log('Gizlilik')}
        />
    );
}

function ProjectDetailWrapper({ route, navigation }: any) {
    const { projectId } = route?.params || {};
    const { showToast } = useToast();
    const { state } = useGlobalState();
    const project = state.projects.find((p) => p.id === projectId);
    return (
        <ProjectDetailScreen
            projectId={projectId}
            onBack={() => navigation.goBack()}
            onApply={() => showToast('Başvurun gönderildi. Proje sahibi inceleyince haber vereceğiz.', 'success')}
            onContact={() => {
                if (!project?.ownerId || project.ownerId === state.user?.id) {
                    showToast('Bu proje sahibine şu an mesaj gönderilemiyor.', 'info');
                    return;
                }
                navigation.navigate('Chat', { conversationId: project.ownerId, userName: project.ownerName || 'Proje sahibi' });
            }}
            onShare={() => Alert.alert('Paylaş', 'Proje linki kopyalandı!')}
        />
    );
}

function CreateProjectWrapper({ navigation }: any) {
    return <CreateProjectScreen navigation={navigation} />;
}

function ApplicantListWrapper({ route, navigation }: any) {
    return <ApplicantListScreen route={route} navigation={navigation} />;
}

function ProfileSetupWrapper({ navigation }: any) {
    return <ProfileSetupScreen onDone={() => resetToRootRoute(navigation, 'Permissions')} />;
}

function PermissionsWrapper({ navigation }: any) {
    const tour = useTour();
    return (
        <PermissionsScreen
            onDone={() => {
                tour.requestStart();
                resetToRootRoute(navigation, 'Main');
            }}
        />
    );
}

function EditProfileWrapper({ navigation }: any) {
    return <EditProfileScreen navigation={navigation} />;
}

function EmptyStateWrapper({ route, navigation }: any) {
    return <EmptyStateScreen route={route} navigation={navigation} />;
}

// Root Navigator
export function AppNavigator() {
    const tokens = useTokens();
    const { isDarkMode } = useTheme();
    const navTheme = React.useMemo(() => buildNavTheme(tokens, isDarkMode), [tokens, isDarkMode]);
    const [isAuthenticated] = useState(false);

    return (
        <NavigationContainer theme={navTheme}>
            <RootStack.Navigator
                screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right',
                    gestureEnabled: true,
                    contentStyle: { backgroundColor: tokens.bg.base },
                }}
            >
                {!isAuthenticated ? (
                    <RootStack.Screen
                        name="Auth"
                        component={AuthNavigator}
                        options={{ animation: 'fade' }}
                    />
                ) : null}
                <RootStack.Screen
                    name="Main"
                    component={MainTabNavigator}
                    options={{ animation: 'fade', gestureEnabled: false }}
                />
                <RootStack.Screen name="Notifications" component={NotificationsWrapper} />
                <RootStack.Screen name="Chat" component={ChatWrapper} />
                <RootStack.Screen name="Settings" component={SettingsWrapper} />
                <RootStack.Screen name="ProjectDetail" component={ProjectDetailWrapper} />
                <RootStack.Screen name="CreateProject" component={CreateProjectWrapper} />
                <RootStack.Screen name="EditProfile" component={EditProfileWrapper} />
                <RootStack.Screen name="EmptyState" component={EmptyStateWrapper} />
                <RootStack.Screen name="ApplicantList" component={ApplicantListWrapper} />
                <RootStack.Screen name="ProfileSetup" component={ProfileSetupWrapper} options={{ gestureEnabled: false }} />
                <RootStack.Screen name="Permissions" component={PermissionsWrapper} options={{ gestureEnabled: false }} />
            </RootStack.Navigator>
        </NavigationContainer>
    );
}
