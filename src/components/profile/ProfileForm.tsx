/**
 * ProfileForm
 *
 * Profil oluşturma (kayıttan sonra) ve profil düzenleme için ortak form:
 * fotoğraf, ad soyad, ünvan, ne aradığın, yetenekler, hakkımda.
 * Kaydet'e basınca sunucuya (PUT /api/users/me) yazar; sunucusuz demo modunda yalnızca
 * uygulama içinde saklar.
 */
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { Typography } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';
import { useGlobalState, useToast } from '@/context';
import type { User } from '@/context/GlobalStateContext';
import { isApiConfigured } from '@/api/client';
import { updateMyProfile, type LookingFor } from '@/api/data';
import { DefaultAvatar } from '../ui/DefaultAvatar';
import { Button } from '../ui/Button';

const SKILL_SUGGESTIONS = [
    'React Native', 'React', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Flutter', 'Node.js',
    'C#', '.NET', 'SQL', 'Figma', 'UI/UX Tasarım', 'Makine Öğrenmesi', 'Veri Analizi',
    'Proje Yönetimi', 'Pazarlama', 'Sunum', 'Grafik Tasarım', 'Unity',
];

const LOOKING_FOR: { key: LookingFor; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { key: 'project', label: 'Katılacak proje arıyorum', icon: 'search-outline' },
    { key: 'teammate', label: 'Projeme ekip arkadaşı arıyorum', icon: 'people-outline' },
    { key: 'company', label: 'Şirket projesi / staj arıyorum', icon: 'briefcase-outline' },
    { key: 'hackathon', label: 'Hackathon takımı arıyorum', icon: 'trophy-outline' },
];

export const MIN_SKILLS = 1;

/** Profil tamam sayılır mı: ad + ünvan + en az 1 yetenek */
export function isProfileComplete(u: Pick<User, 'name' | 'title' | 'skills'> | null | undefined) {
    return Boolean(u && u.name?.trim() && u.title?.trim() && (u.skills?.length ?? 0) >= MIN_SKILLS);
}

/** Galeriden fotoğraf seçer, 512 px'e küçültüp sıkıştırır; data URI döndürür. */
export async function pickAvatar(): Promise<string | null> {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return null;
    const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
    });
    if (res.canceled || !res.assets?.[0]) return null;
    const out = await ImageManipulator.manipulateAsync(
        res.assets[0].uri,
        [{ resize: { width: 512, height: 512 } }],
        { compress: 0.6, format: ImageManipulator.SaveFormat.JPEG, base64: true },
    );
    return out.base64 ? `data:image/jpeg;base64,${out.base64}` : out.uri;
}

interface ProfileFormProps {
    /** Kaydet butonunun yazısı */
    submitLabel: string;
    onSaved: (user: User) => void;
    /** İlk kurulumda üstte gösterilecek kısa açıklama */
    intro?: string;
}

