/**
 * Profili düzenle: ortak ProfileForm ile; kaydedince sunucuya yazar.
 */
import React from 'react';
import { View } from 'react-native';
import { Header } from '@/components';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { useTokens } from '@/context/ThemeContext';

export function EditProfileScreen({ navigation }: any) {
    const tokens = useTokens();
    return (
        <View style={{ flex: 1, backgroundColor: tokens.bg.base }}>
            <Header title="Profili Düzenle" showBack onBack={() => navigation.goBack()} />
            <ProfileForm submitLabel="Değişiklikleri kaydet" onSaved={() => navigation.goBack()} />
        </View>
    );
}

export default EditProfileScreen;
