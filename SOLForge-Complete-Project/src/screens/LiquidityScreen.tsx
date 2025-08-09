import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWallet } from '@/contexts/WalletContext';

const LiquidityScreen: React.FC = () => {
  const { connected } = useWallet();

  if (!connected) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notConnectedContainer}>
          <Ionicons name="wallet-outline" size={64} color="#6b7280" />
          <Text style={styles.notConnectedText}>
            Connect your wallet to manage liquidity
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Ionicons name="water" size={48} color="#3b82f6" />
          <Text style={styles.title}>Liquidity Pools</Text>
          <Text style={styles.subtitle}>
            Create and manage liquidity pools
          </Text>
        </View>

        <View style={styles.comingSoon}>
          <Ionicons name="construct" size={32} color="#6b7280" />
          <Text style={styles.comingSoonText}>Coming Soon</Text>
          <Text style={styles.comingSoonDescription}>
            Liquidity pool management features are under development
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 64,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
  comingSoon: {
    alignItems: 'center',
  },
  comingSoonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6b7280',
    marginTop: 16,
    marginBottom: 8,
  },
  comingSoonDescription: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
  notConnectedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  notConnectedText: {
    fontSize: 18,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 24,
  },
});

export default LiquidityScreen;