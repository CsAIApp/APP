import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

const resources = {
    en: {
        translation: {
            "welcome": "Welcome!",
            "start": "Start Game"
        }
    },
    tr: {
        translation: {
            "welcome": "Hoş Geldiniz!",
            "start": "Oyuna Başla"
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: Localization.getLocales()[0].languageCode, // Telefonun dilini otomatik seçer
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
