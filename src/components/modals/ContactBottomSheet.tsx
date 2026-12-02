import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, TouchableWithoutFeedback, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, getColors } from '@/theme';
import { useTheme } from '@/context';
import { makeStyles } from '@/theme/makeStyles';

interface ContactBottomSheetProps {
    visible: boolean;
    onClose: () => void;
    onDirectMessage: () => void;
    ownerEmail: string;
}

export function ContactBottomSheet({ visible, onClose, onDirectMessage, ownerEmail }: ContactBottomSheetProps) {
    const styles = useStyles();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const handleEmail = () => {
        Linking.openURL(`mailto:${ownerEmail}`);
        onClose();
    };

    const handleDM = () => {
        onDirectMessage();
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={[styles.sheet, { backgroundColor: themeColors.background.secondary }]}>
                            <View style={[styles.handle, { backgroundColor: themeColors.glass.border }]} />
                            
                            <Text style={[styles.title, { color: themeColors.text.primary }]}>İletişime Geç</Text>
                            
                            <TouchableOpacity style={[styles.option, { borderBottomColor: themeColors.glass.border }]} onPress={handleDM}>
                                <Ionicons name="chatbubble-outline" size={24} color={themeColors.text.primary} />
                                <Text style={[styles.optionText, { color: themeColors.text.primary }]}>Direkt Mesaj Gönder</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={[styles.option, { borderBottomColor: themeColors.glass.border }]} onPress={handleEmail}>
                                <Ionicons name="mail-outline" size={24} color={themeColors.text.primary} />
                                <Text style={[styles.optionText, { color: themeColors.text.primary }]}>E-posta Gönder</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={[styles.option, { borderBottomColor: themeColors.glass.border }]} onPress={onClose}>
                                <Ionicons name="person-outline" size={24} color={themeColors.text.primary} />
                                <Text style={[styles.optionText, { color: themeColors.text.primary }]}>Profilini İncele</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                                <Text style={[styles.cancelText, { color: themeColors.semantic.error }]}>İptal</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}

const useStyles = makeStyles((tokens) => ({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    sheet: {
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
        padding: Spacing.lg,
        paddingBottom: Spacing['2xl'],
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: Spacing.xl,
    },
    title: {
        ...Typography.h3,
        marginBottom: Spacing.lg,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        gap: Spacing.md,
    },
    optionText: {
        ...Typography.body,
    },
    cancelButton: {
        marginTop: Spacing.xl,
        alignItems: 'center',
    },
    cancelText: {
        ...Typography.button,
    }
}));
