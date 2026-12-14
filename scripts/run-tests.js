/**
 * TeamLink Layered Test Runner (Levels 1, 2, 3, 4)
 * Uses @babel/core (installed in node_modules) to transpile TypeScript & JSX on the fly
 * and runs tests with a lightweight React hooks + tree renderer so all unit, component,
 * screen integration (Terms Gate), and layout matrix tests execute deterministically in Node.
 */

const fs = require('fs');
const path = require('path');
const Module = require('module');
const babel = require('@babel/core');

const ROOT = path.resolve(__dirname, '..');
global.__DEV__ = true;

// Mock modules for React Native environment in Node
const mockSharedValue = (init) => ({ value: init });

const MOCK_MODULES = {
  'react-native': createReactNativeMock(),
  'react-native-safe-area-context': {
    useSafeAreaInsets: () => ({ top: 44, bottom: 34, left: 0, right: 0 }),
    SafeAreaProvider: ({ children }) => children,
  },
  '@expo/vector-icons': {
    Ionicons: (props) => ({ $$typeof: Symbol.for('react.element'), type: 'Ionicons', props }),
    FontAwesome5: (props) => ({ $$typeof: Symbol.for('react.element'), type: 'FontAwesome5', props }),
    Feather: (props) => ({ $$typeof: Symbol.for('react.element'), type: 'Feather', props }),
  },
  'react-native-reanimated': {
    __esModule: true,
    default: {
      View: 'Animated.View',
      Text: 'Animated.Text',
    },
    useSharedValue: mockSharedValue,
    useAnimatedStyle: (fn) => {
      try {
        return fn();
      } catch {
        return {};
      }
    },
    interpolate: (v, input, output) => output[0],
    Extrapolation: { CLAMP: 'clamp' },
    withTiming: (toValue) => toValue,
    withRepeat: (animation) => animation,
    cancelAnimation: () => {},
    Easing: {
      out: (x) => x,
      inOut: (x) => x,
      cubic: (x) => x,
      sin: (x) => x,
    },
    runOnJS: (fn) => fn,
    useReducedMotion: () => false,
  },
  'react-native-gesture-handler': {
    ScrollView: 'ScrollView',
    GestureDetector: ({ children }) => children,
    Gesture: {
      Pan: () => {
        const chain = {
          activeOffsetY: () => chain,
          failOffsetX: () => chain,
          onUpdate: () => chain,
          onEnd: () => chain,
        };
        return chain;
      },
    },
  },
  'react-native-svg': {
    __esModule: true,
    default: 'Svg',
    Svg: 'Svg',
    Path: 'Path',
    Defs: 'Defs',
    LinearGradient: 'SvgLinearGradient',
    RadialGradient: 'SvgRadialGradient',
    Stop: 'Stop',
    Rect: 'Rect',
    Circle: 'Circle',
    G: 'G',
    Pattern: 'Pattern',
  },
  'expo-blur': {
    BlurView: 'BlurView',
  },
  'expo-linear-gradient': {
    LinearGradient: 'LinearGradient',
  },
  'expo-haptics': {
    impactAsync: async () => {},
    notificationAsync: async () => {},
    selectionAsync: async () => {},
    ImpactFeedbackStyle: { Light: 'light', Medium: 'medium', Heavy: 'heavy' },
    NotificationFeedbackType: { Success: 'success', Warning: 'warning', Error: 'error' },
  },
  'expo-image': {
    Image: 'ExpoImage',
  },
  'expo-secure-store': {
    getItemAsync: async () => null,
    setItemAsync: async () => {},
    deleteItemAsync: async () => {},
  },
  'expo-image-picker': {
    requestMediaLibraryPermissionsAsync: async () => ({ granted: false }),
    launchImageLibraryAsync: async () => ({ canceled: true }),
  },
  'expo-image-manipulator': {
    manipulateAsync: async (uri) => ({ uri }),
    SaveFormat: { JPEG: 'jpeg' },
  },
  'expo-notifications': {
    requestPermissionsAsync: async () => ({ granted: false }),
  },
  '@react-native-async-storage/async-storage': {
    __esModule: true,
    default: {
      getItem: async () => null,
      setItem: async () => {},
      removeItem: async () => {},
    },
  },
  'react-i18next': {
    useTranslation: () => ({ t: (k) => k }),
  },
};

