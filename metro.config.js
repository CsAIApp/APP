/**
 * Metro configuration to ensure problematic node_modules are transformed
 * so that Hermes can run the bundle (transpile private fields, etc).
 */
const { getDefaultConfig } = require('expo/metro-config');
const defaultConfig = getDefaultConfig(__dirname);

module.exports = {
  ...defaultConfig,
  resolver: {
    ...defaultConfig.resolver,
    sourceExts: [...defaultConfig.resolver.sourceExts, 'cjs'],
  },
  transformer: {
    ...defaultConfig.transformer,
    babelTransformerPath: defaultConfig.transformer?.babelTransformerPath,
  },
  // Optionally increase the max workers if bundling is slow in dev
  // server: { enhanceMiddleware: (middleware) => middleware },
};
