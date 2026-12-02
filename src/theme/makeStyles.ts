/**
 * Theme-aware StyleSheet factory.
 *
 *   const useStyles = makeStyles((t) => ({ title: { color: t.text.primary } }));
 *   function Screen() { const styles = useStyles(); ... }
 *
 * Styles are created once per theme and cached. In light mode any color that
 * still holds a dark token value (for example the default colors inside
 * `Typography`) is swapped for its light counterpart.
 */

import { StyleSheet } from 'react-native';
import { useTokens } from '../context/ThemeContext';
import { DarkTokens, ThemeTokens, toLightColor } from './colors';

const COLOR_KEY = /color$/i;

function adaptStyleForLight(style: any): any {
    if (!style || typeof style !== 'object') return style;
    if (Array.isArray(style)) return style.map(adaptStyleForLight);
    const out: any = {};
    Object.keys(style).forEach((key) => {
        const value = style[key];
        if (typeof value === 'string' && COLOR_KEY.test(key)) {
            out[key] = toLightColor(value, key === 'color');
        } else if (value && typeof value === 'object') {
            out[key] = adaptStyleForLight(value);
        } else {
            out[key] = value;
        }
    });
    return out;
}

/** Adapts a style (or color map) built from dark tokens to the active theme. */
export function adaptStyle<T>(style: T, tokens: ThemeTokens): T {
    return tokens === DarkTokens ? style : adaptStyleForLight(style);
}

export function makeStyles<T extends StyleSheet.NamedStyles<T>>(
    factory: (t: ThemeTokens) => T
): () => T {
    const cache = new Map<ThemeTokens, T>();
    return function useStyles(): T {
        const tokens = useTokens();
        let styles = cache.get(tokens);
        if (!styles) {
            styles = StyleSheet.create(adaptStyle(factory(tokens), tokens));
            cache.set(tokens, styles);
        }
        return styles;
    };
}