function flattenStyle(style) {
  if (!style) return {};
  if (Array.isArray(style)) {
    return style.reduce((acc, item) => Object.assign(acc, flattenStyle(item)), {});
  }
  if (typeof style === 'object') {
    return { ...style };
  }
  return {};
}

function createReactNativeMock() {
  let currentWindow = { width: 375, height: 812, fontScale: 1.0, scale: 2 };
  const announcements = [];

  return {
    __setWindowDimensions: (dims) => {
      currentWindow = { ...currentWindow, ...dims };
    },
    __getAnnouncements: () => announcements,
    __clearAnnouncements: () => {
      announcements.length = 0;
    },
    View: 'View',
    Text: 'Text',
    TextInput: 'TextInput',
    ScrollView: 'ScrollView',
    Pressable: 'Pressable',
    TouchableOpacity: 'TouchableOpacity',
    TouchableWithoutFeedback: 'TouchableWithoutFeedback',
    ActivityIndicator: 'ActivityIndicator',
    Modal: ({ visible, children }) => (visible ? children : null),
    Image: 'Image',
    KeyboardAvoidingView: 'KeyboardAvoidingView',
    Platform: { OS: 'ios', select: (obj) => obj.ios ?? obj.default },
    StyleSheet: {
      create: (styles) => styles,
      flatten: flattenStyle,
      absoluteFill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
      absoluteFillObject: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
    },
    Dimensions: {
      get: () => currentWindow,
    },
    useWindowDimensions: () => currentWindow,
    AccessibilityInfo: {
      announceForAccessibility: (msg) => {
        announcements.push(msg);
      },
    },
    Share: {
      share: async () => ({ action: 'sharedAction' }),
    },
    Linking: {
      openURL: async () => true,
    },
    BackHandler: {
      addEventListener: () => ({ remove: () => {} }),
    },
    Alert: {
      alert: () => {},
    },
  };
}

// Register path alias & Babel compiler hook
const origResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (MOCK_MODULES[request]) {
    return request;
  }
  if (request.startsWith('@/')) {
    const mapped = path.join(ROOT, 'src', request.slice(2));
    return origResolveFilename.call(this, mapped, parent, isMain, options);
  }
  return origResolveFilename.call(this, request, parent, isMain, options);
};

const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (MOCK_MODULES[request]) {
    return MOCK_MODULES[request];
  }
  return origLoad.call(this, request, parent, isMain);
};

function compileTsFile(module, filename) {
  const source = fs.readFileSync(filename, 'utf8');
  const result = babel.transformSync(source, {
    filename,
    presets: ['babel-preset-expo'],
    babelrc: false,
    configFile: false,
  });
  module._compile(result.code, filename);
}

require.extensions['.ts'] = compileTsFile;
require.extensions['.tsx'] = compileTsFile;
require.extensions['.webp'] = (mod, filename) => {
  mod.exports = filename;
};
require.extensions['.png'] = (mod, filename) => {
  mod.exports = filename;
};
require.extensions['.jpg'] = (mod, filename) => {
  mod.exports = filename;
};

// Run all test files sequentially and collect results
const testFiles = [
  path.join(ROOT, 'src/__tests__/level1.unit.test.ts'),
  path.join(ROOT, 'src/__tests__/level2.components.test.tsx'),
  path.join(ROOT, 'src/__tests__/level3.screens.test.tsx'),
  path.join(ROOT, 'src/__tests__/level4.layout-matrix.test.tsx'),
];

async function main() {
  let totalPassed = 0;
  let totalFailed = 0;

  for (const file of testFiles) {
    const mod = require(file);
    if (typeof mod.runSuite === 'function') {
      const { passed, failed } = await mod.runSuite();
      totalPassed += passed;
      totalFailed += failed;
    }
  }

  console.log('\n==================================================');
  console.log(`TOTAL TEST SUMMARY: ${totalPassed} passed, ${totalFailed} failed`);
  console.log('==================================================');

  if (totalFailed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
