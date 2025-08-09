import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';
import { WalletProvider } from './src/contexts/WalletContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <WalletProvider>
      <StatusBar style="light" backgroundColor="#1a1a2e" />
      <AppNavigator />
      <Toast />
    </WalletProvider>
  );
}
