/**
 * NewProjectModal
 * 
 * Yeni proje oluşturma modalı
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientButton } from '../ui/GradientButton';
import { Badge } from '../ui/Badge';
import { Colors, Typography, Spacing, BorderRadius } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';
import { useColors } from '@/context/ThemeContext';

interface NewProjectModalProps {
    visible: boolean;
    onClose: () => void;
    onSubmit: (project: {
        title: string;
        description: string;
        category: string;
        technologies: string[];
        openPositions: string[];
        duration: string;
    }) => void;
}

const CATEGORIES = [
    { id: 'yazilim', label: 'Yazılım' },
    { id: 'tasarim', label: 'Tasarım' },
    { id: 'mobil', label: 'Mobil' },
    { id: 'web', label: 'Web' },
    { id: 'ai', label: 'Yapay Zeka' },
    { id: 'veri', label: 'Veri Bilimi' },
];

export function NewProjectModal({ visible, onClose, onSubmit }: NewProjectModalProps) {
    const themeColors = useColors();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [techInput, setTechInput] = useState('');
    const [technologies, setTechnologies] = useState<string[]>([]);
    
    // New detailed fields
    const [duration, setDuration] = useState('');
    const [positionInput, setPositionInput] = useState('');
    const [openPositions, setOpenPositions] = useState<string[]>([]);

    // Application settings states
    const [questionInput, setQuestionInput] = useState('');
    const [candidateQuestions, setCandidateQuestions] = useState<string[]>([]);
    const [useExternalLink, setUseExternalLink] = useState(false);
    const [externalLink, setExternalLink] = useState('');

    const handleAddTech = () => {
        if (techInput.trim() && !technologies.includes(techInput.trim())) {
            setTechnologies([...technologies, techInput.trim()]);
            setTechInput('');
        }
    };

    const handleRemoveTech = (tech: string) => {
        setTechnologies(technologies.filter(t => t !== tech));
    };

    const handleAddPosition = () => {
        if (positionInput.trim() && !openPositions.includes(positionInput.trim())) {
            setOpenPositions([...openPositions, positionInput.trim()]);
            setPositionInput('');
        }
    };

    const handleRemovePosition = (pos: string) => {
        setOpenPositions(openPositions.filter(p => p !== pos));
    };

    const handleAddQuestion = () => {
        if (questionInput.trim() && candidateQuestions.length < 3 && !candidateQuestions.includes(questionInput.trim())) {
            setCandidateQuestions([...candidateQuestions, questionInput.trim()]);
            setQuestionInput('');
        }
    };

    const handleRemoveQuestion = (question: string) => {
        setCandidateQuestions(candidateQuestions.filter(q => q !== question));
    };

    const handleSubmit = () => {
        if (!title.trim()) {
            Alert.alert('Hata', 'Proje başlığı gerekli');
            return;
        }
        if (!category) {
            Alert.alert('Hata', 'Kategori seçin');
            return;
        }
        if (useExternalLink && !externalLink.trim()) {
            Alert.alert('Hata', 'Harici başvuru linki gerekli');
            return;
        }

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            category,
            technologies,
            openPositions,
            duration,
        });

        // Reset form
        setTitle('');
        setDescription('');
        setCategory('');
        setTechnologies([]);
        setOpenPositions([]);
        setDuration('');
        setPositionInput('');
        setCandidateQuestions([]);
        setQuestionInput('');
        setUseExternalLink(false);
        setExternalLink('');
        onClose();

        Alert.alert('Başarılı', 'Projeniz oluşturuldu');
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                {/* Header */}
                <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Ionicons name="close" size={28} color={themeColors.text.primary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Yeni Proje</Text>
                    <View style={{ width: 44 }} />
                </View>

                <ScrollView
                    style={styles.content}
                    contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Title */}
                    <Text style={styles.label}>PROJE BAŞLIĞI</Text>
                    <TextInput
                        style={styles.input}
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Proje adını girin..."
                        placeholderTextColor={themeColors.text.muted}
                        maxLength={100}
                    />

                    {/* Description */}
                    <Text style={styles.label}>AÇIKLAMA</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Projenizi açıklayın..."
                        placeholderTextColor={themeColors.text.muted}
                        multiline
                        numberOfLines={4}
                        maxLength={500}
                    />

                    {/* Category */}
                    <Text style={styles.label}>KATEGORİ</Text>
                    <View style={styles.categoriesGrid}>
                        {CATEGORIES.map((cat) => (
                            <TouchableOpacity
                                key={cat.id}
                                style={[
                                    styles.categoryButton,
                                    category === cat.id && styles.categoryButtonActive,
                                ]}
                                onPress={() => setCategory(cat.id)}
                            >
                                <Text style={[
                                    styles.categoryText,
                                    category === cat.id && styles.categoryTextActive,
                                ]}>
                                    {cat.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Technologies */}
                    <Text style={styles.label}>TEKNOLOJİLER</Text>
                    <View style={styles.techInputRow}>
                        <TextInput
                            style={[styles.input, styles.techInput]}
                            value={techInput}
                            onChangeText={setTechInput}
                            placeholder="React, TypeScript..."
                            placeholderTextColor={themeColors.text.muted}
                            onSubmitEditing={handleAddTech}
                        />
                        <TouchableOpacity style={styles.addButton} onPress={handleAddTech}>
                            <Ionicons name="add" size={24} color={themeColors.powerOrange} />
                        </TouchableOpacity>
                    </View>

                    {technologies.length > 0 && (
                        <View style={styles.techList}>
                            {technologies.map((tech, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.techBadge}
                                    onPress={() => handleRemoveTech(tech)}
                                >
                                    <Text style={styles.techBadgeText}>{tech}</Text>
                                    <Ionicons name="close" size={14} color={themeColors.text.secondary} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* Open Positions */}
                    <Text style={styles.label}>ARANAN ROLLER (AÇIK POZİSYONLAR)</Text>
                    <View style={styles.techInputRow}>
                        <TextInput
                            style={[styles.input, styles.techInput]}
                            value={positionInput}
                            onChangeText={setPositionInput}
                            placeholder="Örn: Frontend, Backend, UI/UX Designer..."
                            placeholderTextColor={themeColors.text.muted}
                            onSubmitEditing={handleAddPosition}
                        />
                        <TouchableOpacity style={styles.addButton} onPress={handleAddPosition}>
                            <Ionicons name="add" size={24} color={themeColors.powerOrange} />
                        </TouchableOpacity>
                    </View>

                    {openPositions.length > 0 && (
                        <View style={styles.techList}>
                            {openPositions.map((pos, index) => (
                                <TouchableOpacity
                                    key={`pos-${index}`}
                                    style={[styles.techBadge, { borderColor: themeColors.powerOrange, backgroundColor: `${themeColors.powerOrange}10` }]}
                                    onPress={() => handleRemovePosition(pos)}
                                >
                                    <Text style={[styles.techBadgeText, { color: themeColors.powerOrange }]}>{pos}</Text>
                                    <Ionicons name="close" size={14} color={themeColors.powerOrange} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* Duration */}
                    <Text style={styles.label}>TAHMİNİ PROJE SÜRESİ</Text>
                    <TextInput
                        style={styles.input}
                        value={duration}
                        onChangeText={setDuration}
                        placeholder="Örn: 3 Ay, 6 Ay, Belirsiz..."
                        placeholderTextColor={themeColors.text.muted}
                        maxLength={50}
                    />

                    {/* Application Settings */}
                    <Text style={styles.label}>BAŞVURU AYARLARI</Text>

                    {/* External Link Toggle */}
                    <TouchableOpacity
                        style={styles.toggleRow}
                        onPress={() => setUseExternalLink(!useExternalLink)}
                    >
                        <View style={styles.toggleInfo}>
                            <Ionicons name="link-outline" size={20} color={themeColors.text.secondary} />
                            <Text style={styles.toggleLabel}>Harici başvuru linki kullan</Text>
                        </View>
                        <View style={[styles.toggle, useExternalLink && styles.toggleActive]}>
                            <View style={[styles.toggleDot, useExternalLink && styles.toggleDotActive]} />
                        </View>
                    </TouchableOpacity>

                    {useExternalLink ? (
                        <>
                            <TextInput
                                style={styles.input}
                                value={externalLink}
                                onChangeText={setExternalLink}
                                placeholder="https://forms.google.com/..."
                                placeholderTextColor={themeColors.text.muted}
                                keyboardType="url"
                                autoCapitalize="none"
                            />
                            <Text style={styles.hintText}>Başvurular bu linke yönlendirilecek</Text>
                        </>
                    ) : (
                        <>
                            {/* Candidate Questions */}
                            <Text style={[styles.label, { marginTop: Spacing.base }]}>
                                ADAY SORULARI (Max 3)
                            </Text>
                            <View style={styles.techInputRow}>
                                <TextInput
                                    style={[styles.input, styles.techInput]}
                                    value={questionInput}
                                    onChangeText={setQuestionInput}
                                    placeholder="Neden bu projeye katılmak istiyorsunuz?"
                                    placeholderTextColor={themeColors.text.muted}
                                    onSubmitEditing={handleAddQuestion}
                                />
                                <TouchableOpacity
                                    style={[
                                        styles.addButton,
                                        candidateQuestions.length >= 3 && styles.addButtonDisabled
                                    ]}
                                    onPress={handleAddQuestion}
                                    disabled={candidateQuestions.length >= 3}
                                >
                                    <Ionicons
                                        name="add"
                                        size={24}
                                        color={candidateQuestions.length >= 3 ? themeColors.text.muted : themeColors.powerOrange}
                                    />
                                </TouchableOpacity>
                            </View>

                            {candidateQuestions.length > 0 && (
                                <View style={styles.questionsList}>
                                    {candidateQuestions.map((question, index) => (
                                        <View key={index} style={styles.questionItem}>
                                            <Text style={styles.questionNumber}>{index + 1}.</Text>
                                            <Text style={styles.questionText} numberOfLines={2}>{question}</Text>
                                            <TouchableOpacity onPress={() => handleRemoveQuestion(question)}>
                                                <Ionicons name="close-circle" size={20} color={themeColors.text.muted} />
                                            </TouchableOpacity>
                                        </View>
                                    ))}
                                </View>
                            )}
                        </>
                    )}
                </ScrollView>

                {/* Submit Button */}
                <View style={[styles.submitContainer, { paddingBottom: insets.bottom + Spacing.lg }]}>
                    <GradientButton
                        title="Proje Oluştur"
                        icon="rocket"
                        onPress={handleSubmit}
                        size="xl"
                    />
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.lg,
        borderBottomWidth: 2,
        borderBottomColor: Colors.glass.border,
    },
    closeButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        ...Typography.h5,
        color: Colors.text.primary,
    },
    content: {
        flex: 1,
        padding: Spacing.xl,
    },
    label: {
        ...Typography.label,
        color: Colors.text.muted,
        marginBottom: Spacing.sm,
        marginTop: Spacing.lg,
    },
    input: {
        backgroundColor: Colors.glass.background,
        borderWidth: 2,
        borderColor: Colors.glass.border,
        borderRadius: BorderRadius.xl,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.base,
        color: Colors.text.primary,
        ...Typography.body,
    },
    textArea: {
        height: 120,
        textAlignVertical: 'top',
        paddingTop: Spacing.base,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    categoryButton: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.glass.background,
        borderWidth: 2,
        borderColor: Colors.glass.border,
    },
    categoryButtonActive: {
        backgroundColor: Colors.interactive.active,
        borderColor: Colors.powerOrange,
    },
    categoryText: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        fontWeight: '600',
    },
    categoryTextActive: {
        color: Colors.powerOrange,
    },
    techInputRow: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    techInput: {
        flex: 1,
    },
    addButton: {
        width: 52,
        height: 52,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.xl,
        borderWidth: 2,
        borderColor: Colors.powerOrange,
    },
    techList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
        marginTop: Spacing.md,
    },
    techBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        backgroundColor: Colors.glass.backgroundHover,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
        borderWidth: 1,
        borderColor: Colors.glass.borderLight,
    },
    techBadgeText: {
        ...Typography.bodySmall,
        color: Colors.text.primary,
    },
    submitContainer: {
        paddingHorizontal: Spacing.xl,
        paddingTop: Spacing.lg,
        borderTopWidth: 2,
        borderTopColor: Colors.glass.border,
    },
    // Toggle styles
    toggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
    },
    toggleInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    toggleLabel: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
    },
    toggle: {
        width: 48,
        height: 28,
        borderRadius: 14,
        backgroundColor: Colors.glass.border,
        padding: 2,
    },
    toggleActive: {
        backgroundColor: Colors.powerOrange,
    },
    toggleDot: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.text.primary,
    },
    toggleDotActive: {
        transform: [{ translateX: 20 }],
    },
    hintText: {
        ...Typography.caption,
        color: Colors.text.muted,
        marginTop: Spacing.xs,
        marginBottom: Spacing.md,
    },
    addButtonDisabled: {
        borderColor: Colors.glass.border,
        opacity: 0.5,
    },
    // Questions list styles
    questionsList: {
        gap: Spacing.sm,
        marginTop: Spacing.md,
    },
    questionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        backgroundColor: Colors.glass.background,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
    },
    questionNumber: {
        ...Typography.bodySmall,
        color: Colors.powerOrange,
        fontWeight: '700',
    },
    questionText: {
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        flex: 1,
    },
}));
