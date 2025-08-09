import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWallet } from '@/contexts/WalletContext';
import Button from '@/components/ui/Button';
import { NavigationProps } from '@/types';

const HomeScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const { connected, publicKey, connect, disconnect } = useWallet();
  const [balance, setBalance] = useState<number>(0);

  useEffect(() => {
    if (connected && publicKey) {
      // Fetch SOL balance here
      fetchBalance();
    }
  }, [connected, publicKey]);

  const fetchBalance = async () => {
    // Implementation to fetch SOL balance
    // This would use the Solana connection
    setBalance(0); // Placeholder
  };

  const handleConnect = async () => {
    try {
      await connect();
    } catch (error) {
      Alert.alert('Connection Failed', 'Failed to connect wallet. Please try again.');
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnect();
    } catch (error) {
      Alert.alert('Disconnect Failed', 'Failed to disconnect wallet.');
    }
  };

  const features = [
    {
      title: 'Create Token',
      description: 'Launch custom SPL tokens with metadata',
      icon: 'add-circle',
      screen: 'Create Token',
      color: '#10b981',
    },
    {
      title: 'Manage Authority',
      description: 'Revoke mint and freeze authorities',
      icon: 'shield-checkmark',
      screen: 'Authority',
      color: '#f59e0b',
    },
    {
      title: 'Burn Tokens',
      description: 'Permanently reduce token supply',
      icon: 'flame',
      screen: 'Burn',
      color: '#ef4444',
    },
    {
      title: 'Liquidity Pools',
      description: 'Create and manage liquidity pools',
      icon: 'water',
      screen: 'Liquidity',
      color: '#3b82f6',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>SOLForge</Text>
          <Text style={styles.subtitle}>Personal Solana Token Management</Text>
        </View>

        <View style={styles.walletSection}>
          {connected ? (
            <View style={styles.connectedWallet}>
              <View style={styles.walletInfo}>
                <Ionicons name="wallet" size={24} color="#10b981" />
                <View style={styles.walletDetails}>
                  <Text style={styles.walletAddress}>
                    {publicKey?.toBase58().slice(0, 8)}...{publicKey?.toBase58().slice(-8)}
                  </Text>
                  <Text style={styles.walletBalance}>{balance.toFixed(4)} SOL</Text>
                </View>
              </View>
              <Button
                title="Disconnect"
                onPress={handleDisconnect}
                variant="secondary"
                size="small"
              />
            </View>
          ) : (
            <View style={styles.disconnectedWallet}>
              <Ionicons name="wallet-outline" size={48} color="#6b7280" />
              <Text style={styles.connectText}>Connect your Solana wallet to get started</Text>
              <Button
                title="Connect Wallet"
                onPress={handleConnect}
                variant="primary"
              />
            </View>
          )}
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.featureCard, { borderLeftColor: feature.color }]}
                onPress={() => navigation.navigate(feature.screen)}
                disabled={!connected}
              >
                <Ionicons 
                  name={feature.icon as keyof typeof Ionicons.glyphMap} 
                  size={32} 
                  color={connected ? feature.color : '#6b7280'} 
                />
                <View style={styles.featureContent}>
                  <Text style={[styles.featureTitle, !connected && styles.disabledText]}>
                    {feature.title}
                  </Text>
                  <Text style={[styles.featureDescription, !connected && styles.disabledText]}>
                    {feature.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {!connected && (
          <View style={styles.notice}>
            <Ionicons name="information-circle" size={20} color="#f59e0b" />
            <Text style={styles.noticeText}>
              Connect your wallet to access all features
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
  walletSection: {
    marginBottom: 32,
  },
  connectedWallet: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  walletInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  walletDetails: {
    marginLeft: 12,
  },
  walletAddress: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
  },
  walletBalance: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 2,
  },
  disconnectedWallet: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
  },
  connectText: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    marginVertical: 16,
  },
  featuresSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  featuresGrid: {
    gap: 16,
  },
  featureCard: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
  },
  featureContent: {
    marginLeft: 16,
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#9ca3af',
  },
  disabledText: {
    color: '#6b7280',
  },
  notice: {
    backgroundColor: '#fef3c7',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  noticeText: {
    fontSize: 14,
    color: '#92400e',
    marginLeft: 8,
    flex: 1,
  },
});

export default HomeScreen;
