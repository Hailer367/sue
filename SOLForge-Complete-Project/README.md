# SOLForge - Personal Solana Token Management App

SOLForge is a React Native mobile application built with Expo for personal Solana token management. Create, manage, and burn SPL tokens directly from your mobile device with support for Phantom and Solflare wallets.

## ✨ Features

- **🪙 SPL Token Creation**: Launch custom tokens with name, symbol, decimals, supply, description, and image
- **🔐 Authority Management**: Revoke mint and freeze authorities for community trust
- **🔥 Token Burning**: Permanently reduce token supply
- **💼 Wallet Integration**: Support for Phantom and Solflare wallets via Mobile Wallet Adapter
- **🏊 Liquidity Pools**: Create and remove liquidity pools (Coming Soon)
- **📱 Mobile-First**: Built specifically for mobile devices with clean, intuitive UI
- **🌐 Mainnet Ready**: Configured for Solana mainnet operations
- **🆓 No Fees**: Personal use app with no built-in fees

## 🏗️ Tech Stack

- **Frontend**: React Native with Expo
- **Language**: TypeScript
- **Blockchain**: Solana Web3.js & SPL Token library
- **Wallet**: Mobile Wallet Adapter for native wallet connections
- **UI**: React Native Elements with custom components
- **Navigation**: React Navigation
- **Build**: EAS (Expo Application Services)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), or [pnpm](https://pnpm.io/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [EAS CLI](https://docs.expo.dev/build/setup/) (for building)

### For Physical Device Testing:
- [Expo Go app](https://expo.dev/client) on your mobile device
- Phantom or Solflare wallet installed on your device

### For Emulator/Simulator:
- **Android**: Android Studio with Android SDK
- **iOS**: Xcode (macOS only)

## 🚀 Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repository-url>
cd SOLForge

# Install dependencies
npm install
# or
yarn install
# or  
pnpm install
```

### 2. Environment Configuration

```bash
# Copy the environment example file
cp .env.example .env

# Edit the .env file with your configuration
nano .env  # or use your preferred editor
```

**Required environment variables:**
- `EAS_PROJECT_ID`: Get this from https://expo.dev after creating a project
- `EXPO_ACCOUNT_OWNER`: Your Expo account username

**Optional but recommended:**
- `HELIUS_API_KEY`: For better RPC performance (get free key at https://helius.xyz)

### 3. Start Development Server

```bash
# Start the development server
npm start
# or
yarn start
# or
pnpm start
```

### 4. Run on Device/Emulator

After starting the dev server, you can:

- **Scan QR code** with Expo Go app (recommended for testing)
- **Press 'a'** to open in Android emulator
- **Press 'i'** to open in iOS simulator
- **Press 'w'** to open in web browser (limited functionality)

## 🔧 GitHub Codespaces Setup

SOLForge is fully configured to work in GitHub Codespaces for cloud development:

### 1. Create Codespace

1. Click the green **"Code"** button on your repository
2. Select **"Codespaces"** tab
3. Click **"Create codespace on main"**

### 2. Setup in Codespace

```bash
# Install dependencies (may be auto-installed)
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env with your values using the built-in editor
```

### 3. Start Development

```bash
# Start the development server
npm start

# The development server will be accessible via Codespace ports
# Use Expo Go app to scan the QR code displayed in the terminal
```

### 4. Port Forwarding

Codespaces will automatically forward the necessary ports (19000, 19001, 19002). Make sure these ports are set to "Public" in the Ports panel for external access.

## 📱 Building for Production

### EAS Build Setup

```bash
# Install EAS CLI globally
npm install -g @expo/eas-cli

# Login to your Expo account
eas login

# Configure your project
eas build:configure
```

### Build Commands

```bash
# Build for Android (APK for testing)
npm run build:android

# Build for iOS (requires Apple Developer account)
npm run build:ios

# Build for both platforms
npm run build:all
```

### Using SOLForge Profile

The app includes a custom EAS build profile named "SOLForge":

```bash
# Build using the SOLForge profile
eas build --platform android --profile SOLForge
eas build --platform ios --profile SOLForge
```

## 📖 Usage Guide

### 1. Connect Wallet
- Launch the app and tap "Connect Wallet" on the home screen
- Choose between Phantom or Solflare wallet
- Approve the connection request in your wallet app

### 2. Create SPL Token
- Navigate to the "Create Token" tab
- Fill in token details:
  - **Name**: Full token name (e.g., "My Awesome Token")
  - **Symbol**: Short symbol (max 8 characters, e.g., "MAT")
  - **Decimals**: Decimal places (recommended: 6)
  - **Total Supply**: Number of tokens to mint
  - **Description**: Token description
  - **Image**: Optional token image
- Choose authority options:
  - **Revoke Freeze Authority**: Recommended for liquidity pools
  - **Revoke Mint Authority**: Prevents additional minting
- Tap "Create Token" and approve the transaction

### 3. Manage Authorities
- Go to "Authority Management" screen
- Enter token mint address
- Choose to revoke mint or freeze authority
- Confirm transaction in your wallet

### 4. Burn Tokens
- Navigate to "Burn" tab
- Enter token mint address and amount to burn
- Confirm the permanent action
- Approve transaction in your wallet

## 🔒 Security Notes

- **Private Keys**: Never share your private keys or seed phrases
- **Mainnet Operations**: All operations are performed on Solana mainnet with real SOL
- **Transaction Costs**: Each operation requires SOL for transaction fees
- **Irreversible Actions**: Token burning and authority revocation cannot be undone

## 🛠️ Development

### Project Structure

```
SOLForge/
├── src/
│   ├── components/         # Reusable UI components
│   │   └── ui/            # Basic UI components (Button, Input, etc.)
│   ├── contexts/          # React contexts (WalletContext)
│   ├── hooks/             # Custom React hooks
│   ├── navigation/        # Navigation configuration
│   ├── screens/           # App screens
│   ├── services/          # Blockchain services (TokenService, etc.)
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Utility functions
├── assets/                # Static assets (images, icons)
├── App.tsx                # Main app component
├── app.config.js          # Expo configuration
├── eas.json              # EAS build configuration
├── package.json          # Dependencies and scripts
└── README.md             # This file
```

### Key Files

- **`src/contexts/WalletContext.tsx`**: Wallet connection and management
- **`src/services/TokenService.ts`**: SPL token operations
- **`src/services/LiquidityService.ts`**: Raydium integration (future)
- **`src/screens/TokenCreatorScreen.tsx`**: Main token creation interface
- **`eas.json`**: Contains the SOLForge build profile

### Available Scripts

```bash
# Development
npm start                    # Start development server
npm run android             # Run on Android
npm run ios                 # Run on iOS

# Building
npm run build:android       # Build Android APK
npm run build:ios          # Build iOS app
npm run build:all          # Build for both platforms

# Maintenance
npm run lint               # Run ESLint
npm run type-check         # TypeScript type checking
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

**Build Failures**:
- Ensure all environment variables are set correctly
- Clear Expo cache: `expo start --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`

**Wallet Connection Issues**:
- Ensure you have Phantom or Solflare installed
- Check that wallet apps are up to date
- Verify your device has a stable internet connection

**Transaction Failures**:
- Check your SOL balance for transaction fees
- Verify token mint addresses are correct
- Ensure you have proper authorities for the operation

### Getting Help

- Check the [Expo documentation](https://docs.expo.dev/)
- Review [Solana Web3.js docs](https://solana-labs.github.io/solana-web3.js/)
- Consult [Mobile Wallet Adapter docs](https://github.com/solana-mobile/mobile-wallet-adapter)

## 🙏 Acknowledgments

- [Solana Labs](https://solana.com/) for the blockchain infrastructure
- [Expo Team](https://expo.dev/) for the development platform
- [Solana Mobile](https://solanamobile.com/) for Mobile Wallet Adapter
- [Raydium](https://raydium.io/) for DEX integration
- [OrionTools](https://oriontools.io/) for UI/UX inspiration

---

**⚠️ Disclaimer**: This app is for personal use only. Always verify transactions before signing. The developers are not responsible for any loss of funds due to user error or misuse.
