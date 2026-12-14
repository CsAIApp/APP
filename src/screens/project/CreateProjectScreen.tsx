import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Modal,
    Animated,
    Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { getColors, Typography } from '@/theme';
import { useTheme } from '@/context';
import { useGlobalState, Project } from '@/context/GlobalStateContext';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';
import { isApiConfigured } from '@/api/client';
import { createProject } from '@/api/data';

// Strict Validation Regexes
const PROJECT_NAME_REGEX = /^[\p{L}\p{N}\s\-_.,!()]+$/u;
const CATEGORY_REGEX = /^[\p{L}\s\-/]+$/u;
const POSITIVE_INT_REGEX = /^[1-9][0-9]*$/;
const GITHUB_URL_REGEX = /^(https?:\/\/)?(www\.)?github\.com\/[a-zA-Z0-9_-]+\/[a-zA-Z0-9_.-]+\/?$/;
const EXTERNAL_URL_REGEX = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;

const PREDEFINED_CATEGORIES = [
    'Yazılım',
    'Yapay Zeka',
    'Mobil Uygulama',
    'Tasarım / UI-UX',
    'Veri Bilimi',
    'Siber Güvenlik',
    'Oyun Geliştirme',
    'Pazarlama',
];

const EVALUATION_TYPES = [
    'Kısa Süreli Proje ile Stajyer Değerlendirme',
    'Mezun Aday Havuzu',
    'Şirket İçi AR-GE',
] as const;

type DurationUnit = 'Gün' | 'Hafta' | 'Ay';

interface CustomQuestion {
    id: number;
    text: string;
    isRequired: boolean;
}

