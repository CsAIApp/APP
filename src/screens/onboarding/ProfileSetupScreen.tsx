/**
 * Kayıttan sonra ilk adım: profil oluşturma (zorunlu).
 * Ad, ünvan ve en az 1 yetenek girilmeden uygulamaya geçilmez.
 */
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { Typography } from '@/theme';
import { useTokens } from '@/context/ThemeContext';

interface Props {
    onDone: () => void;
}

export function ProfileSetupScreen({ onDone }: Props) {
    const tokens = useTokens();
    const insets = useSafeAreaInsets();
    return (
        <View style={{ flex: 1, backgroundColor: tokens.bg.base, paddingTop: insets.top + 12 }} testID="profile-setup-screen">
            <View style={{ paddingHorizontal: 20, marginBottom: 4 }}>
                <Text style={{ ...Typography.caption, color: tokens.brand.orange, marginBottom: 4 }}>ADIM 1 / 2</Text>
                <Text style={{ ...Typography.h2, color: tokens.text.primary }}>Profilini oluştur</Text>
            </View>
            <ProfileForm
                intro="Ekipler ve proje sahipleri seni bu bilgilerle bulacak. İstediğin zaman Profil'den değiştirebilirsin."
                submitLabel="Devam et"
                onSaved={onDone}
            />
        </View>
    );
}

export default ProfileSetupScreen;
