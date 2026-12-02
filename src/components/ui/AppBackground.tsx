import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  cancelAnimation,
  useReducedMotion,
} from 'react-native-reanimated';
import Svg, {
  Defs,
  RadialGradient,
  LinearGradient as SvgLinearGradient,
  Stop,
  Rect,
  Path,
} from 'react-native-svg';
import { DesignTokens } from '../../theme/colors';

export type AppBackgroundIntensity = 'auth' | 'list';

export interface AppBackgroundProps {
  children?: React.ReactNode;
  /**
   * 'auth': Richer ambient depth for welcome, login, and register screens
   * 'list': Calmer ambient wash for Pano, project detail, and profile screens
   */
  intensity?: AppBackgroundIntensity;
  /**
   * Disables subtle ambient motion when needed (e.g. reduced motion or tests)
   */
  disableMotion?: boolean;
  testID?: string;
}

/**
 * Calibrated peak stop opacities per intensity mode.
 * Kept strictly within WCAG AA (>= 4.5:1) contrast bounds for text.secondary (#B0BDD0).
 */
export const AMBIENT_OPACITY_PRESETS = {
  auth: {
    blueOrb: 0.22,
    orangeOrb: 0.15,
    midBlueOrb: 0.11,
    ribbonBlue: 0.12,
    ribbonOrange: 0.09,
    layerOpacity: 1.0,
  },
  list: {
    blueOrb: 0.11,
    orangeOrb: 0.075,
    midBlueOrb: 0.055,
    ribbonBlue: 0.06,
    ribbonOrange: 0.045,
    layerOpacity: 0.9,
  },
} as const;

/**
 * <AppBackground />
 * Resolution-independent, seamless, gently breathing ambient vector background
 * built with react-native-svg + react-native-reanimated (GPU-only transforms).
 */
