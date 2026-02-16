const { getDefaultConfig } = require('expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

// Firebase Authエラーを解決するための設定
defaultConfig.resolver.unstable_enablePackageExports = false;

module.exports = defaultConfig;