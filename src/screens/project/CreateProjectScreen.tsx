import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getColors } from '@/theme';
import { useTheme } from '@/context';
import { SpotlightModal } from '@/components/modals/SpotlightModal';

export function CreateProjectScreen({ navigation }: any) {
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [step, setStep] = useState(1);
    const totalSteps = 3;

    const [projectName, setProjectName] = useState('');
    const [projectCategory, setProjectCategory] = useState('');
    const [duration, setDuration] = useState('');
    const [teamCapacity, setTeamCapacity] = useState('');
    const [projectType, setProjectType] = useState<'company' | 'individual'>('individual');
    const [isPrivate, setIsPrivate] = useState(false);
    const [githubRepo, setGithubRepo] = useState('');
    const [applicationType, setApplicationType] = useState<'internal' | 'external'>('internal');
    const [externalLink, setExternalLink] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([{ id: 1, text: 'Daha önce benzer bir projede görev aldın mı?', isRequired: true }]);
    const [newQuestion, setNewQuestion] = useState('');
    
    // Privacy settings (step 3)
    const [hideProjectFromApplicant, setHideProjectFromApplicant] = useState(false);
    const [hideProfileFromCreator, setHideProfileFromCreator] = useState(false);

    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const renderHeaderButtons = () => (
        <View style={[styles.headerBtns, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity onPress={() => {
                if (step > 1) {
                    setStep(step - 1);
                } else {
                    navigation.goBack();
                }
            }} style={styles.iconBtn}>
                <Ionicons name="arrow-back" size={26} color={themeColors.text.primary} />
            </TouchableOpacity>
            <Text style={[styles.headerLogoText, { color: themeColors.text.primary }]}>TEAMLINK</Text>
            <View style={{ flexDirection: 'row', gap: 16 }}>
                <TouchableOpacity style={styles.iconBtn}>
                    <Ionicons name="search" size={24} color={themeColors.text.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Notifications')}>
                    <Ionicons name="notifications-outline" size={24} color={themeColors.text.primary} />
                </TouchableOpacity>
            </View>
        </View>
    );

    let filledFields = 0;
    let totalFields = applicationType === 'internal' ? 5 : 6;

    if (projectName.trim()) filledFields++;
    if (projectCategory.trim()) filledFields++;
    if (duration.trim()) filledFields++;
    if (teamCapacity.trim()) filledFields++;
    if (description.trim()) filledFields++;
    
    if (applicationType === 'external') {
        if (externalLink.trim()) filledFields++;
    }
    
    const progressPercent = Math.round((filledFields / totalFields) * 100);

    const renderProgressBar = () => (
        <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
                <Text style={[styles.stepText, { color: themeColors.text.primary }]}>
                    {step === 1 ? 'ADIM 1: TEMEL BİLGİLER' : step === 2 ? 'ADIM 2: DETAYLAR VE BAŞVURU' : 'ADIM 3: YAYINLA'}
                </Text>
                <Text style={[styles.percentText, { color: themeColors.text.secondary }]}>%{progressPercent} Tamamlandı</Text>
            </View>
            <View style={[styles.progressBarBg, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#E2E8F0' }]}>
                <View style={[styles.progressBarFill, { width: `${progressPercent}%`, backgroundColor: themeColors.text.primary }]} />
            </View>
        </View>
    );

    const renderStep1 = () => (
        <View style={styles.formContainer}>
            <Text style={[styles.inputLabel, { color: themeColors.text.primary }]}>Proje Adı <Text style={{ color: '#EF4444' }}>*</Text></Text>
            <TextInput
                style={[
                    styles.inputField, 
                    { 
                        backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', 
                        borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0',
                        color: themeColors.text.primary
                    }
                ]}
                value={projectName}
                onChangeText={setProjectName}
                placeholder="Örn: Kampüs Sosyal Ağı"
                placeholderTextColor={themeColors.text.muted}
            />

            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 24 }]}>Kategori <Text style={{ color: '#EF4444' }}>*</Text></Text>
            <TextInput
                style={[
                    styles.inputField, 
                    { 
                        backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', 
                        borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0',
                        color: themeColors.text.primary
                    }
                ]}
                value={projectCategory}
                onChangeText={setProjectCategory}
                placeholder="Örn: Yazılım, Tasarım, Pazarlama"
                placeholderTextColor={themeColors.text.muted}
            />
            
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 24 }]}>Proje Açıklaması <Text style={{ color: '#EF4444' }}>*</Text></Text>
            <TextInput
                style={[
                    styles.textArea, 
                    { 
                        backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', 
                        borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0',
                        color: themeColors.text.primary
                    }
                ]}
                value={description}
                onChangeText={setDescription}
                placeholder="Projenizin amacını, hedeflerini ve beklenen çıktılarını detaylı bir şekilde açıklayın..."
                placeholderTextColor={themeColors.text.muted}
                multiline
                numberOfLines={6}
                maxLength={2000}
            />
            <Text style={[styles.charCount, { color: themeColors.text.muted }]}>{description.length}/2000</Text>

            <View style={{flexDirection: 'row', gap: 16, marginTop: 16}}>
                <View style={{flex: 1}}>
                    <Text style={[styles.inputLabel, { color: themeColors.text.primary }]}>Proje Süresi</Text>
                    <TextInput
                        style={[styles.inputField, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0', color: themeColors.text.primary }]}
                        value={duration}
                        onChangeText={setDuration}
                        placeholder="Örn: 3 Ay"
                        placeholderTextColor={themeColors.text.muted}
                    />
                </View>
                <View style={{flex: 1}}>
                    <Text style={[styles.inputLabel, { color: themeColors.text.primary }]}>Kadro Kapasitesi</Text>
                    <TextInput
                        style={[styles.inputField, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0', color: themeColors.text.primary }]}
                        value={teamCapacity}
                        onChangeText={setTeamCapacity}
                        placeholder="Örn: 5"
                        keyboardType="numeric"
                        placeholderTextColor={themeColors.text.muted}
                    />
                </View>
            </View>

            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 24 }]}>Proje Tipi</Text>
            <View style={[styles.toggleContainer, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#F1F5F9', marginBottom: 24 }]}>
                <TouchableOpacity 
                    style={[styles.toggleBtn, projectType === 'individual' && [styles.toggleBtnActive, { backgroundColor: isDarkMode ? themeColors.glass.borderLight : '#FFFFFF', shadowColor: '#000', elevation: 2 }]]}
                    onPress={() => setProjectType('individual')}
                >
                    <Ionicons name="person-outline" size={18} color={projectType === 'individual' ? '#F97316' : themeColors.text.muted} />
                    <Text style={[styles.toggleBtnText, { color: projectType === 'individual' ? '#F97316' : themeColors.text.muted }]}>Bireysel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.toggleBtn, projectType === 'company' && [styles.toggleBtnActive, { backgroundColor: isDarkMode ? themeColors.glass.borderLight : '#FFFFFF', shadowColor: '#000', elevation: 2 }]]}
                    onPress={() => setProjectType('company')}
                >
                    <Ionicons name="business-outline" size={18} color={projectType === 'company' ? '#F97316' : themeColors.text.muted} />
                    <Text style={[styles.toggleBtnText, { color: projectType === 'company' ? '#F97316' : themeColors.text.muted }]}>Şirket</Text>
                </TouchableOpacity>
            </View>

            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24}}>
                <View style={{flex: 1}}>
                    <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 0 }]}>Gizli Proje</Text>
                    <Text style={[styles.sectionDesc, { color: themeColors.text.muted, fontSize: 12 }]}>Aktif edildiğinde sadece başlık ve kategori görünür, içerik ve kadro gizlenir.</Text>
                </View>
                <TouchableOpacity 
                    onPress={() => setIsPrivate(!isPrivate)}
                    style={{width: 50, height: 28, borderRadius: 14, backgroundColor: isPrivate ? '#22C55E' : (isDarkMode ? themeColors.background.secondary : '#E2E8F0'), padding: 2, justifyContent: 'center'}}
                >
                    <View style={{width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFFFFF', transform: [{translateX: isPrivate ? 22 : 0}]}} />
                </TouchableOpacity>
            </View>

            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 0 }]}>GitHub Reposu (Opsiyonel)</Text>
            <Text style={[styles.sectionDesc, { color: themeColors.text.muted, fontSize: 12, marginBottom: 8 }]}>
                Projeni GitHub'a bağlayarak diğer geliştiricilerin detaylı incelemesine açabilirsin.
            </Text>
            <TextInput
                style={[
                    styles.inputField, 
                    { 
                        backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', 
                        borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0',
                        color: themeColors.text.primary
                    }
                ]}
                value={githubRepo}
                onChangeText={setGithubRepo}
                placeholder="Örn: https://github.com/kullanici/repo"
                placeholderTextColor={themeColors.text.muted}
                autoCapitalize="none"
                keyboardType="url"
            />
        </View>
    );

    const renderStep2 = () => (
        <View style={styles.formContainer}>
            <View style={[styles.toggleContainer, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#F1F5F9' }]}>
                <TouchableOpacity 
                    style={[
                        styles.toggleBtn, 
                        applicationType === 'internal' && [styles.toggleBtnActive, { backgroundColor: isDarkMode ? themeColors.glass.borderLight : '#FFFFFF', shadowColor: '#000', elevation: 2 }]
                    ]}
                    onPress={() => setApplicationType('internal')}
                >
                    <Text style={[
                        styles.toggleBtnText, 
                        { color: applicationType === 'internal' ? themeColors.text.primary : themeColors.text.muted }
                    ]}>Hızlı Başvuru</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[
                        styles.toggleBtn, 
                        applicationType === 'external' && [styles.toggleBtnActive, { backgroundColor: isDarkMode ? themeColors.glass.borderLight : '#FFFFFF', shadowColor: '#000', elevation: 2 }]
                    ]}
                    onPress={() => setApplicationType('external')}
                >
                    <Text style={[
                        styles.toggleBtnText, 
                        { color: applicationType === 'external' ? themeColors.text.primary : themeColors.text.muted }
                    ]}>Harici Link</Text>
                </TouchableOpacity>
            </View>

            {applicationType === 'external' ? (
                <View style={{ marginTop: 24 }}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Başvuru Linkini Ekleyin</Text>
                    <Text style={[styles.sectionDesc, { color: themeColors.text.muted }]}>
                        Adaylar projenizi incelerken "Başvur" butonuna tıkladıklarında doğrudan bu bağlantıya yönlendirilecektir.
                    </Text>
                    <TextInput
                        style={[
                            styles.inputField, 
                            { 
                                backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', 
                                borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0',
                                color: themeColors.text.primary,
                                marginTop: 8
                            }
                        ]}
                        value={externalLink}
                        onChangeText={setExternalLink}
                        placeholder="Örn: https://forms.gle/... veya kariyer siteniz"
                        placeholderTextColor={themeColors.text.muted}
                        autoCapitalize="none"
                        keyboardType="url"
                    />
                </View>
            ) : (
                <View style={{ marginTop: 24 }}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Kişiselleştirilmiş Sorular</Text>
                    <Text style={[styles.sectionDesc, { color: themeColors.text.muted }]}>
                        Başvuracak adaylara özel sorular sorarak doğru yetenekleri daha kolay filtreleyin. (Uygulama İçi Başvuru)
                    </Text>

                    {questions.map((q, index) => (
                        <View key={q.id} style={[styles.questionCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
                            <Text style={[styles.questionText, { color: themeColors.text.primary }]}>({index + 1}) {q.text}</Text>
                            <View style={styles.questionActions}>
                                <TouchableOpacity style={styles.checkboxRow} onPress={() => {
                                    const newQs = [...questions];
                                    newQs[index].isRequired = !newQs[index].isRequired;
                                    setQuestions(newQs);
                                }}>
                                    <View style={[styles.checkbox, q.isRequired && { backgroundColor: themeColors.text.primary, borderColor: themeColors.text.primary }]}>
                                        {q.isRequired && <Ionicons name="checkmark" size={14} color={themeColors.background.primary} />}
                                    </View>
                                    <Text style={[styles.checkboxLabel, { color: themeColors.text.primary }]}>Zorunlu Soru</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setQuestions(questions.filter(item => item.id !== q.id))}>
                                    <Ionicons name="trash-outline" size={20} color="#EF4444" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}

                    <View style={[styles.questionCard, { backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
                        <TextInput
                            style={[styles.newQuestionInput, { color: themeColors.text.primary }]}
                            placeholder={`(${questions.length + 1}) Yeni bir soru yazın...`}
                            placeholderTextColor={themeColors.text.muted}
                            value={newQuestion}
                            onChangeText={setNewQuestion}
                            onSubmitEditing={() => {
                                if (newQuestion.trim()) {
                                    setQuestions([...questions, { id: Date.now(), text: newQuestion.trim(), isRequired: false }]);
                                    setNewQuestion('');
                                }
                            }}
                        />
                    </View>

                    <TouchableOpacity 
                        style={[styles.addQuestionBtn, { borderColor: themeColors.text.secondary }]}
                        onPress={() => {
                            if (newQuestion.trim()) {
                                setQuestions([...questions, { id: Date.now(), text: newQuestion.trim(), isRequired: false }]);
                                setNewQuestion('');
                            }
                        }}
                    >
                        <Ionicons name="add" size={20} color={themeColors.text.secondary} />
                        <Text style={[styles.addQuestionText, { color: themeColors.text.secondary }]}>Soru Ekle</Text>
                    </TouchableOpacity>

                    <View style={[styles.tipCard, { backgroundColor: 'rgba(0, 102, 153, 0.08)' }]}>
                        <Ionicons name="bulb" size={20} color="#006699" style={{ marginTop: 2 }} />
                        <Text style={[styles.tipText, { color: '#006699' }]}>
                            <Text style={{ fontFamily: 'Syne-Bold' }}>İpucu: </Text>
                            Doğru sorular sormak, projeniz için en uygun takım arkadaşlarını bulma oranınızı %40 artırır.
                        </Text>
                    </View>
                </View>
            )}
        </View>
    );

    const renderStep3 = () => (
        <View style={styles.formContainer}>
            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Projenizi Yayınlamaya Hazırsınız!</Text>
            <Text style={[styles.sectionDesc, { color: themeColors.text.muted }]}>
                Proje bilgilerinizi başarıyla doldurdunuz. Yayınla butonuna bastıktan sonra tüm kullanıcılar projenizi Keşfet sayfasında görebilecek.
            </Text>

            <View style={{ marginTop: 32 }}>
                <Text style={[styles.sectionTitle, { color: themeColors.text.primary, fontSize: 16 }]}>Gelişmiş Gizlilik</Text>
                
                <TouchableOpacity 
                    style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16, gap: 12 }}
                    onPress={() => setHideProjectFromApplicant(!hideProjectFromApplicant)}
                >
                    <View style={[styles.checkbox, hideProjectFromApplicant && styles.checkboxActive]}>
                        {hideProjectFromApplicant && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                    </View>
                    <Text style={{ flex: 1, color: themeColors.text.primary, fontFamily: 'DMSans-Medium', fontSize: 14 }}>
                        Proje bilgilerini başvuran kişiden gizlemek istiyor musunuz?
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={{ flexDirection: 'row', alignItems: 'center', marginTop: 24, gap: 12 }}
                    onPress={() => setHideProfileFromCreator(!hideProfileFromCreator)}
                >
                    <View style={[styles.checkbox, hideProfileFromCreator && styles.checkboxActive]}>
                        {hideProfileFromCreator && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                    </View>
                    <Text style={{ flex: 1, color: themeColors.text.primary, fontFamily: 'DMSans-Medium', fontSize: 14 }}>
                        Profil bilgilerini yalnızca başvuru formu hazırlayan kişiden gizlemek istiyor musunuz?
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', marginTop: 40, opacity: 0.8 }}>
                <Ionicons name="rocket-outline" size={100} color={themeColors.text.secondary} />
            </View>
        </View>
    );

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1);
        } else {
            setShowSuccessModal(true);
        }
    };

    if (showSuccessModal) {
        return (
            <SpotlightModal 
                visible={showSuccessModal}
                type="published"
                onClose={() => {
                    setShowSuccessModal(false);
                    navigation.goBack();
                }}
            />
        );
    }

    return (
        <KeyboardAvoidingView 
            style={[styles.container, { backgroundColor: themeColors.background.primary }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {renderHeaderButtons()}
            
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }} keyboardShouldPersistTaps="handled">
                {renderProgressBar()}
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}
            </ScrollView>

            <View style={[styles.bottomBar, { paddingBottom: insets.bottom || 24, backgroundColor: isDarkMode ? themeColors.background.secondary : '#FFFFFF', borderTopColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]}>
                <TouchableOpacity 
                    style={[styles.backBtn, { borderColor: isDarkMode ? themeColors.glass.borderLight : '#E2E8F0' }]} 
                    onPress={() => {
                        if (step > 1) {
                            setStep(step - 1);
                        } else {
                            navigation.goBack();
                        }
                    }}
                >
                    <Text style={[styles.backBtnText, { color: themeColors.text.primary }]}>{step === 1 ? 'İptal' : 'Geri'}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.nextBtn, { backgroundColor: themeColors.text.primary }]} onPress={handleNext}>
                    <Text style={[styles.nextBtnText, { color: themeColors.background.primary }]}>
                        {step === totalSteps ? 'Yayınla' : 'Devam Et'}
                    </Text>
                    {step !== totalSteps && (
                        <Ionicons name="arrow-forward" size={18} color={themeColors.background.primary} style={{ marginLeft: 8 }} />
                    )}
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    headerBtns: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingBottom: 12,
    },
    iconBtn: { padding: 4 },
    headerLogoText: {
        fontFamily: 'Syne-Bold',
        fontSize: 20,
        letterSpacing: 0.5,
    },
    progressContainer: {
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 24,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    stepText: {
        fontFamily: 'Syne-Bold',
        fontSize: 14,
        letterSpacing: 0.5,
    },
    percentText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 13,
    },
    progressBarBg: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    formContainer: {
        paddingHorizontal: 24,
    },
    inputLabel: {
        fontFamily: 'DMSans-Medium',
        fontSize: 15,
        marginBottom: 8,
    },
    inputField: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        fontFamily: 'DMSans-Regular',
        fontSize: 15,
    },
    textArea: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        fontFamily: 'DMSans-Regular',
        fontSize: 15,
        textAlignVertical: 'top',
        height: 140,
    },
    charCount: {
        fontFamily: 'DMSans-Regular',
        fontSize: 12,
        textAlign: 'right',
        marginTop: 6,
        marginBottom: 32,
    },
    toggleContainer: {
        flexDirection: 'row',
        padding: 4,
        borderRadius: 12,
        marginBottom: 8,
    },
    toggleBtn: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 8,
    },
    toggleBtnActive: {
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    toggleBtnText: {
        fontFamily: 'Syne-Bold',
        fontSize: 14,
    },
    sectionTitle: {
        fontFamily: 'Syne-Bold',
        fontSize: 18,
        marginBottom: 6,
    },
    sectionDesc: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 20,
    },
    questionCard: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },
    questionText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 15,
        marginBottom: 16,
    },
    questionActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 6,
        borderWidth: 1.5,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    checkboxLabel: {
        fontFamily: 'DMSans-Medium',
        fontSize: 14,
    },
    newQuestionInput: {
        fontFamily: 'DMSans-Regular',
        fontSize: 15,
        padding: 0,
    },
    addQuestionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderRadius: 12,
        marginBottom: 24,
    },
    addQuestionText: {
        fontFamily: 'Syne-Bold',
        fontSize: 15,
        marginLeft: 8,
    },
    tipCard: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 12,
        alignItems: 'flex-start',
    },
    tipText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        flex: 1,
        marginLeft: 12,
        lineHeight: 22,
    },
    bottomBar: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        paddingTop: 16,
        borderTopWidth: 1,
    },
    backBtn: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 16,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    backBtnText: {
        fontFamily: 'Syne-Bold',
        fontSize: 15,
    },
    nextBtn: {
        flex: 2,
        flexDirection: 'row',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    nextBtnText: {
        fontFamily: 'Syne-Bold',
        fontSize: 15,
    }
});