export function ProfileForm({ submitLabel, onSaved, intro }: ProfileFormProps) {
    const tokens = useTokens();
    const styles = useStyles();
    const { state, setState } = useGlobalState();
    const { showToast } = useToast();
    const u = state.user;

    const [name, setName] = useState(u?.name ?? '');
    const [title, setTitle] = useState(u?.title ?? '');
    const [bio, setBio] = useState(u?.bio ?? '');
    const [skills, setSkills] = useState<string[]>(u?.skills ?? []);
    const [lookingFor, setLookingFor] = useState<LookingFor | undefined>(u?.lookingFor);
    const [avatar, setAvatar] = useState<string | undefined>(u?.avatar);
    const [skillInput, setSkillInput] = useState('');
    const [saving, setSaving] = useState(false);

    const canSave = name.trim().length > 1 && title.trim().length > 1 && skills.length >= MIN_SKILLS;

    const addSkill = (s: string) => {
        const v = s.trim();
        if (!v || skills.some((x) => x.toLowerCase() === v.toLowerCase())) return;
        setSkills([...skills, v]);
        setSkillInput('');
    };

    const onPickAvatar = async () => {
        try {
            const uri = await pickAvatar();
            if (uri) setAvatar(uri);
        } catch {
            showToast('Fotoğraf seçilemedi.', 'error');
        }
    };

    const save = async () => {
        if (!canSave || saving) return;
        setSaving(true);
        const local: User = {
            id: u?.id ?? 'me',
            email: u?.email ?? '',
            activityScore: u?.activityScore ?? 0,
            name: name.trim(),
            title: title.trim(),
            bio: bio.trim(),
            skills,
            lookingFor,
            avatar,
            profileCompleted: true,
        };
        try {
            let saved = local;
            if (isApiConfigured) {
                const fromServer = await updateMyProfile({
                    fullName: local.name,
                    title: local.title,
                    bio: local.bio,
                    skills: local.skills,
                    lookingFor,
                    ...(avatar && avatar !== u?.avatar ? { avatarUrl: avatar } : {}),
                });
                // Sunucu henüz fotoğraf/ne aradığın alanlarını saklamıyorsa yereldekini koru
                if (fromServer) {
                    saved = {
                        ...fromServer,
                        avatar: fromServer.avatar ?? avatar,
                        lookingFor: fromServer.lookingFor ?? lookingFor,
                        profileCompleted: true,
                    };
                }
            }
            setState({ user: saved });
            showToast('Profilin kaydedildi.', 'success');
            onSaved(saved);
        } catch (e: any) {
            showToast(e?.message || 'Profil kaydedilemedi. Tekrar dene.', 'error');
        } finally {
            setSaving(false);
        }
    };

    const field = (
        label: string,
        value: string,
        setter: (t: string) => void,
        placeholder: string,
        opts: { multiline?: boolean; testID?: string; required?: boolean } = {},
    ) => (
        <View style={styles.field}>
            <Text style={styles.label}>
                {label}
                {opts.required ? <Text style={styles.required}> *</Text> : null}
            </Text>
            <TextInput
                style={[styles.input, opts.multiline && styles.inputMulti]}
                value={value}
                onChangeText={setter}
                placeholder={placeholder}
                placeholderTextColor={tokens.text.tertiary}
                multiline={opts.multiline}
                textAlignVertical={opts.multiline ? 'top' : 'center'}
                testID={opts.testID}
            />
        </View>
    );

    const suggestions = SKILL_SUGGESTIONS.filter((s) => !skills.includes(s)).slice(0, 10);

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {intro ? <Text style={styles.intro}>{intro}</Text> : null}

                <Pressable onPress={onPickAvatar} style={styles.avatarWrap} accessibilityRole="button" accessibilityLabel="Profil fotoğrafı seç">
                    <View style={styles.avatar}>
                        {avatar ? (
                            <Image source={{ uri: avatar }} style={{ width: 104, height: 104 }} />
                        ) : (
                            <DefaultAvatar size={104} />
                        )}
                    </View>
                    <View style={styles.cameraBadge}>
                        <Ionicons name="camera" size={16} color={tokens.text.onAccent} />
                    </View>
                    <Text style={styles.changePhoto}>{avatar ? 'Fotoğrafı değiştir' : 'Fotoğraf ekle'}</Text>
                </Pressable>

                {field('Ad Soyad', name, setName, 'Adın ve soyadın', { required: true, testID: 'profile-name' })}
                {field('Ünvan', title, setTitle, 'Ör. Bilgisayar Müh. 3. sınıf · Mobil geliştirici', { required: true, testID: 'profile-title' })}

                <Text style={styles.label}>Ne arıyorsun?</Text>
                <View style={styles.lookingGrid}>
                    {LOOKING_FOR.map((o) => {
                        const active = lookingFor === o.key;
                        return (
                            <Pressable
                                key={o.key}
                                onPress={() => setLookingFor(o.key)}
                                style={[styles.lookingItem, active && styles.lookingItemActive]}
                                accessibilityRole="radio"
                                accessibilityState={{ selected: active }}
                            >
                                <Ionicons name={o.icon} size={18} color={active ? tokens.brand.orange : tokens.text.secondary} />
                                <Text style={[styles.lookingText, active && { color: tokens.text.primary }]}>{o.label}</Text>
                            </Pressable>
                        );
                    })}
                </View>

                <Text style={styles.label}>
                    Yetenekler<Text style={styles.required}> *</Text>
                </Text>
                <View style={styles.chips}>
                    {skills.map((s) => (
                        <Pressable key={s} onPress={() => setSkills(skills.filter((x) => x !== s))} style={[styles.chip, styles.chipActive]}>
                            <Text style={styles.chipActiveText}>{s}</Text>
                            <Ionicons name="close" size={14} color={tokens.text.onAccent} />
                        </Pressable>
                    ))}
                </View>
                <View style={styles.skillRow}>
                    <TextInput
                        style={[styles.input, { flex: 1 }]}
                        value={skillInput}
                        onChangeText={setSkillInput}
                        onSubmitEditing={() => addSkill(skillInput)}
                        placeholder="Yetenek yaz ve ekle"
                        placeholderTextColor={tokens.text.tertiary}
                        returnKeyType="done"
                        testID="profile-skill-input"
                    />
                    <Pressable onPress={() => addSkill(skillInput)} style={styles.addBtn} accessibilityRole="button" accessibilityLabel="Yetenek ekle">
                        <Ionicons name="add" size={22} color={tokens.text.onAccent} />
                    </Pressable>
                </View>
                <View style={styles.chips}>
                    {suggestions.map((s) => (
                        <Pressable key={s} onPress={() => addSkill(s)} style={styles.chip}>
                            <Ionicons name="add" size={14} color={tokens.text.secondary} />
                            <Text style={styles.chipText}>{s}</Text>
                        </Pressable>
                    ))}
                </View>

                {field('Hakkımda', bio, setBio, 'Kısaca kendinden ve ilgi alanlarından bahset', { multiline: true })}

                <View style={{ height: 8 }} />
                {saving ? (
                    <ActivityIndicator color={tokens.brand.orange} style={{ marginVertical: 16 }} />
                ) : (
                    <Button title={submitLabel} onPress={save} disabled={!canSave} fullWidth testID="profile-save" />
                )}
                {!canSave ? (
                    <Text style={styles.hint}>Devam etmek için ad, ünvan ve en az 1 yetenek gerekli.</Text>
                ) : null}
                <View style={{ height: 40 }} />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const useStyles = makeStyles((tokens) => ({
    content: { paddingHorizontal: 20, paddingTop: 8 },
    intro: { ...Typography.body, color: tokens.text.secondary, marginBottom: 16 },
    avatarWrap: { alignItems: 'center', marginBottom: 20 },
    avatar: { width: 104, height: 104, borderRadius: 52, overflow: 'hidden', backgroundColor: tokens.bg.elevated },
    cameraBadge: {
        position: 'absolute',
        top: 74,
        left: '50%',
        marginLeft: 22,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: tokens.brand.orange,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: tokens.bg.base,
    },
    changePhoto: { ...Typography.label, color: tokens.brand.orange, marginTop: 10 },
    field: { marginBottom: 14 },
    label: { ...Typography.label, color: tokens.text.secondary, marginBottom: 8 },
    required: { color: tokens.brand.orange },
    input: {
        ...Typography.body,
        color: tokens.text.primary,
        backgroundColor: tokens.bg.surface,
        borderWidth: 1,
        borderColor: tokens.border.subtle,
        borderRadius: 12,
        paddingHorizontal: 14,
        minHeight: 50,
    },
    inputMulti: { minHeight: 100, paddingTop: 12 },
    lookingGrid: { gap: 8, marginBottom: 16 },
    lookingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 14,
        minHeight: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: tokens.border.subtle,
        backgroundColor: tokens.bg.surface,
    },
    lookingItemActive: { borderColor: tokens.brand.orange, backgroundColor: tokens.bg.elevated },
    lookingText: { ...Typography.label, color: tokens.text.secondary, flex: 1 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 12,
        minHeight: 36,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: tokens.border.subtle,
        backgroundColor: tokens.bg.surface,
    },
    chipText: { ...Typography.label, color: tokens.text.secondary },
    chipActive: { backgroundColor: tokens.brand.orange, borderColor: tokens.brand.orange },
    chipActiveText: { ...Typography.label, color: tokens.text.onAccent, fontWeight: '600' },
    skillRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
    addBtn: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: tokens.brand.orange,
        alignItems: 'center',
        justifyContent: 'center',
    },
    hint: { ...Typography.caption, color: tokens.text.tertiary, textAlign: 'center', marginTop: 8 },
}));

export default ProfileForm;
