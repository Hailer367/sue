const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname, {
  // [Web-only]: Enables CSS support in Metro.
  isCSSEnabled: true,
});

// Ensure that we resolve react-native to react-native-web when bundling for web
config.resolver.alias = {
  ...config.resolver.alias,
  // This needs to be added to ensure that react-native resolves correctly
  "react-native": "react-native-web",
};

// Add support for .cjs files
config.resolver.sourceExts.push('cjs');

// Add crypto polyfills for Solana
config.resolver.alias = {
  ...config.resolver.alias,
  crypto: require.resolve('react-native-crypto'),
  stream: require.resolve('readable-stream'),
  buffer: require.resolve('buffer'),
};

module.exports = withNativeWind(config, { input: './global.css' });
