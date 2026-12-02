import React from 'react';
import {
  Modal,
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import { Button } from './Button';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export type LegalDocType = 'terms' | 'privacy' | null;

export interface LegalModalProps {
  visible: boolean;
  docType: LegalDocType;
  onClose: () => void;
  onAcceptBoth?: () => void;
}

const TERMS_CONTENT = `TeamLink Kullanım Koşulları (Sürüm 2026.1)

1. Hizmetin Kapsamı
TeamLink; üniversite öğrencileri, yeni mezunlar ve şirketlerin mikro projeler etrafında ekip kurmasını sağlayan profesyonel bir proje ve yetenek ağıdır.

2. Hesap Güvenliği ve Doğruluk
Kayıt sırasında paylaştığınız ad, soyad, e-posta ve üniversite/bölüm bilgilerinin doğru ve güncel olması gerekmektedir. Şifrenizin güvenliğinden siz sorumlusunuz.

3. Topluluk Kuralları ve Fikri Mülkiyet
Platformda paylaşılan proje fikirleri, kod depoları ve başvuru yanıtları karşılıklı saygı ve mesleki etik çerçevesinde yürütülmelidir. Spam, yanıltıcı ilan veya izinsiz veri paylaşımı yasaktır.

4. Sorumluluk Sınırları
TeamLink, proje sahipleri ile başvuru sahipleri arasındaki iş birliğini kolaylaştıran bir platformdur; ekip içi anlaşmazlıklarda doğrudan taraf değildir.`;

const PRIVACY_CONTENT = `TeamLink Gizlilik Politikası ve KVKK Aydınlatma Metni (Sürüm 2026.1)

1. Toplanan Veriler
Kayıt ve profil oluşturma sürecinde adınız, soyadınız, e-posta adresiniz, üniversite/bölüm bilginiz ve yetenek etiketleriniz işlenmektedir.

2. Verilerin Kullanım Amacı
Verileriniz yalnızca uygun projelerle eşleşmenizi sağlamak, proje başvurularınızı ilgili proje sahibine iletmek ve platform güvenliğini korumak amacıyla kullanılır.

3. Üçüncü Taraflarla Paylaşım
Kişisel verileriniz açık rızanız olmaksızın üçüncü taraf reklam ağlarıyla paylaşılmaz veya satılmaz.

4. Haklarınız
Dilediğiniz zaman Ayarlar menüsünden profil verilerinizi güncelleyebilir veya hesabınızın tamamen silinmesini talep edebilirsiniz.`;

export const LegalModal: React.FC<LegalModalProps> = ({
  visible,
  docType,
  onClose,
  onAcceptBoth,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
  const isTerms = docType === 'terms';
  const title = isTerms ? 'Kullanım Koşulları' : 'Gizlilik Politikası';
  const body = isTerms ? TERMS_CONTENT : PRIVACY_CONTENT;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View
          testID="legal-modal-card"
          style={styles.card}
          accessibilityViewIsModal
        >
          <View style={styles.header}>
            <Text
              testID="legal-modal-title"
              maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
              style={styles.title}
            >
              {title}
            </Text>
            <Pressable
              testID="legal-modal-close"
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Kapat"
              style={styles.closeBtn}
            >
              <Ionicons
                name="close"
                size={Sizing.iconLg}
                color={tokens.text.secondary}
              />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scrollArea}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator
          >
            <Text
              maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
              style={styles.bodyText}
            >
              {body}
            </Text>
          </ScrollView>

          <View style={styles.footer}>
            {onAcceptBoth ? (
              <Button
                testID="legal-modal-accept"
                title="Okudum, anladım"
                variant="primary"
                onPress={() => {
                  onAcceptBoth();
                  onClose();
                }}
              />
            ) : (
              <Button
                testID="legal-modal-dismiss"
                title="Kapat"
                variant="secondary"
                onPress={onClose}
              />
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const useStyles = makeStyles((tokens) => ({
  backdrop: {
    flex: 1,
    backgroundColor: tokens.bg.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.screenPadding,
  },
  card: {
    width: '100%',
    maxHeight: '80%',
    backgroundColor: tokens.bg.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: tokens.border.strong,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: tokens.border.subtle,
  },
  title: {
    ...Typography.title,
    color: tokens.text.primary,
    flex: 1,
  },
  closeBtn: {
    width: Sizing.minTouchTarget,
    height: Sizing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -Spacing.sm,
  },
  scrollArea: {
    maxHeight: 380,
  },
  scrollContent: {
    padding: Spacing.xl,
  },
  bodyText: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: tokens.border.subtle,
    backgroundColor: tokens.bg.base,
  },
}));

export default LegalModal;
