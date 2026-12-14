/**
 * Rehber turu (coach marks)
 *
 * Uygulamanın önemli yerlerini sırayla gösterir: ekran kararır, hedef etrafında bir
 * "spot ışığı" açılır, dokunulacak yerde beyaz yarı saydam bir daire yanıp söner ve
 * oklu bir anlatım kutusu çıkar.
 *
 * - Hedefler `useTourTarget(id)` ile kendini kaydeder (ref + onLayout).
 * - Tur "Demoyu dene" ve ilk kayıttan sonra otomatik başlar; görüldüğü cihazda saklanır.
 * - Menüdeki "Turu tekrar başlat" ile istenince yeniden açılır.
 */
import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TourTargetId =
    | 'explore-card'
    | 'explore-categories'
    | 'tab-create'
    | 'tab-Teams'
    | 'tab-Messages'
    | 'tab-Profile';

export interface TourStep {
    target: TourTargetId;
    title: string;
    text: string;
    /** Adım gösterilmeden önce açılacak sekme */
    tab?: 'Explore';
}

export const TOUR_STEPS: TourStep[] = [
    {
        target: 'explore-card',
        title: 'Projeleri keşfet',
        text: 'Bir proje kartına dokun; detaylarını, ekibini ve aranan rolleri gör.',
        tab: 'Explore',
    },
    {
        target: 'explore-categories',
        title: 'Alanına göre filtrele',
        text: 'Kategorilere dokunarak sadece ilgilendiğin projeleri listele.',
        tab: 'Explore',
    },
    {
        target: 'tab-create',
        title: 'Kendi projeni başlat',
        text: 'Artıya dokun, projeni oluştur ve takım arkadaşı aramaya başla.',
    },
    {
        target: 'tab-Teams',
        title: 'Ekiplerim',
        text: 'Yeteneklerine göre sana uygun ekipler ve eşleşmeler burada.',
    },
    {
        target: 'tab-Messages',
        title: 'Mesajlar',
        text: 'Ekibinle ve proje sahipleriyle buradan konuş.',
    },
    {
        target: 'tab-Profile',
        title: 'Profilin',
        text: 'Yeteneklerini ve projelerini buradan düzenle; sol üstteki logo menüyü açar.',
    },
];

const SEEN_KEY = 'teamlink_tour_seen_v1';

type Navigate = (routeName: string) => void;

interface TourContextValue {
    /** Tur şu an ekranda mı */
    active: boolean;
    stepIndex: number;
    /** Ana ekran açılınca tur başlasın (onlyIfUnseen: daha önce görüldüyse başlama) */
    requestStart: (opts?: { onlyIfUnseen?: boolean }) => void;
    /** Bekleyen bir başlatma isteği var mı (overlay bunu görünce turu açar) */
    pending: boolean;
    begin: () => void;
    next: () => void;
    finish: () => void;
    registerTarget: (id: TourTargetId, view: View | null) => void;
    getTarget: (id: TourTargetId) => View | null;
    /** Sekme çubuğu, turun sekme değiştirebilmesi için kendi navigate'ini kaydeder */
    setNavigate: (fn: Navigate | null) => void;
    navigate: Navigate;
}

const noop = () => {};

// Sağlayıcı yokken (ör. testlerde tek ekran render edilirken) hiçbir şey yapmayan varsayılan
const TourContext = createContext<TourContextValue>({
    active: false,
    stepIndex: 0,
    requestStart: noop,
    pending: false,
    begin: noop,
    next: noop,
    finish: noop,
    registerTarget: noop,
    getTarget: () => null,
    setNavigate: noop,
    navigate: noop,
});

export function TourProvider({ children }: { children: React.ReactNode }) {
    const [active, setActive] = useState(false);
    const [pending, setPending] = useState(false);
    const [stepIndex, setStepIndex] = useState(0);
    const targets = useRef(new Map<TourTargetId, View>());
    const navigateRef = useRef<Navigate | null>(null);

    const requestStart = useCallback((opts?: { onlyIfUnseen?: boolean }) => {
        if (!opts?.onlyIfUnseen) {
            setPending(true);
            return;
        }
        AsyncStorage.getItem(SEEN_KEY)
            .then((seen) => {
                if (!seen) setPending(true);
            })
            .catch(() => setPending(true));
    }, []);

    const begin = useCallback(() => {
        setPending(false);
        setStepIndex(0);
        setActive(true);
    }, []);

    const finish = useCallback(() => {
        setActive(false);
        setPending(false);
        setStepIndex(0);
        AsyncStorage.setItem(SEEN_KEY, '1').catch(noop);
    }, []);

    const next = useCallback(() => {
        setStepIndex((i) => {
            if (i + 1 >= TOUR_STEPS.length) {
                finish();
                return 0;
            }
            return i + 1;
        });
    }, [finish]);

    const registerTarget = useCallback((id: TourTargetId, view: View | null) => {
        if (view) targets.current.set(id, view);
        else targets.current.delete(id);
    }, []);

    const getTarget = useCallback((id: TourTargetId) => targets.current.get(id) ?? null, []);

    const setNavigate = useCallback((fn: Navigate | null) => {
        navigateRef.current = fn;
    }, []);

    const navigate = useCallback((routeName: string) => {
        navigateRef.current?.(routeName);
    }, []);

    const value = useMemo(
        () => ({
            active,
            stepIndex,
            requestStart,
            pending,
            begin,
            next,
            finish,
            registerTarget,
            getTarget,
            setNavigate,
            navigate,
        }),
        [active, stepIndex, requestStart, pending, begin, next, finish, registerTarget, getTarget, setNavigate, navigate],
    );

    return <TourContext.Provider value={value}>{children}</TourContext.Provider>;
}

export function useTour() {
    return useContext(TourContext);
}

/** Bir görünümü tur hedefi olarak kaydeder: `<View ref={useTourTarget('tab-create')} collapsable={false}>` */
export function useTourTarget(id: TourTargetId) {
    const { registerTarget } = useTour();
    return useCallback((view: View | null) => registerTarget(id, view), [id, registerTarget]);
}
