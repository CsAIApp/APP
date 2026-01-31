import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const handleStart = () => {
    console.log('Hadi Başlayalım pressed');
  };

  const handleSkip = () => {
    console.log('Atla pressed');
  };

  const handleLogin = () => {
    console.log('Giriş Yap pressed');
  };

  return (
    <LinearGradient
      colors={['#004577', '#002e50']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header with Skip Button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
            <Text style={styles.skipText}>Atla</Text>
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.main}>
          {/* Illustration Section */}
          <View style={styles.illustrationContainer}>
            {/* Background Glow */}
            <View style={styles.glowBackground} />
            
            {/* Main Image */}
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYG7xjM0DKA14LJK6EtaLXQO3QRgwCMsxwUxVRYnNgOweP9_b24Nt5HpAXGiYu04w0DxQOXNaZCcgKdcxHbWJzVAEY9IEcYl_I7Dz5N-QrMyZ2gob6JCOI0k1dCREHd_OzsbJu9hcpWuh1l5I6aw_He9spnhe2TUCVpnOCYTYm2G1cxeolOU5oyM2umdyRnprCncsFiPWKhkx1irjWxruZZmeJPeMjRvVJB3NwBzdcHp83XE5NK96IzC8T618Do2z93eZLl4WWlB8',
              }}
              style={styles.mainImage}
              resizeMode="contain"
            />

            {/* Floating Glass Card - Top Right */}
            <View style={[styles.floatingCard, styles.floatingCardTopRight]}>
              <Text style={styles.floatingIcon}>🔗</Text>
            </View>

            {/* Floating Glass Card - Bottom Left */}
            <View style={[styles.floatingCard, styles.floatingCardBottomLeft]}>
              <Text style={styles.floatingIcon}>👥</Text>
            </View>
          </View>

          {/* Content Section */}
          <View style={styles.contentSection}>
            {/* Page Indicators */}
            <View style={styles.indicators}>
              <LinearGradient
                colors={['#FF9933', '#FFC266']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.activeIndicator}
              />
              <View style={styles.inactiveIndicator} />
              <View style={styles.inactiveIndicator} />
            </View>

            {/* Title */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>ProjectMatch'e</Text>
              <Text style={styles.titleHighlight}>Hoş Geldin</Text>
            </View>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
              Hayalindeki projeler için doğru ekibi kur ve profesyonel ağını genişlet.
            </Text>

            {/* CTA Button */}
            <TouchableOpacity
              onPress={handleStart}
              activeOpacity={0.9}
              style={styles.ctaButtonWrapper}
            >
              <LinearGradient
                colors={['#FF9933', '#FFC266']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.ctaButton}
              >
                <Text style={styles.ctaText}>Hadi Başlayalım</Text>
                <Text style={styles.ctaArrow}>→</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Login Link */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Zaten hesabın var mı? </Text>
              <TouchableOpacity onPress={handleLogin}>
                <Text style={styles.loginLink}>Giriş Yap</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Bottom Spacer */}
        <View style={styles.bottomSpacer} />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 32,
    paddingTop: 16,
  },
  skipButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 50,
  },
  skipText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  main: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  illustrationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  glowBackground: {
    position: 'absolute',
    width: 256,
    height: 256,
    borderRadius: 128,
    backgroundColor: 'rgba(0, 102, 153, 0.3)',
  },
  mainImage: {
    width: width * 0.72,
    height: width * 0.72,
    zIndex: 10,
  },
  floatingCard: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  floatingCardTopRight: {
    top: 20,
    right: 30,
    width: 64,
    height: 64,
    borderRadius: 16,
    transform: [{ rotate: '12deg' }],
  },
  floatingCardBottomLeft: {
    bottom: 40,
    left: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    transform: [{ rotate: '-12deg' }],
  },
  floatingIcon: {
    fontSize: 24,
  },
  contentSection: {
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 32,
  },
  activeIndicator: {
    height: 6,
    width: 40,
    borderRadius: 3,
  },
  inactiveIndicator: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 42,
    textShadowColor: 'rgba(255, 255, 255, 0.1)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  titleHighlight: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FF9933',
    textAlign: 'center',
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 27,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    textAlign: 'center',
    maxWidth: 280,
    marginBottom: 40,
  },
  ctaButtonWrapper: {
    width: '100%',
    marginBottom: 24,
    shadowColor: '#FF9933',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 25,
    elevation: 15,
  },
  ctaButton: {
    height: 64,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: '#002e50',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  ctaArrow: {
    color: '#002e50',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 8,
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 15,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.5)',
  },
  loginLink: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFC266',
  },
  bottomSpacer: {
    height: 40,
  },
});