export function CreateProjectScreen({ navigation }: any) {
    const styles = useStyles();
    const tokens = useTokens();
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const { state, setState, refresh } = useGlobalState();
    const themeColors = getColors(isDarkMode);

    const [step, setStep] = useState(1);
    const totalSteps = 3;

    // Step 1 States
    const [projectName, setProjectName] = useState('');
    const [category, setCategory] = useState('');
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [durationUnit, setDurationUnit] = useState<DurationUnit>('Ay');
    const [capacity, setCapacity] = useState('');
    const [projectType, setProjectType] = useState<'company' | 'individual'>('individual');
    const [companyName, setCompanyName] = useState('');
    const [evaluationType, setEvaluationType] = useState<string>(EVALUATION_TYPES[0]);
    const [isPrivate, setIsPrivate] = useState(false);
    const [requireNda, setRequireNda] = useState(false);
    const [githubUrl, setGithubUrl] = useState('');
    // Kimi arıyor + aranan roller (Keşfet ve eşleşmede kullanılır)
    const [seekingType, setSeekingType] = useState<'project' | 'company' | 'hackathon'>('project');
    const [roles, setRoles] = useState<string[]>([]);
    const [roleInput, setRoleInput] = useState('');
    const [publishError, setPublishError] = useState<string | null>(null);

    // Step 2 States
    const [applicationType, setApplicationType] = useState<'internal' | 'external'>('internal');
    const [externalUrl, setExternalUrl] = useState('');
    const [customQuestions, setCustomQuestions] = useState<CustomQuestion[]>([]);
    const [newQuestion, setNewQuestion] = useState('');
    const [questionError, setQuestionError] = useState('');
    const [aiSuggestedQuestions, setAiSuggestedQuestions] = useState<string[]>([]);

    // Step 3 States (Privacy & Final Checks)
    const [hideProjectFromApplicant, setHideProjectFromApplicant] = useState(false);
    const [hideProfileFromCreator, setHideProfileFromCreator] = useState(false);

    // Publish 3-Stage Sequence Modal States
    const [isPublishing, setIsPublishing] = useState(false);
    const [publishStage, setPublishStage] = useState<1 | 2 | 3>(1);
    const progressAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const textFadeAnim = useRef(new Animated.Value(1)).current;
    const textSlideAnim = useRef(new Animated.Value(0)).current;

    // ==========================================
    // 1. STRICT INPUT HANDLERS & VALIDATION
    // ==========================================

    const handleProjectNameChange = (val: string) => {
        // Cannot start with whitespace; only allow letters, numbers, spaces, and basic punctuation
        const noLeadingSpace = val.replace(/^\s+/, '');
        const filtered = noLeadingSpace.replace(/[^\p{L}\p{N}\s\-_.,!()]/gu, '');
        setProjectName(filtered.slice(0, 60));
    };

    const handleCategoryChange = (val: string) => {
        // Only alphabetic characters, spaces, hyphen, slash. Block numbers.
        const noLeadingSpace = val.replace(/^\s+/, '');
        const filtered = noLeadingSpace.replace(/[^\p{L}\s\-/]/gu, '');
        setCategory(filtered.slice(0, 40));
    };

    const handleDescriptionChange = (val: string) => {
        setDescription(val.slice(0, 2000));
    };

    const handleDurationChange = (val: string) => {
        const cleaned = val.replace(/[^0-9]/g, '');
        if (!cleaned) {
            setDuration('');
            return;
        }
        const parsed = parseInt(cleaned, 10);
        if (isNaN(parsed) || parsed <= 0) {
            setDuration('');
            return;
        }
        const maxLimit = durationUnit === 'Gün' ? 365 : 60;
        const clamped = Math.min(parsed, maxLimit);
        setDuration(String(clamped).slice(0, 3));
    };

    const handleDurationUnitChange = (unit: DurationUnit) => {
        setDurationUnit(unit);
        if (duration) {
            const parsed = parseInt(duration, 10);
            const maxLimit = unit === 'Gün' ? 365 : 60;
            if (!isNaN(parsed) && parsed > maxLimit) {
                setDuration(String(maxLimit));
            }
        }
    };

    const handleCapacityChange = (val: string) => {
        const cleaned = val.replace(/[^0-9]/g, '').replace(/^0+/, '');
        if (!cleaned) {
            setCapacity('');
            return;
        }
        const parsed = parseInt(cleaned, 10);
        if (isNaN(parsed) || parsed < 1) {
            setCapacity('');
            return;
        }
        const clamped = Math.min(parsed, 100);
        setCapacity(String(clamped).slice(0, 3));
    };

    const handleGithubUrlChange = (val: string) => {
        setGithubUrl(val.trim().slice(0, 255));
    };

    const handleExternalUrlChange = (val: string) => {
        setExternalUrl(val.trim().slice(0, 500));
    };

    // Field-level Validity Checks
    const isProjectNameValid = useMemo(() => {
        const trimmed = projectName.trim();
        return (
            trimmed.length >= 3 &&
            projectName.length <= 60 &&
            !/^\s/.test(projectName) &&
            PROJECT_NAME_REGEX.test(trimmed)
        );
    }, [projectName]);

    const isCategoryValid = useMemo(() => {
        const trimmed = category.trim();
        return (
            trimmed.length >= 2 &&
            category.length <= 40 &&
            CATEGORY_REGEX.test(trimmed)
        );
    }, [category]);

    const isDescriptionValid = useMemo(() => {
        const trimmed = description.trim();
        return trimmed.length >= 20 && description.length <= 2000;
    }, [description]);

    const isDurationValid = useMemo(() => {
        if (!POSITIVE_INT_REGEX.test(duration)) return false;
        const num = parseInt(duration, 10);
        const maxLimit = durationUnit === 'Gün' ? 365 : 60;
        return !isNaN(num) && num >= 1 && num <= maxLimit;
    }, [duration, durationUnit]);

    const isCapacityValid = useMemo(() => {
        if (!POSITIVE_INT_REGEX.test(capacity)) return false;
        const num = parseInt(capacity, 10);
        return !isNaN(num) && num >= 1 && num <= 100;
    }, [capacity]);

    const isCompanyValid = useMemo(() => {
        if (projectType !== 'company') return true;
        return companyName.trim().length >= 2 && companyName.length <= 80 && Boolean(evaluationType);
    }, [projectType, companyName, evaluationType]);

    const isGithubUrlValid = useMemo(() => {
        if (!githubUrl.trim()) return true; // Optional
        return GITHUB_URL_REGEX.test(githubUrl.trim());
    }, [githubUrl]);

    const isExternalUrlValid = useMemo(() => {
        const trimmed = externalUrl.trim();
        return trimmed.length > 0 && trimmed.length <= 500 && EXTERNAL_URL_REGEX.test(trimmed);
    }, [externalUrl]);

    const validCustomQuestions = useMemo(() => {
        return customQuestions.filter(
            (q) => q.text.trim().length >= 10 && q.text.trim().length <= 250
        );
    }, [customQuestions]);

    const isStep1Valid = useMemo(() => {
        return (
            isProjectNameValid &&
            isCategoryValid &&
            isDescriptionValid &&
            isDurationValid &&
            isCapacityValid &&
            isCompanyValid &&
            isGithubUrlValid
        );
    }, [
        isProjectNameValid,
        isCategoryValid,
        isDescriptionValid,
        isDurationValid,
        isCapacityValid,
        isCompanyValid,
        isGithubUrlValid,
    ]);

    const isStep2Valid = useMemo(() => {
        if (applicationType === 'internal') {
            return validCustomQuestions.length >= 1;
        }
        return isExternalUrlValid;
    }, [applicationType, validCustomQuestions, isExternalUrlValid]);

    // ==========================================
    // 2. DYNAMIC PROGRESS BAR (useMemo)
    // ==========================================
    const progressPercent = useMemo(() => {
        // If optional githubUrl is filled but invalid, block/halt progress calculation
        if (githubUrl.trim().length > 0 && !isGithubUrlValid) {
            let partial = 0;
            if (isProjectNameValid) partial += 10;
            if (isCategoryValid) partial += 10;
            if (isDescriptionValid) partial += 10;
            if (isDurationValid) partial += 10;
            return Math.min(partial, 40);
        }

        let score = 0;

        // Step 1: Total Weight 50% (10% each for the 5 core fields)
        if (isProjectNameValid) score += 10;
        if (isCategoryValid) score += 10;
        if (isDescriptionValid) score += 10;
        if (isDurationValid) score += 10;
        if (isCapacityValid && isCompanyValid) score += 10;

        // While on Step 1, cap maximum at 50%
        if (step === 1) {
            return Math.min(score, 50);
        }

        // Step 2: Total Weight +35% (Total 85%)
        if (isStep1Valid && isStep2Valid) {
            score += 35;
        }

        if (step === 2) {
            return Math.min(score, 85);
        }

        // Step 3: Total Weight +15% (Total 100%)
        if (step === 3 && isStep1Valid && isStep2Valid) {
            score += 15;
        }

        return Math.min(score, 100);
    }, [
        step,
        isProjectNameValid,
        isCategoryValid,
        isDescriptionValid,
        isDurationValid,
        isCapacityValid,
        isCompanyValid,
        githubUrl,
        isGithubUrlValid,
        isStep1Valid,
        isStep2Valid,
    ]);

    // ==========================================
    // 4. AI QUESTION SUGGESTION GENERATOR
    // ==========================================
    const handleGenerateAiQuestions = () => {
        const nameLower = projectName.toLowerCase();
        const catLower = category.toLowerCase();
        const descLower = description.toLowerCase();
        const combined = `${nameLower} ${catLower} ${descLower}`;

        const displayTitle = projectName.trim() || 'bu proje';
        let suggestions: string[] = [];

        if (
            combined.includes('sel') ||
            combined.includes('afet') ||
            combined.includes('deprem') ||
            combined.includes('sensör') ||
            combined.includes('harita') ||
            combined.includes('acil')
        ) {
            suggestions = [
                `${displayTitle} kapsamında gerçek zamanlı sensör/meteoroloji verisi işleme veya harita tabanlı erken uyarı sistemlerinde deneyiminiz var mı?`,
                'Kriz ve afet anlarında yüksek trafikli bildirim (push notification) ve çevrimdışı (offline-first) senaryoları nasıl kurgularsınız?',
                'Coğrafi bilgi sistemleri (GIS) veya konum tabanlı mobil servislerle daha önce hangi projelerde çalıştınız?',
            ];
        } else if (
            combined.includes('yapay zeka') ||
            combined.includes('ai') ||
            combined.includes('veri') ||
            combined.includes('model') ||
            combined.includes('llm')
        ) {
            suggestions = [
                `${displayTitle} projesinde kullanılacak veri ön işleme ve model entegrasyonu süreçlerinde hangi Python/ML kütüphanelerine hakimsiniz?`,
                'LLM API entegrasyonu, prompt mühendisliği veya model performans optimizasyonu konusunda çözdüğünüz en zorlu teknik problem neydi?',
                'Gerçek kullanıcı verileriyle çalışan bir yapay zeka sisteminde doğruluk ve gecikme (latency) dengesini nasıl sağlarsınız?',
            ];
        } else if (
            combined.includes('tasarım') ||
            combined.includes('ui') ||
            combined.includes('ux') ||
            combined.includes('figma')
        ) {
            suggestions = [
                `${displayTitle} için kullanıcı araştırması ve wireframe aşamasından yüksek sadakatli (high-fidelity) prototipe geçiş sürecinizi nasıl yönetirsiniz?`,
                'Figma üzerinde tasarım sistemi (Design System) ve bileşen kütüphanesi oluşturma konusundaki deneyiminizden bahseder misiniz?',
                'Geliştirici ekiple tasarım teslimi (handoff) sırasında kullanılabilirlik standartlarını korumak için hangi yöntemleri izliyorsunuz?',
            ];
        } else if (
            combined.includes('mobil') ||
            combined.includes('react native') ||
            combined.includes('flutter') ||
            combined.includes('ios') ||
            combined.includes('android') ||
            combined.includes('yazılım')
        ) {
            suggestions = [
                `${displayTitle} projesinin mimarisinde state yönetimi, API entegrasyonu ve performans optimizasyonu için hangi teknolojileri tercih edersiniz?`,
                'Uçtan uca geliştirdiğiniz veya katkıda bulunduğunuz benzer ölçekli bir yazılım projesinde karşılaştığınız en kritik senaryo neydi?',
                'Git iş akışları (PR, code review) ve çevik (Agile/Scrum) takım içi iletişim süreçlerindeki çalışma disiplininizi nasıl tanımlarsınız?',
            ];
        } else {
            suggestions = [
                `${displayTitle} (${category.trim() || 'Genel'}) projesinin hedeflerine ulaşması için ilk 4 haftada hangi somut çıktıları üretmeyi planlarsınız?`,
                'Daha önce benzer bir alanda takım içinde üstlendiğiniz sorumluluklardan ve çözdüğünüz kritik bir problemden bahseder misiniz?',
                `Haftalık olarak ${duration || '3'} ${durationUnit} boyunca bu projeye ayırabileceğiniz net zaman ve çalışma düzeniniz nedir?`,
            ];
        }

        setAiSuggestedQuestions(suggestions);
    };

    const handleSelectAiQuestion = (qText: string) => {
        const trimmed = qText.trim().slice(0, 250);
        if (trimmed.length < 10) return;
        if (customQuestions.some((q) => q.text === trimmed)) return;

        setCustomQuestions((prev) => [
            ...prev,
            { id: Date.now() + Math.floor(Math.random() * 1000), text: trimmed, isRequired: true },
        ]);
        setAiSuggestedQuestions((prev) => prev.filter((item) => item !== qText));
        setQuestionError('');
    };

    const handleAddCustomQuestion = () => {
        const trimmed = newQuestion.trim();
        if (trimmed.length < 10) {
            setQuestionError('Soru metni en az 10 karakter olmalıdır.');
            return;
        }
        if (trimmed.length > 250) {
            setQuestionError('Soru metni en fazla 250 karakter olabilir.');
            return;
        }
        setCustomQuestions((prev) => [
            ...prev,
            { id: Date.now(), text: trimmed, isRequired: true },
        ]);
        setNewQuestion('');
        setQuestionError('');
    };

    // ==========================================
    // 6. TIMED PUBLISH SEQUENCE & NAVIGATION
    // ==========================================
    useEffect(() => {
        if (!isPublishing) return;

        setPublishStage(1);
        progressAnim.setValue(0);
        textFadeAnim.setValue(1);
        textSlideAnim.setValue(0);

        // Smooth horizontal progress bar animation across ~13.5 seconds
        Animated.timing(progressAnim, {
            toValue: 1,
            duration: 13500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: false,
        }).start();

        // Subtle pulse loop
        const pulseLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.08,
                    duration: 900,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 0.95,
                    duration: 900,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        );
        pulseLoop.start();

        // 10. Saniye: FadeIn / SlideUp transition to Stage 2
        const stage2Timer = setTimeout(() => {
            Animated.parallel([
                Animated.timing(textFadeAnim, {
                    toValue: 0,
                    duration: 220,
                    useNativeDriver: true,
                }),
                Animated.timing(textSlideAnim, {
                    toValue: -12,
                    duration: 220,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                setPublishStage(2);
                textSlideAnim.setValue(16);
                Animated.parallel([
                    Animated.timing(textFadeAnim, {
                        toValue: 1,
                        duration: 380,
                        easing: Easing.out(Easing.cubic),
                        useNativeDriver: true,
                    }),
                    Animated.timing(textSlideAnim, {
                        toValue: 0,
                        duration: 380,
                        easing: Easing.out(Easing.cubic),
                        useNativeDriver: true,
                    }),
                ]).start();
            });
        }, 10000);

        // İşlem Tamamlandığında (On Success): Show "Artık Panodasınız!", wait 1.5s, reset to Main (Pano)
        const stage3Timer = setTimeout(() => {
            pulseLoop.stop();
            pulseAnim.setValue(1);
            textSlideAnim.setValue(14);
            textFadeAnim.setValue(0);
            setPublishStage(3);

            Animated.parallel([
                Animated.timing(textFadeAnim, {
                    toValue: 1,
                    duration: 320,
                    useNativeDriver: true,
                }),
                Animated.timing(textSlideAnim, {
                    toValue: 0,
                    duration: 320,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 13500);

        const navTimer = setTimeout(() => {
            setIsPublishing(false);
            navigation.reset({
                index: 0,
                routes: [{ name: 'Main' }],
            });
        }, 15000); // 13.5s + 1.5s wait on "Artık Panodasınız!"

        return () => {
            clearTimeout(stage2Timer);
            clearTimeout(stage3Timer);
            clearTimeout(navTimer);
            pulseLoop.stop();
        };
    }, [isPublishing]);

    const handleNext = () => {
        if (step === 1) {
            if (!isStep1Valid) return;
            setStep(2);
        } else if (step === 2) {
            if (!isStep2Valid) return;
            setStep(3);
        } else {
            if (!isStep1Valid || !isStep2Valid) return;

            // Save new project to GlobalStateContext before starting publish sequence
            const newProject: Project = {
                id: `p_${Date.now()}`,
                name: projectName.trim(),
                category: category.trim(),
                status: 'active',
                description: description.trim(),
                ownerId: state.user?.id || 'me',
                ownerName:
                    projectType === 'company' && companyName.trim()
                        ? companyName.trim()
                        : state.user?.name || '',
                roles: [{ title: 'Takım Üyesi', level: 'Orta', open: true }],
                stack: [category.trim()],
                members: [
                    {
                        id: state.user?.id || 'me',
                        name: state.user?.name || '',
                        role: 'Proje Sahibi',
                    },
                ],
                teamSize: 1,
                teamCapacity: parseInt(capacity, 10),
                duration: `${duration} ${durationUnit}`,
                isPrivate,
                requireNda: projectType === 'company' ? requireNda : false,
                projectType,
                companyName: projectType === 'company' ? companyName.trim() : undefined,
                evaluationType: projectType === 'company' ? evaluationType : undefined,
                githubRepo: githubUrl.trim() || undefined,
                externalLink: applicationType === 'external' ? externalUrl.trim() : undefined,
                customQuestions: applicationType === 'internal' ? validCustomQuestions : undefined,
                hideProjectFromApplicant,
                hideProfileFromCreator,
                admins: [state.user?.id || 'me'],
                applicants: [],
                createdAt: Date.now(),
            };

            const projectRoles = roles.length ? roles : ['Takım Üyesi'];
            newProject.roles = projectRoles.map((title) => ({ title, level: '', open: true }));
            newProject.seekingType = seekingType;

            if (!isApiConfigured) {
                setState({
                    projects: [newProject, ...state.projects],
                    myProjects: [newProject, ...state.myProjects],
                });
                setIsPublishing(true);
                return;
            }

            // Gerçek sunucu: projeyi kaydet, sonra listeyi tazele
            setPublishError(null);
            createProject({
                title: newProject.name,
                description: newProject.description,
                category: newProject.category,
                technologies: newProject.stack,
                candidateQuestions: (validCustomQuestions ?? []).map((q: any) => q.text),
                externalLink: newProject.externalLink,
                seekingType,
                roles: projectRoles,
            })
                .then(() => {
                    refresh().catch(() => {});
                    setIsPublishing(true);
                })
                .catch((e: any) => setPublishError(e?.message || 'Proje kaydedilemedi. Tekrar dene.'));
        }
    };

    const isNextDisabled =
        (step === 1 && !isStep1Valid) ||
        (step === 2 && !isStep2Valid) ||
        (step === 3 && (!isStep1Valid || !isStep2Valid));

    // ==========================================
    // RENDER SECTIONS
    // ==========================================

    const renderHeaderButtons = () => (
        <View style={[styles.headerBtns, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity
                onPress={() => {
                    if (step > 1) {
                        setStep(step - 1);
                    } else {
                        navigation.goBack();
                    }
                }}
                style={styles.iconBtn}
            >
                <Ionicons name="arrow-back" size={26} color={themeColors.text.primary} />
            </TouchableOpacity>
            <Text style={[styles.headerLogoText, { color: themeColors.text.primary }]}>TEAMLINK</Text>
            <View style={{ flexDirection: 'row', gap: 16 }}>
                <TouchableOpacity style={styles.iconBtn}>
                    <Ionicons name="search" size={24} color={themeColors.text.primary} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.iconBtn}
                    onPress={() => navigation.navigate('Notifications')}
                >
                    <Ionicons name="notifications-outline" size={24} color={themeColors.text.primary} />
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderProgressBar = () => (
        <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
                <Text style={[styles.stepText, { color: themeColors.text.primary }]}>
                    {step === 1
                        ? 'ADIM 1: TEMEL BİLGİLER'
                        : step === 2
                        ? 'ADIM 2: DETAYLAR VE BAŞVURU'
                        : 'ADIM 3: YAYINLA'}
                </Text>
                <Text style={[styles.percentText, { color: tokens.brand.orange }]}>
                    %{progressPercent} Tamamlandı
                </Text>
            </View>
            <View
                style={[
                    styles.progressBarBg,
                    { backgroundColor: isDarkMode ? themeColors.background.secondary : tokens.border.subtle },
                ]}
            >
                <View
                    style={[
                        styles.progressBarFill,
                        {
                            width: `${progressPercent}%`,
                            backgroundColor: progressPercent === 100 ? tokens.semantic.success : tokens.brand.orange,
                        },
                    ]}
                />
            </View>
        </View>
    );

    const renderStep1 = () => (
        <View style={styles.formContainer}>
            {/* Proje Adı */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary }]}>
                Proje Adı <Text style={{ color: tokens.semantic.danger }}>*</Text>
            </Text>
            <TextInput
                style={[
                    styles.inputField,
                    {
                        backgroundColor: tokens.bg.surface,
                        borderColor:
                            projectName.length > 0 && !isProjectNameValid
                                ? tokens.semantic.danger
                                : isDarkMode
                                ? themeColors.glass.borderLight
                                : tokens.border.subtle,
                        color: themeColors.text.primary,
                    },
                ]}
                value={projectName}
                onChangeText={handleProjectNameChange}
                placeholder="Örn: Kampüs Sosyal Ağı"
                placeholderTextColor={themeColors.text.muted}
                maxLength={60}
            />
            {projectName.length > 0 && !isProjectNameValid && (
                <Text style={styles.errorText}>
                    Proje adı en az 3, en fazla 60 karakter olmalı ve boşlukla başlamamalıdır.
                </Text>
            )}

            {/* Kategori (Dropdown + Alfabetik Input) */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 20 }]}>
                Kategori <Text style={{ color: tokens.semantic.danger }}>*</Text>
            </Text>
            <View style={{ position: 'relative' }}>
                <TextInput
                    style={[
                        styles.inputField,
                        {
                            backgroundColor: tokens.bg.surface,
                            borderColor:
                                category.length > 0 && !isCategoryValid
                                    ? tokens.semantic.danger
                                    : isDarkMode
                                    ? themeColors.glass.borderLight
                                    : tokens.border.subtle,
                            color: themeColors.text.primary,
                            paddingRight: 44,
                        },
                    ]}
                    value={category}
                    onChangeText={handleCategoryChange}
                    onFocus={() => setShowCategoryDropdown(true)}
                    placeholder="Kategori seçin veya yazın (Örn: Yazılım)"
                    placeholderTextColor={themeColors.text.muted}
                    maxLength={40}
                />
                <TouchableOpacity
                    style={styles.dropdownToggleIcon}
                    onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
                >
                    <Ionicons
                        name={showCategoryDropdown ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color={themeColors.text.muted}
                    />
                </TouchableOpacity>
            </View>
            {showCategoryDropdown && (
                <View
                    style={[
                        styles.categoryChipsWrapper,
                        {
                            backgroundColor: tokens.bg.surface,
                            borderColor: tokens.border.subtle,
                        },
                    ]}
                >
                    {PREDEFINED_CATEGORIES.map((catItem) => {
                        const selected = category.trim().toLowerCase() === catItem.toLowerCase();
                        return (
                            <TouchableOpacity
                                key={catItem}
                                style={[
                                    styles.categoryChip,
                                    {
                                        backgroundColor: selected
                                            ? tokens.brand.orange
                                            : isDarkMode
                                            ? tokens.bg.elevated
                                            : tokens.bg.surface,
                                        borderColor: selected ? tokens.brand.orange : tokens.border.strong,
                                    },
                                ]}
                                onPress={() => {
                                    setCategory(catItem);
                                    setShowCategoryDropdown(false);
                                }}
                            >
                                <Text
                                    style={[
                                        styles.categoryChipText,
                                        { color: selected ? tokens.text.onAccent : themeColors.text.primary },
                                    ]}
                                >
                                    {catItem}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            )}
            {category.length > 0 && !isCategoryValid && (
                <Text style={styles.errorText}>
                    Kategori yalnızca harf içermelidir (en az 2, en fazla 40 karakter).
                </Text>
            )}

            {/* Proje Açıklaması */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 20 }]}>
                Proje Açıklaması <Text style={{ color: tokens.semantic.danger }}>*</Text>
            </Text>
            <View>
                <TextInput
                    style={[
                        styles.textArea,
                        {
                            backgroundColor: tokens.bg.surface,
                            borderColor:
                                description.length > 0 && !isDescriptionValid
                                    ? tokens.semantic.danger
                                    : isDarkMode
                                    ? themeColors.glass.borderLight
                                    : tokens.border.subtle,
                            color: themeColors.text.primary,
                        },
                    ]}
                    value={description}
                    onChangeText={handleDescriptionChange}
                    placeholder="Projenizin amacını, hedeflerini ve beklenen çıktılarını detaylı bir şekilde açıklayın (En az 20 karakter)..."
                    placeholderTextColor={themeColors.text.muted}
                    multiline
                    numberOfLines={6}
                    maxLength={2000}
                />
                <View style={styles.descriptionFooter}>
                    {description.length > 0 && !isDescriptionValid ? (
                        <Text style={[styles.errorText, { marginTop: 0, flex: 1 }]}>
                            En az 20 karakter girilmelidir ({20 - description.trim().length} karakter kaldı).
                        </Text>
                    ) : (
                        <View style={{ flex: 1 }} />
                    )}
                    <Text style={[styles.charCount, { color: themeColors.text.muted }]}>
                        {description.length}/2000
                    </Text>
                </View>
            </View>

            {/* Proje Süresi: label on its own line, number input + unit selector below */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 12 }]}>
                Proje Süresi <Text style={{ color: tokens.semantic.danger }}>*</Text>
            </Text>
            <View style={styles.durationRow}>
                <TextInput
                    style={[
                        styles.inputField,
                        styles.durationInput,
                        {
                            backgroundColor: tokens.bg.surface,
                            borderColor: tokens.border.subtle,
                            color: themeColors.text.primary,
                        },
                    ]}
                    value={duration}
                    onChangeText={handleDurationChange}
                    placeholder={durationUnit === 'Gün' ? 'Örn: 90' : 'Örn: 3'}
                    keyboardType="number-pad"
                    maxLength={3}
                    placeholderTextColor={themeColors.text.muted}
                    accessibilityHint={`En fazla ${durationUnit === 'Gün' ? 365 : 60} ${durationUnit.toLocaleLowerCase('tr-TR')}`}
                />
                <View
                    style={[
                        styles.unitPills,
                        { backgroundColor: tokens.bg.surface, borderColor: tokens.border.subtle },
                    ]}
                    accessibilityRole="radiogroup"
                >
                    {(['Gün', 'Hafta', 'Ay'] as DurationUnit[]).map((u) => {
                        const selected = durationUnit === u;
                        return (
                            <TouchableOpacity
                                key={u}
                                onPress={() => handleDurationUnitChange(u)}
                                accessibilityRole="radio"
                                accessibilityState={{ selected }}
                                style={[
                                    styles.unitPill,
                                    selected && { backgroundColor: tokens.brand.orange },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.unitPillText,
                                        { color: selected ? tokens.text.onAccent : themeColors.text.secondary },
                                    ]}
                                >
                                    {u}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
            <Text style={[styles.fieldHint, { color: themeColors.text.muted }]}>
                En fazla {durationUnit === 'Gün' ? 365 : 60} {durationUnit.toLocaleLowerCase('tr-TR')}
            </Text>

            {/* Kadro Kapasitesi */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 20 }]}>
                Kadro Kapasitesi <Text style={{ color: tokens.semantic.danger }}>*</Text>
            </Text>
            <TextInput
                style={[
                    styles.inputField,
                    {
                        backgroundColor: tokens.bg.surface,
                        borderColor: tokens.border.subtle,
                        color: themeColors.text.primary,
                    },
                ]}
                value={capacity}
                onChangeText={handleCapacityChange}
                placeholder="Örn: 5 (1-100)"
                keyboardType="number-pad"
                maxLength={3}
                placeholderTextColor={themeColors.text.muted}
            />

            {/* 3. Proje Tipi Segmented Control */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 24 }]}>
                Proje Tipi
            </Text>
            <View
                style={[
                    styles.toggleContainer,
                    {
                        backgroundColor: tokens.bg.surface,
                        marginBottom: 16,
                    },
                ]}
            >
                <TouchableOpacity
                    style={[
                        styles.toggleBtn,
                        projectType === 'individual' && [
                            styles.toggleBtnActive,
                            {
                                backgroundColor: isDarkMode
                                    ? themeColors.glass.borderLight
                                    : tokens.bg.surface,
                                shadowColor: '#000',
                                elevation: 2,
                            },
                        ],
                    ]}
                    onPress={() => setProjectType('individual')}
                >
                    <Ionicons
                        name="person-outline"
                        size={18}
                        color={projectType === 'individual' ? tokens.brand.orange : themeColors.text.muted}
                    />
                    <Text
                        style={[
                            styles.toggleBtnText,
                            {
                                color:
                                    projectType === 'individual'
                                        ? tokens.brand.orange
                                        : themeColors.text.muted,
                            },
                        ]}
                    >
                        Bireysel
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.toggleBtn,
                        projectType === 'company' && [
                            styles.toggleBtnActive,
                            {
                                backgroundColor: isDarkMode
                                    ? themeColors.glass.borderLight
                                    : tokens.bg.surface,
                                shadowColor: '#000',
                                elevation: 2,
                            },
                        ],
                    ]}
                    onPress={() => setProjectType('company')}
                >
                    <Ionicons
                        name="business-outline"
                        size={18}
                        color={projectType === 'company' ? tokens.brand.orange : themeColors.text.muted}
                    />
                    <Text
                        style={[
                            styles.toggleBtnText,
                            {
                                color:
                                    projectType === 'company' ? tokens.brand.orange : themeColors.text.muted,
                            },
                        ]}
                    >
                        Şirket
                    </Text>
                </TouchableOpacity>
            </View>

            {/* 3. Kurumsal / Şirket İçi Proje Koşullu Alanlar */}
            {projectType === 'company' && (
                <View style={styles.companySection}>
                    <View
                        style={[
                            styles.companyInfoBanner,
                            {
                                backgroundColor: isDarkMode
                                    ? tokens.brand.orangeSubtle
                                    : tokens.brand.orangeSubtle,
                                borderColor: tokens.border.orangeActive,
                            },
                        ]}
                    >
                        <Ionicons
                            name="shield-checkmark-outline"
                            size={22}
                            color={tokens.brand.orange}
                            style={{ marginTop: 2 }}
                        />
                        <Text
                            style={[
                                styles.companyInfoText,
                                { color: themeColors.text.primary },
                            ]}
                        >
                            Şirket projelerinde adaylar staj/iş değerlendirme kriterlerine göre
                            filtrelenir ve kurumsal gizlilik protokolleri uygulanır.
                        </Text>
                    </View>

                    <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 16 }]}>
                        Şirket / Departman Adı <Text style={{ color: tokens.semantic.danger }}>*</Text>
                    </Text>
                    <TextInput
                        style={[
                            styles.inputField,
                            {
                                backgroundColor: isDarkMode
                                    ? themeColors.background.secondary
                                    : tokens.bg.surface,
                                borderColor:
                                    companyName.length > 0 && companyName.trim().length < 2
                                        ? tokens.semantic.danger
                                        : isDarkMode
                                        ? themeColors.glass.borderLight
                                        : tokens.border.subtle,
                                color: themeColors.text.primary,
                            },
                        ]}
                        value={companyName}
                        onChangeText={(val) => setCompanyName(val.replace(/^\s+/, '').slice(0, 80))}
                        placeholder="Örn: TeknoSoft AR-GE Merkezi"
                        placeholderTextColor={themeColors.text.muted}
                        maxLength={80}
                    />

                    <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 16 }]}>
                        Çalışma Modeli / Değerlendirme Tipi <Text style={{ color: tokens.semantic.danger }}>*</Text>
                    </Text>
                    <View style={styles.evalChipsContainer}>
                        {EVALUATION_TYPES.map((evalItem) => {
                            const active = evaluationType === evalItem;
                            return (
                                <TouchableOpacity
                                    key={evalItem}
                                    style={[
                                        styles.evalChip,
                                        {
                                            backgroundColor: active
                                                ? tokens.brand.orangeSubtle
                                                : isDarkMode
                                                ? themeColors.background.secondary
                                                : tokens.bg.surface,
                                            borderColor: active
                                                ? tokens.brand.orange
                                                : isDarkMode
                                                ? tokens.border.strong
                                                : tokens.border.subtle,
                                        },
                                    ]}
                                    onPress={() => setEvaluationType(evalItem)}
                                >
                                    <Ionicons
                                        name={active ? 'radio-button-on' : 'radio-button-off'}
                                        size={18}
                                        color={active ? tokens.brand.orange : themeColors.text.muted}
                                    />
                                    <Text
                                        style={[
                                            styles.evalChipText,
                                            {
                                                color: active
                                                    ? tokens.brand.orange
                                                    : themeColors.text.primary,
                                            },
                                        ]}
                                    >
                                        {evalItem}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            )}

            {/* Gizli Proje Switch */}
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 8,
                    marginBottom: projectType === 'company' ? 12 : 24,
                }}
            >
                <View style={{ flex: 1, paddingRight: 12 }}>
                    <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 0 }]}>
                        Gizli Proje
                    </Text>
                    <Text style={[styles.sectionDesc, { color: themeColors.text.muted, ...Typography.caption, marginBottom: 0 }]}>
                        Aktif edildiğinde sadece başlık ve kategori görünür, içerik ve kadro gizlenir.
                    </Text>
                </View>
                <TouchableOpacity
                    onPress={() => setIsPrivate(!isPrivate)}
                    style={{
                        width: 50,
                        height: 28,
                        borderRadius: 14,
                        backgroundColor: isPrivate
                            ? tokens.semantic.success
                            : isDarkMode
                            ? themeColors.background.secondary
                            : tokens.border.subtle,
                        padding: 2,
                        justifyContent: 'center',
                    }}
                >
                    <View
                        style={{
                            width: 24,
                            height: 24,
                            borderRadius: 12,
                            backgroundColor: tokens.logo.containerBg,
                            transform: [{ translateX: isPrivate ? 22 : 0 }],
                        }}
                    />
                </TouchableOpacity>
            </View>

            {/* NDA Onayı Zorunlu Olsun (Şirket Modunda Gizli Proje Altında Aktif) */}
            {projectType === 'company' && (
                <TouchableOpacity
                    style={[
                        styles.ndaContainer,
                        {
                            backgroundColor: isDarkMode ? tokens.bg.elevated : tokens.bg.elevated,
                            borderColor: requireNda ? tokens.brand.orange : tokens.border.strong,
                        },
                    ]}
                    onPress={() => setRequireNda(!requireNda)}
                    activeOpacity={0.8}
                >
                    <View
                        style={[
                            styles.checkbox,
                            requireNda
                                ? { backgroundColor: tokens.brand.orange, borderColor: tokens.brand.orange }
                                : { backgroundColor: tokens.bg.elevated, borderColor: tokens.border.strong, borderWidth: 2 },
                        ]}
                    >
                        {requireNda && <Ionicons name="checkmark" size={14} color={tokens.text.onAccent} />}
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.ndaTitle, { color: themeColors.text.primary }]}>
                            NDA (Gizlilik Sözleşmesi) Onayı Zorunlu Olsun
                        </Text>
                        <Text style={[styles.ndaSub, { color: themeColors.text.muted }]}>
                            Adaylar proje detaylarını görüntülemeden ve başvurmadan önce dijital NDA
                            metnini onaylamak zorundadır.
                        </Text>
                    </View>
                </TouchableOpacity>
            )}

            {/* GitHub Reposu (Opsiyonel ama Strict Regex Doğrulamalı) */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 4 }]}>
                GitHub Reposu (Opsiyonel)
            </Text>
            <Text style={[styles.sectionDesc, { color: themeColors.text.muted, ...Typography.caption, marginBottom: 8 }]}>
                Projeni GitHub'a bağlayarak diğer geliştiricilerin detaylı incelemesine açabilirsin.
            </Text>
            <TextInput
                style={[
                    styles.inputField,
                    {
                        backgroundColor: tokens.bg.surface,
                        borderColor:
                            githubUrl.length > 0 && !isGithubUrlValid
                                ? tokens.semantic.danger
                                : isDarkMode
                                ? themeColors.glass.borderLight
                                : tokens.border.subtle,
                        color: themeColors.text.primary,
                    },
                ]}
                value={githubUrl}
                onChangeText={handleGithubUrlChange}
                placeholder="Örn: https://github.com/kullanici/repo"
                placeholderTextColor={themeColors.text.muted}
                autoCapitalize="none"
                keyboardType="url"
                maxLength={255}
            />
            {githubUrl.length > 0 && !isGithubUrlValid && (
                <Text style={styles.errorText}>
                    Geçersiz GitHub adresi. Lütfen "https://github.com/kullanici/repo" formatında bir
                    URL girin.
                </Text>
            )}

            {/* Kimi arıyorsun? */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 20 }]}>
                Kimi arıyorsun?
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {([
                    ['project', 'Proje için'],
                    ['company', 'Şirket için'],
                    ['hackathon', 'Hackathon için'],
                ] as const).map(([key, label]) => {
                    const active = seekingType === key;
                    return (
                        <TouchableOpacity
                            key={key}
                            onPress={() => setSeekingType(key)}
                            accessibilityRole="radio"
                            accessibilityState={{ selected: active }}
                            style={{
                                paddingHorizontal: 14,
                                minHeight: 44,
                                justifyContent: 'center',
                                borderRadius: 22,
                                borderWidth: 1,
                                borderColor: active ? tokens.brand.orange : tokens.border.subtle,
                                backgroundColor: active ? tokens.brand.orange : tokens.bg.surface,
                            }}
                        >
                            <Text style={{ ...Typography.label, color: active ? tokens.text.onAccent : themeColors.text.primary }}>
                                {label} ekip arkadaşı
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Aranan roller */}
            <Text style={[styles.inputLabel, { color: themeColors.text.primary, marginTop: 20 }]}>
                Aranan roller
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: roles.length ? 10 : 0 }}>
                {roles.map((r) => (
                    <TouchableOpacity
                        key={r}
                        onPress={() => setRoles(roles.filter((x) => x !== r))}
                        style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, minHeight: 36, borderRadius: 18, backgroundColor: tokens.brand.orange }}
                    >
                        <Text style={{ ...Typography.label, color: tokens.text.onAccent }}>{r}</Text>
                        <Ionicons name="close" size={14} color={tokens.text.onAccent} />
                    </TouchableOpacity>
                ))}
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput
                    style={[styles.inputField, { flex: 1, backgroundColor: tokens.bg.surface, borderColor: tokens.border.subtle, color: themeColors.text.primary }]}
                    value={roleInput}
                    onChangeText={setRoleInput}
                    onSubmitEditing={() => {
                        const v = roleInput.trim();
                        if (v && !roles.includes(v)) setRoles([...roles, v]);
                        setRoleInput('');
                    }}
                    placeholder="Ör. Backend geliştirici, UI tasarımcı"
                    placeholderTextColor={themeColors.text.muted}
                    returnKeyType="done"
                    maxLength={40}
                />
                <TouchableOpacity
                    onPress={() => {
                        const v = roleInput.trim();
                        if (v && !roles.includes(v)) setRoles([...roles, v]);
                        setRoleInput('');
                    }}
                    accessibilityRole="button"
                    accessibilityLabel="Rol ekle"
                    style={{ width: 50, minHeight: 50, borderRadius: 12, backgroundColor: tokens.brand.orange, alignItems: 'center', justifyContent: 'center' }}
                >
                    <Ionicons name="add" size={22} color={tokens.text.onAccent} />
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderStep2 = () => (
        <View style={styles.formContainer}>
            <View
                style={[
                    styles.toggleContainer,
                    { backgroundColor: tokens.bg.surface },
                ]}
            >
                <TouchableOpacity
                    style={[
                        styles.toggleBtn,
                        applicationType === 'internal' && [
                            styles.toggleBtnActive,
                            {
                                backgroundColor: isDarkMode
                                    ? themeColors.glass.borderLight
                                    : tokens.bg.surface,
                                shadowColor: '#000',
                                elevation: 2,
                            },
                        ],
                    ]}
                    onPress={() => setApplicationType('internal')}
                >
                    <Text
                        style={[
                            styles.toggleBtnText,
                            {
                                color:
                                    applicationType === 'internal'
                                        ? themeColors.text.primary
                                        : themeColors.text.muted,
                            },
                        ]}
                    >
                        Hızlı Başvuru
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[
                        styles.toggleBtn,
                        applicationType === 'external' && [
                            styles.toggleBtnActive,
                            {
                                backgroundColor: isDarkMode
                                    ? themeColors.glass.borderLight
                                    : tokens.bg.surface,
                                shadowColor: '#000',
                                elevation: 2,
                            },
                        ],
                    ]}
                    onPress={() => setApplicationType('external')}
                >
                    <Text
                        style={[
                            styles.toggleBtnText,
                            {
                                color:
                                    applicationType === 'external'
                                        ? themeColors.text.primary
                                        : themeColors.text.muted,
                            },
                        ]}
                    >
                        Harici Link
                    </Text>
                </TouchableOpacity>
            </View>

            {applicationType === 'external' ? (
                <View style={{ marginTop: 24 }}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>
                        Başvuru Linkini Ekleyin <Text style={{ color: tokens.semantic.danger }}>*</Text>
                    </Text>
                    <Text style={[styles.sectionDesc, { color: themeColors.text.muted }]}>
                        Adaylar projenizi incelerken "Başvur" butonuna tıkladıklarında doğrudan bu
                        bağlantıya yönlendirilecektir.
                    </Text>
                    <TextInput
                        style={[
                            styles.inputField,
                            {
                                backgroundColor: isDarkMode
                                    ? themeColors.background.secondary
                                    : tokens.bg.surface,
                                borderColor:
                                    externalUrl.length > 0 && !isExternalUrlValid
                                        ? tokens.semantic.danger
                                        : isDarkMode
                                        ? themeColors.glass.borderLight
                                        : tokens.border.subtle,
                                color: themeColors.text.primary,
                                marginTop: 8,
                            },
                        ]}
                        value={externalUrl}
                        onChangeText={handleExternalUrlChange}
                        placeholder="Örn: https://forms.gle/... veya kariyer siteniz"
                        placeholderTextColor={themeColors.text.muted}
                        autoCapitalize="none"
                        keyboardType="url"
                        maxLength={500}
                    />
                    {externalUrl.length > 0 && !isExternalUrlValid && (
                        <Text style={styles.errorText}>
                            Lütfen "https://" ile başlayan geçerli bir başvuru URL'si girin.
                        </Text>
                    )}
                </View>
            ) : (
                <View style={{ marginTop: 24 }}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>
                        Kişiselleştirilmiş Sorular
                    </Text>
                    <Text style={[styles.sectionDesc, { color: themeColors.text.muted }]}>
                        Başvuracak adaylara özel sorular sorarak doğru yetenekleri daha kolay
                        filtreleyin. (En az 1 soru, 10-250 karakter)
                    </Text>

                    {customQuestions.map((q, index) => (
                        <View
                            key={q.id}
                            style={[
                                styles.questionCard,
                                {
                                    backgroundColor: isDarkMode
                                        ? themeColors.background.secondary
                                        : tokens.bg.surface,
                                    borderColor: isDarkMode
                                        ? themeColors.glass.borderLight
                                        : tokens.border.subtle,
                                },
                            ]}
                        >
                            <Text style={[styles.questionText, { color: themeColors.text.primary }]}>
                                ({index + 1}) {q.text}
                            </Text>
                            <View style={styles.questionActions}>
                                <TouchableOpacity
                                    style={styles.checkboxRow}
                                    onPress={() => {
                                        const newQs = [...customQuestions];
                                        newQs[index].isRequired = !newQs[index].isRequired;
                                        setCustomQuestions(newQs);
                                    }}
                                >
                                    <View
                                        style={[
                                            styles.checkbox,
                                            q.isRequired
                                                ? {
                                                      backgroundColor: tokens.brand.orange,
                                                      borderColor: tokens.brand.orange,
                                                  }
                                                : {
                                                      backgroundColor: tokens.bg.elevated,
                                                      borderColor: tokens.border.strong,
                                                      borderWidth: 2,
                                                  },
                                        ]}
                                    >
                                        {q.isRequired && (
                                            <Ionicons name="checkmark" size={14} color={tokens.text.onAccent} />
                                        )}
                                    </View>
                                    <Text
                                        style={[
                                            styles.checkboxLabel,
                                            { color: themeColors.text.primary },
                                        ]}
                                    >
                                        Zorunlu Soru
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() =>
                                        setCustomQuestions(
                                            customQuestions.filter((item) => item.id !== q.id)
                                        )
                                    }
                                >
                                    <Ionicons name="trash-outline" size={20} color={tokens.semantic.danger} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}

                    <View
                        style={[
                            styles.questionCard,
                            {
                                backgroundColor: isDarkMode
                                    ? themeColors.background.secondary
                                    : tokens.bg.surface,
                                borderColor: questionError
                                    ? tokens.semantic.danger
                                    : isDarkMode
                                    ? themeColors.glass.borderLight
                                    : tokens.border.subtle,
                            },
                        ]}
                    >
                        <TextInput
                            style={[styles.newQuestionInput, { color: themeColors.text.primary }]}
                            placeholder={`(${customQuestions.length + 1}) Yeni bir soru yazın (10-250 karakter)...`}
                            placeholderTextColor={themeColors.text.muted}
                            value={newQuestion}
                            onChangeText={(val) => {
                                setNewQuestion(val.slice(0, 250));
                                if (questionError) setQuestionError('');
                            }}
                            maxLength={250}
                            onSubmitEditing={handleAddCustomQuestion}
                        />
                        <Text style={[styles.questionCharCounter, { color: themeColors.text.muted }]}>
                            {newQuestion.length}/250
                        </Text>
                    </View>
                    {questionError ? <Text style={styles.errorText}>{questionError}</Text> : null}

                    {/* 4. AI ile Soru Öner + Soru Ekle Butonları */}
                    <View style={styles.questionButtonsRow}>
                        <TouchableOpacity
                            style={[
                                styles.aiSuggestBtn,
                                {
                                    backgroundColor: isDarkMode
                                        ? tokens.brand.orangeSubtle
                                        : tokens.brand.orangeSubtle,
                                    borderColor: tokens.brand.orange,
                                },
                            ]}
                            onPress={handleGenerateAiQuestions}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="sparkles-outline" size={16} color={tokens.brand.orange} style={{ marginRight: 6 }} />
                            <Text style={styles.aiSuggestBtnText}>AI ile Soru Öner</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.addQuestionBtn,
                                { borderColor: themeColors.text.secondary },
                            ]}
                            onPress={handleAddCustomQuestion}
                        >
                            <Ionicons name="add" size={20} color={themeColors.text.secondary} />
                            <Text
                                style={[
                                    styles.addQuestionText,
                                    { color: themeColors.text.secondary },
                                ]}
                            >
                                Soru Ekle
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* AI Tarafından Üretilen Seçilebilir Soru Chip'leri */}
                    {aiSuggestedQuestions.length > 0 && (
                        <View style={styles.aiChipsContainer}>
                            <Text
                                style={[
                                    styles.aiChipsHeader,
                                    { color: themeColors.text.secondary },
                                ]}
                            >
                                Projenize Özel AI Soru Önerileri (Eklemek için dokunun):
                            </Text>
                            {aiSuggestedQuestions.map((suggestion, idx) => (
                                <TouchableOpacity
                                    key={idx}
                                    style={[
                                        styles.aiQuestionChip,
                                        {
                                            backgroundColor: isDarkMode ? tokens.bg.elevated : tokens.brand.orangeSubtle,
                                            borderColor: tokens.brand.orange,
                                        },
                                    ]}
                                    onPress={() => handleSelectAiQuestion(suggestion)}
                                    activeOpacity={0.75}
                                >
                                    <Ionicons
                                        name="add-circle-outline"
                                        size={18}
                                        color={tokens.brand.orange}
                                        style={{ marginTop: 2 }}
                                    />
                                    <Text
                                        style={[
                                            styles.aiQuestionChipText,
                                            { color: themeColors.text.primary },
                                        ]}
                                    >
                                        {suggestion}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* 4. İpucu Kutusu Metin Kesilmesi Düzeltmesi (flexShrink: 1, numberOfLines kaldırıldı) */}
                    <View
                        style={[
                            styles.tipCard,
                            {
                                backgroundColor: tokens.status.infoBg,
                            },
                        ]}
                    >
                        <Ionicons
                            name="bulb"
                            size={20}
                            color={tokens.brand.blue}
                            style={{ marginTop: 2 }}
                        />
                        <View style={{ flex: 1, flexShrink: 1, marginLeft: 12 }}>
                            <Text
                                style={[
                                    styles.tipText,
                                    { color: themeColors.text.primary },
                                ]}
                            >
                                <Text style={{ fontFamily: 'Syne-Bold' }}>İpucu: </Text>
                                Doğru sorular sormak, projeniz için en uygun takım arkadaşlarını
                                bulma oranınızı %40 artırır.
                            </Text>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );

    const renderStep3 = () => (
        <View style={styles.formContainer}>
            {/* 5. Dinamik Başlık: Yalnızca ilerleme çubuğu %100 olduğunda göster */}
            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>
                {progressPercent === 100
                    ? 'Projeyi yayınlamaya hazır mısın?'
                    : 'Son Kontroller ve Gizlilik'}
            </Text>
            <Text style={[styles.sectionDesc, { color: themeColors.text.muted }]}>
                Proje bilgilerinizi başarıyla doldurdunuz. Yayınla butonuna bastıktan sonra tüm
                kullanıcılar projenizi Keşfet (Pano) sayfasında görebilecek.
            </Text>

            <View style={{ marginTop: 24 }}>
                <Text
                    style={[
                        styles.sectionTitle,
                        { color: themeColors.text.primary, ...Typography.bodyStrong },
                    ]}
                >
                    Gelişmiş Gizlilik
                </Text>

                {/* 5. Checkbox Kontrast Düzeltmesi */}
                <TouchableOpacity
                    style={styles.privacyOptionRow}
                    onPress={() => setHideProjectFromApplicant(!hideProjectFromApplicant)}
                    activeOpacity={0.8}
                >
                    <View
                        style={[
                            styles.checkbox,
                            hideProjectFromApplicant
                                ? { backgroundColor: tokens.brand.orange, borderColor: tokens.brand.orange }
                                : {
                                      borderWidth: 2,
                                      borderColor: tokens.border.strong,
                                      backgroundColor: tokens.bg.elevated,
                                  },
                        ]}
                    >
                        {hideProjectFromApplicant && (
                            <Ionicons name="checkmark" size={14} color={tokens.text.onAccent} />
                        )}
                    </View>
                    <Text
                        style={{
                            flex: 1,
                            flexShrink: 1,
                            color: themeColors.text.primary,
                            ...Typography.label,
                        }}
                    >
                        Proje bilgilerini başvuran kişiden gizlemek istiyor musunuz?
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.privacyOptionRow, { marginTop: 20 }]}
                    onPress={() => setHideProfileFromCreator(!hideProfileFromCreator)}
                    activeOpacity={0.8}
                >
                    <View
                        style={[
                            styles.checkbox,
                            hideProfileFromCreator
                                ? { backgroundColor: tokens.brand.orange, borderColor: tokens.brand.orange }
                                : {
                                      borderWidth: 2,
                                      borderColor: tokens.border.strong,
                                      backgroundColor: tokens.bg.elevated,
                                  },
                        ]}
                    >
                        {hideProfileFromCreator && (
                            <Ionicons name="checkmark" size={14} color={tokens.text.onAccent} />
                        )}
                    </View>
                    <Text
                        style={{
                            flex: 1,
                            flexShrink: 1,
                            color: themeColors.text.primary,
                            ...Typography.label,
                        }}
                    >
                        Profil bilgilerini yalnızca başvuru formu hazırlayan kişiden gizlemek
                        istiyor musunuz?
                    </Text>
                </TouchableOpacity>
            </View>
            {/* 5. Gereksiz mor parıltı/yıldız (sparkles) ikonu ve kapsayıcı View tamamen kaldırıldı */}
        </View>
    );

    const renderPublishSequenceModal = () => {
        const progressWidth = progressAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['0%', '100%'],
        });

        return (
            <Modal visible={isPublishing} transparent={false} animationType="fade">
                <View
                    style={[
                        styles.publishScreen,
                        { backgroundColor: isDarkMode ? tokens.bg.base : tokens.bg.base },
                    ]}
                >
                    <View style={styles.publishCard}>
                        {publishStage < 3 ? (
                            <Animated.View
                                style={[
                                    styles.publishPulseCircle,
                                    { transform: [{ scale: pulseAnim }] },
                                ]}
                            >
                                <LinearGradient
                                    colors={[tokens.brand.orange, tokens.brand.orangePressed]}
                                    style={styles.publishIconGradient}
                                >
                                    <Ionicons
                                        name={
                                            publishStage === 1
                                                ? 'rocket-outline'
                                                : 'people-outline'
                                        }
                                        size={38}
                                        color={tokens.text.onAccent}
                                    />
                                </LinearGradient>
                            </Animated.View>
                        ) : (
                            <View style={styles.publishSuccessCircle}>
                                <Ionicons name="checkmark-circle" size={68} color={tokens.semantic.success} />
                            </View>
                        )}

                        <Animated.View
                            style={{
                                opacity: textFadeAnim,
                                transform: [{ translateY: textSlideAnim }],
                                alignItems: 'center',
                                marginTop: 28,
                            }}
                        >
                            <Text style={styles.publishStageTitle}>
                                {publishStage === 1
                                    ? 'Projeniz yeteneklere sunuluyor...'
                                    : publishStage === 2
                                    ? 'Ekibinizin büyümesine çok az kaldı...'
                                    : 'Artık Panodasınız!'}
                            </Text>
                            <Text style={styles.publishStageSubtitle}>
                                {publishStage === 1
                                    ? 'Proje kriterleriniz ve aday filtreleriniz yapılandırılıyor'
                                    : publishStage === 2
                                    ? 'İlanınız Keşfet panosuna yerleştiriliyor'
                                    : 'Ana sayfaya yönlendiriliyorsunuz...'}
                            </Text>
                        </Animated.View>

                        {publishStage < 3 && (
                            <View style={styles.publishProgressTrack}>
                                <Animated.View
                                    style={[
                                        styles.publishProgressBar,
                                        { width: progressWidth },
                                    ]}
                                />
                            </View>
                        )}
                    </View>
                </View>
            </Modal>
        );
    };

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: themeColors.background.primary }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {renderHeaderButtons()}

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }}
                keyboardShouldPersistTaps="handled"
            >
                {renderProgressBar()}
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}
            </ScrollView>

            {publishError ? (
                <Text style={{ ...Typography.label, color: tokens.semantic.danger, textAlign: 'center', paddingHorizontal: 20, paddingVertical: 8, backgroundColor: tokens.bg.surface }}>
                    {publishError}
                </Text>
            ) : null}
            <View
                style={[
                    styles.bottomBar,
                    {
                        paddingBottom: insets.bottom || 24,
                        backgroundColor: tokens.bg.surface,
                        borderTopColor: tokens.border.subtle,
                    },
                ]}
            >
                <TouchableOpacity
                    style={[
                        styles.backBtn,
                        { borderColor: tokens.border.subtle },
                    ]}
                    onPress={() => {
                        if (step > 1) {
                            setStep(step - 1);
                        } else {
                            navigation.goBack();
                        }
                    }}
                >
                    <Text style={[styles.backBtnText, { color: themeColors.text.primary }]}>
                        {step === 1 ? 'İptal' : 'Geri'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.nextBtn,
                        {
                            backgroundColor: isNextDisabled
                                ? isDarkMode
                                    ? tokens.border.subtle
                                    : tokens.border.subtle
                                : tokens.brand.orange,
                            opacity: isNextDisabled ? 0.65 : 1,
                        },
                    ]}
                    onPress={handleNext}
                    disabled={isNextDisabled}
                >
                    <Text
                        style={[
                            styles.nextBtnText,
                            { color: isNextDisabled ? tokens.text.tertiary : tokens.text.onAccent },
                        ]}
                    >
                        {step === totalSteps ? 'Yayınla' : 'Devam Et'}
                    </Text>
                    {step !== totalSteps && (
                        <Ionicons
                            name="arrow-forward"
                            size={18}
                            color={isNextDisabled ? tokens.text.tertiary : tokens.text.onAccent}
                            style={{ marginLeft: 8 }}
                        />
                    )}
                </TouchableOpacity>
            </View>

            {renderPublishSequenceModal()}
        </KeyboardAvoidingView>
    );
}

