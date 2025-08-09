import 'dotenv/config';

export default {
  expo: {
    name: "SOLForge",
    slug: "solforge",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "dark",
    backgroundColor: "#1a1a2e",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#1a1a2e"
    },
    assetBundlePatterns: [
      "**/*"
    ],
    ios: {
      supportsTablet: false,
      bundleIdentifier: "com.solforge.app",
      buildNumber: "1.0.0",
      infoPlist: {
        LSApplicationQueriesSchemes: [
          "phantom",
          "solflare"
        ]
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#1a1a2e"
      },
      package: "com.solforge.app",
      versionCode: 1,
      intentFilters: [
        {
          action: "VIEW",
          data: [
            {
              scheme: "https",
              host: "phantom.app"
            },
            {
              scheme: "https", 
              host: "solflare.com"
            }
          ],
          category: ["BROWSABLE", "DEFAULT"]
        }
      ]
    },
    web: {
      favicon: "./assets/favicon.png",
      bundler: "metro"
    },
    plugins: [
      "expo-router",
      [
        "expo-image-picker",
        {
          photosPermission: "SOLForge needs access to your photos to upload token images.",
          cameraPermission: "SOLForge needs access to your camera to take token images."
        }
      ]
    ],
    extra: {
      eas: {
        projectId: process.env.EAS_PROJECT_ID || "your-project-id-here"
      }
    },
    owner: process.env.EXPO_ACCOUNT_OWNER
  }
};
