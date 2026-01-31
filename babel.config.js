module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            'react-native-reanimated/plugin',
            [
                'module-resolver',
                {
                    root: ['.'],
                    alias: {
                        '@': './src',
                        '@components': './src/components',
                        '@screens': './src/screens',
                        '@theme': './src/theme',
                        '@navigation': './src/navigation',
                        '@hooks': './src/hooks',
                        '@utils': './src/utils',
                        '@types': './src/types',
                    },
                },
            ],
        ],
    };
};
