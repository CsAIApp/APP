import '../i18n'; // Dil dosyasını projeye dahil et
import { useTranslation } from 'react-i18next';
import { View, Text, Button } from 'react-native';

export default function App() {
    const { t, i18n } = useTranslation();

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>{t('welcome')}</Text>

            <Button
                title="Türkçe Yap"
                onPress={() => i18n.changeLanguage('tr')}
            />
            <Button
                title="English"
                onPress={() => i18n.changeLanguage('en')}
            />
        </View>
    );
}