export const AppBackground: React.FC<AppBackgroundProps> = ({
  children,
  intensity = 'list',
  disableMotion = false,
  testID = 'app-background',
}) => {
  const reducedMotion = useReducedMotion();
  const shouldAnimate = !disableMotion && !reducedMotion;
  const preset = AMBIENT_OPACITY_PRESETS[intensity];

  // Two asynchronous slow-breathing cycles for organic, non-repetitive motion
  const coolDrift = useSharedValue(0);
  const warmDrift = useSharedValue(0);

  useEffect(() => {
    if (!shouldAnimate) {
      cancelAnimation(coolDrift);
      cancelAnimation(warmDrift);
      coolDrift.value = 0;
      warmDrift.value = 0;
      return;
    }

    coolDrift.value = withRepeat(
      withTiming(1, {
        duration: 15000,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true
    );

    warmDrift.value = withRepeat(
      withTiming(1, {
        duration: 19000,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true
    );

    return () => {
      cancelAnimation(coolDrift);
      cancelAnimation(warmDrift);
    };
  }, [shouldAnimate, coolDrift, warmDrift]);

  const coolLayerStyle = useAnimatedStyle(() => {
    const t = coolDrift.value;
    return {
      transform: [
        { translateX: -14 + t * 28 },
        { translateY: -10 + t * 22 },
        { scale: 0.98 + t * 0.06 },
      ],
    };
  });

  const warmLayerStyle = useAnimatedStyle(() => {
    const t = warmDrift.value;
    return {
      transform: [
        { translateX: 14 - t * 28 },
        { translateY: 12 - t * 22 },
        { scale: 1.04 - t * 0.06 },
      ],
    };
  });

  return (
    <View testID={testID} style={styles.root}>
      {/* Fixed, non-scrolling high-resolution vector ambient backdrop */}
      <View
        testID={`${testID}-ambient-layer`}
        style={[styles.fixedLayer, { opacity: preset.layerOpacity }]}
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
      >
        {/* Layer 1: Upper-right & mid-right cool brand indigo/blue ambient sweep */}
        <Animated.View
          testID={`${testID}-cool-layer`}
          style={[styles.overscanLayer, coolLayerStyle]}
        >
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 400 860"
            preserveAspectRatio="xMidYMid slice"
          >
            <Defs>
              <RadialGradient
                id="tlAmbientBlue"
                cx="82%"
                cy="18%"
                rx="64%"
                ry="38%"
                fx="82%"
                fy="18%"
              >
                <Stop
                  offset="0%"
                  stopColor={DesignTokens.banner.blue}
                  stopOpacity={preset.blueOrb}
                />
                <Stop
                  offset="38%"
                  stopColor={DesignTokens.brand.indigo}
                  stopOpacity={preset.blueOrb * 0.58}
                />
                <Stop
                  offset="74%"
                  stopColor={DesignTokens.brand.navy}
                  stopOpacity={preset.blueOrb * 0.18}
                />
                <Stop
                  offset="100%"
                  stopColor={DesignTokens.bg.base}
                  stopOpacity={0}
                />
              </RadialGradient>

              <RadialGradient
                id="tlAmbientMidBlue"
                cx="94%"
                cy="52%"
                rx="46%"
                ry="28%"
                fx="94%"
                fy="52%"
              >
                <Stop
                  offset="0%"
                  stopColor={DesignTokens.brand.blue}
                  stopOpacity={preset.midBlueOrb}
                />
                <Stop
                  offset="55%"
                  stopColor={DesignTokens.brand.indigo}
                  stopOpacity={preset.midBlueOrb * 0.4}
                />
                <Stop
                  offset="100%"
                  stopColor={DesignTokens.bg.base}
                  stopOpacity={0}
                />
              </RadialGradient>

              <SvgLinearGradient
                id="tlRibbonBlue"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <Stop
                  offset="0%"
                  stopColor={DesignTokens.banner.blue}
                  stopOpacity={0}
                />
                <Stop
                  offset="45%"
                  stopColor={DesignTokens.brand.blue}
                  stopOpacity={preset.ribbonBlue}
                />
                <Stop
                  offset="100%"
                  stopColor={DesignTokens.brand.indigo}
                  stopOpacity={0}
                />
              </SvgLinearGradient>
            </Defs>

            <Rect x="0" y="0" width="400" height="860" fill="url(#tlAmbientBlue)" />
            <Rect x="0" y="0" width="400" height="860" fill="url(#tlAmbientMidBlue)" />

            {/* Crisp vector brand arc sweep (top-right) */}
            <Path
              d="M 110 -40 C 210 70, 315 110, 440 230 L 440 315 C 300 205, 195 160, 75 20 Z"
              fill="url(#tlRibbonBlue)"
            />
          </Svg>
        </Animated.View>

        {/* Layer 2: Lower-left warm brand orange & muted crimson counter-sweep */}
        <Animated.View
          testID={`${testID}-warm-layer`}
          style={[styles.overscanLayer, warmLayerStyle]}
        >
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 400 860"
            preserveAspectRatio="xMidYMid slice"
          >
            <Defs>
              <RadialGradient
                id="tlAmbientOrange"
                cx="16%"
                cy="78%"
                rx="60%"
                ry="34%"
                fx="16%"
                fy="78%"
              >
                <Stop
                  offset="0%"
                  stopColor={DesignTokens.brand.orange}
                  stopOpacity={preset.orangeOrb}
                />
                <Stop
                  offset="42%"
                  stopColor={DesignTokens.banner.red}
                  stopOpacity={preset.orangeOrb * 0.45}
                />
                <Stop
                  offset="78%"
                  stopColor={DesignTokens.brand.indigo}
                  stopOpacity={preset.orangeOrb * 0.14}
                />
                <Stop
                  offset="100%"
                  stopColor={DesignTokens.bg.base}
                  stopOpacity={0}
                />
              </RadialGradient>

              <SvgLinearGradient
                id="tlRibbonOrange"
                x1="0%"
                y1="100%"
                x2="100%"
                y2="0%"
              >
                <Stop
                  offset="0%"
                  stopColor={DesignTokens.brand.orange}
                  stopOpacity={0}
                />
                <Stop
                  offset="50%"
                  stopColor={DesignTokens.banner.orange}
                  stopOpacity={preset.ribbonOrange}
                />
                <Stop
                  offset="100%"
                  stopColor={DesignTokens.banner.red}
                  stopOpacity={0}
                />
              </SvgLinearGradient>
            </Defs>

            <Rect x="0" y="0" width="400" height="860" fill="url(#tlAmbientOrange)" />

            {/* Crisp vector brand arc sweep (bottom-left) */}
            <Path
              d="M -40 570 C 90 660, 195 725, 340 890 L 245 890 C 125 760, 45 715, -40 650 Z"
              fill="url(#tlRibbonOrange)"
            />
          </Svg>
        </Animated.View>

        {/* Layer 3: Subtle top & bottom scrim so headers and bottom bars stay ultra-clean */}
        <View style={styles.scrimLayer}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 400 860"
            preserveAspectRatio="none"
          >
            <Defs>
              <SvgLinearGradient id="tlEdgeScrim" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor={DesignTokens.bg.base} stopOpacity={0.72} />
                <Stop offset="12%" stopColor={DesignTokens.bg.base} stopOpacity={0} />
                <Stop offset="86%" stopColor={DesignTokens.bg.base} stopOpacity={0} />
                <Stop offset="100%" stopColor={DesignTokens.bg.base} stopOpacity={0.78} />
              </SvgLinearGradient>
            </Defs>
            <Rect x="0" y="0" width="400" height="860" fill="url(#tlEdgeScrim)" />
          </Svg>
        </View>
      </View>

      {/* Foreground Screen Content */}
      <View style={styles.contentLayer}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: DesignTokens.bg.base,
  },
  fixedLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: DesignTokens.bg.base,
    overflow: 'hidden',
  },
  overscanLayer: {
    position: 'absolute',
    top: -36,
    right: -36,
    bottom: -36,
    left: -36,
  },
  scrimLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  contentLayer: {
    flex: 1,
  },
});

export default AppBackground;
