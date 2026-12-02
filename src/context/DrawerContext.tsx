import React, { createContext, useContext, useState, useCallback } from 'react';
import {
    SharedValue,
    useSharedValue,
    withTiming,
    Easing,
    useReducedMotion,
} from 'react-native-reanimated';

interface DrawerContextType {
    isOpen: boolean;
    progress: SharedValue<number>;
    openDrawer: () => void;
    closeDrawer: () => void;
    toggleDrawer: () => void;
    syncOpenState: (open: boolean) => void;
}

const DEFAULT_DRAWER_CONTEXT: DrawerContextType = {
    isOpen: false,
    progress: { value: 0 } as SharedValue<number>,
    openDrawer: () => {},
    closeDrawer: () => {},
    toggleDrawer: () => {},
    syncOpenState: () => {},
};

const DrawerContext = createContext<DrawerContextType>(DEFAULT_DRAWER_CONTEXT);

const ANIMATION_DURATION = 400;
const ANIMATION_EASING = Easing.out(Easing.cubic);

export const DrawerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const progress = useSharedValue(0);
    const reducedMotion = useReducedMotion();

    const animateTo = useCallback(
        (target: 0 | 1) => {
            setIsOpen(target === 1);
            if (reducedMotion) {
                progress.value = target;
            } else {
                progress.value = withTiming(target, {
                    duration: ANIMATION_DURATION,
                    easing: ANIMATION_EASING,
                });
            }
        },
        [progress, reducedMotion]
    );

    const openDrawer = useCallback(() => {
        animateTo(1);
    }, [animateTo]);

    const closeDrawer = useCallback(() => {
        animateTo(0);
    }, [animateTo]);

    const toggleDrawer = useCallback(() => {
        const next: 0 | 1 = isOpen || progress.value > 0.5 ? 0 : 1;
        animateTo(next);
    }, [isOpen, progress, animateTo]);

    const syncOpenState = useCallback((open: boolean) => {
        setIsOpen(open);
    }, []);

    return (
        <DrawerContext.Provider
            value={{
                isOpen,
                progress,
                openDrawer,
                closeDrawer,
                toggleDrawer,
                syncOpenState,
            }}
        >
            {children}
        </DrawerContext.Provider>
    );
};

export const useDrawer = (): DrawerContextType => {
    return useContext(DrawerContext);
};
