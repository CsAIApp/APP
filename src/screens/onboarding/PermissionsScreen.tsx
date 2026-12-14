/**
 * Kayıttan sonra 2. adım: temel izinler.
 * - Bildirimler: başvuru, mesaj ve eşleşmelerden haberdar olmak için
 * - Fotoğraflar: profil fotoğrafı seçebilmek için
 * İzin vermeden de devam edilebilir ("Şimdilik geç").
 */
import React, { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import * as ImagePicker from 'expo-image-picker';
import { Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'granted' | 'denied';

interface Props {
    onDone: () => void;
}

export function PermissionsScreen({ onDone }: Props) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const [notif, setNotif] = useState<Status>('idle');
    const [photos, setPhotos] = useState<Status>('idle');
    const [busy, setBusy] = useState(false);

    const askAll = async () => {
        if (busy) return;
        setBusy(true);
        try {
            if (Platform.OS !== 'web') {
                const n = await Notifications.requestPermissionsAsync().catch(() => null);
                setNotif(n?.granted ? 'granted' : 'denied');
            } else {
                setNotif('granted');
            }
            const p = await ImagePicker.requestMediaLibraryPermissionsAsync().catch(() => null);
            setPhotos(p?.granted ? 'granted' : 'denied');
        } finally {
            setBusy(false);
        }
        onDone();
    };

    const row = (icon: keyof typeof Ionicons.glyphMap, title: string, text: string, status: Status) => (
        <View style={styles.row}>
            <View style={styles.iconWrap}>
                <Ionicons name={icon} size={22} color={tokens.brand.orange} />
            </View>
            <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{title}</Text>
                <Text style={styles.rowText}>{text}</Text>
            </View>
            {status === 'granted' ? <Ionicons name="checkmark-circle" size={22} color={tokens.semantic.success} /> : null}
        </View>
    );

    return (
        <View style={[styles.container, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 20 }]} testID="permissions-screen">
            <Text style={styles.step}>ADIM 2 / 2</Text>
            <Text style={styles.title}>Birkaç izin</Text>
            <Text style={styles.subtitle}>TeamLink'i tam kullanabilmen için bunlara ihtiyacımız var. Ayarlardan istediğin zaman değiştirebilirsin.</Text>

            <View style={{ gap: 12, marginTop: 24 }}>
                {row('notifications-outline', 'Bildirimler', 'Başvurun kabul edildiğinde, mesaj ya da yeni eşleşme geldiğinde haber verelim.', notif)}
                {row('images-outline', 'Fotoğraflar', 'Profil fotoğrafını galerinden seçebilmen için.', photos)}
            </View>

            <View style={{ flex: 1 }} />
            <Button title={busy ? 'İzinler isteniyor…' : 'İzin ver ve başla'} onPress={askAll} disabled={busy} fullWidth testID="permissions-allow" />
            <Pressable onPress={onDone} style={styles.skip} accessibilityRole="button" testID="permissions-skip">
                <Text style={styles.skipText}>Şimdilik geç</Text>
            </Pressable>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: { flex: 1, backgroundColor: tokens.bg.base, paddingHorizontal: 20 },
    step: { ...Typography.caption, color: tokens.brand.orange, marginBottom: 4 },
    title: { ...Typography.h2, color: tokens.text.primary },
    subtitle: { ...Typography.body, color: tokens.text.secondary, marginTop: 8 },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: tokens.border.subtle,
        backgroundColor: tokens.bg.surface,
    },
    iconWrap: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: tokens.bg.elevated,
        alignItems: 'center',
        justifyContent: 'center',
    },
    rowTitle: { ...Typography.bodyStrong, color: tokens.text.primary },
    rowText: { ...Typography.label, color: tokens.text.secondary, marginTop: 2 },
    skip: { alignItems: 'center', justifyContent: 'center', minHeight: 48, marginTop: 8 },
    skipText: { ...Typography.label, color: tokens.text.secondary },
}));

export default PermissionsScreen;