const useStyles = makeStyles((tokens) => ({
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
        ...Typography.cardTitle,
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
        ...Typography.label,
        letterSpacing: 0.5,
    },
    percentText: {
        ...Typography.caption,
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
        ...Typography.chip,
        marginBottom: 8,
    },
    inputField: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        ...Typography.body,
    },
    dropdownToggleIcon: {
        position: 'absolute',
        right: 14,
        top: 16,
        padding: 2,
    },
    categoryChipsWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        marginTop: 8,
    },
    categoryChip: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
    },
    categoryChipText: {
        ...Typography.label,
    },
    textArea: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        ...Typography.body,
        textAlignVertical: 'top',
        height: 140,
    },
    descriptionFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 6,
        marginBottom: 8,
    },
    charCount: {
        ...Typography.caption,
        textAlign: 'right',
    },
    errorText: {
        ...Typography.caption,
        color: tokens.semantic.danger,
        marginTop: 6,
    },
    fieldHint: {
        ...Typography.caption,
        marginTop: 6,
    },
    durationRow: {
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: 12,
    },
    durationInput: {
        flex: 1,
        minWidth: 0,
    },
    unitPills: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        padding: 4,
        gap: 4,
    },
    unitPill: {
        minHeight: 44,
        minWidth: 52,
        paddingHorizontal: 10,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
    },
    unitPillText: {
        ...Typography.label,
    },
    toggleContainer: {
        flexDirection: 'row',
        padding: 4,
        borderRadius: 12,
        marginBottom: 8,
    },
    toggleBtn: {
        flex: 1,
        flexDirection: 'row',
        gap: 6,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
    },
    toggleBtnActive: {
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    toggleBtnText: {
        ...Typography.label,
    },
    companySection: {
        marginBottom: 16,
    },
    companyInfoBanner: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
    },
    companyInfoText: {
        flex: 1,
        flexShrink: 1,
        ...Typography.caption,
    },
    evalChipsContainer: {
        gap: 8,
    },
    evalChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderWidth: 1,
    },
    evalChipText: {
        flex: 1,
        flexShrink: 1,
        ...Typography.label,
    },
    ndaContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 24,
    },
    ndaTitle: {
        ...Typography.label,
        marginBottom: 2,
    },
    ndaSub: {
        ...Typography.caption,
    },
    sectionTitle: {
        ...Typography.cardTitle,
        marginBottom: 6,
    },
    sectionDesc: {
        ...Typography.label,
        marginBottom: 20,
    },
    questionCard: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },
    questionText: {
        ...Typography.body,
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
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: tokens.border.strong,
        backgroundColor: tokens.bg.elevated,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    checkboxLabel: {
        ...Typography.label,
    },
    newQuestionInput: {
        ...Typography.body,
        padding: 0,
    },
    questionCharCounter: {
        ...Typography.caption,
        textAlign: 'right',
        marginTop: 6,
    },
    questionButtonsRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 4,
        marginBottom: 16,
    },
    aiSuggestBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 12,
    },
    aiSuggestBtnText: {
        ...Typography.label,
        color: tokens.brand.orange,
    },
    addQuestionBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderRadius: 12,
    },
    addQuestionText: {
        ...Typography.label,
        marginLeft: 6,
    },
    aiChipsContainer: {
        marginBottom: 20,
        gap: 10,
    },
    aiChipsHeader: {
        ...Typography.caption,
        marginBottom: 2,
    },
    aiQuestionChip: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
    },
    aiQuestionChipText: {
        flex: 1,
        flexShrink: 1,
        ...Typography.caption,
    },
    tipCard: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 12,
        alignItems: 'flex-start',
        marginTop: 4,
    },
    tipText: {
        ...Typography.label,
        flexShrink: 1,
    },
    privacyOptionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        gap: 12,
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
        ...Typography.buttonSecondary,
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
        ...Typography.buttonPrimary,
    },
    publishScreen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    publishCard: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    publishPulseCircle: {
        width: 96,
        height: 96,
        borderRadius: 48,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#F97316',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    publishIconGradient: {
        width: 88,
        height: 88,
        borderRadius: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    publishSuccessCircle: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: tokens.status.successBg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    publishStageTitle: {
        ...Typography.title,
        color: tokens.text.primary,
        textAlign: 'center',
        marginBottom: 10,
    },
    publishStageSubtitle: {
        ...Typography.label,
        color: tokens.text.tertiary,
        textAlign: 'center',
    },
    publishProgressTrack: {
        width: '85%',
        height: 6,
        borderRadius: 3,
        backgroundColor: tokens.bg.elevated,
        marginTop: 36,
        overflow: 'hidden',
    },
    publishProgressBar: {
        height: '100%',
        borderRadius: 3,
        backgroundColor: tokens.brand.orange,
    },
}));
