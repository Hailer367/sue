import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWallet } from '@/contexts/WalletContext';
import { tokenService } from '@/services/TokenService';
import { TokenAccount } from '@/types';

const WalletScreen: React.FC = () => {
  const { connected, publicKey } = useWallet();
  const [tokenAccounts, setTokenAccounts] = useState<TokenAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTokenAccounts = async () => {
    if (!connected || !publicKey) return;

    setLoading(true);
    try {
      const accounts = await tokenService.getTokenAccounts(publicKey);
      setTokenAccounts(accounts);
    } catch (error) {
      console.error('Error fetching token accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTokenAccounts();
    setRefreshing(false);
  };

  useEffect(() => {
    if (connected) {
      fetchTokenAccounts();
    }
  }, [connected, publicKey]);

  if (!connected) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notConnectedContainer}>
          <Ionicons name="wallet-outline" size={64} color="#6b7280" />
          <Text style={styles.notConnectedText}>
            Connect your wallet to view token accounts
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.title}>Your Tokens</Text>
          <Text style={styles.subtitle}>
            {publicKey?.toBase58().slice(0, 8)}...{publicKey?.toBase58().slice(-8)}
          </Text>
        </View>

        {tokenAccounts.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="library-outline" size={48} color="#6b7280" />
            <Text style={styles.emptyText}>No token accounts found</Text>
          </View>
        ) : (
          <View style={styles.tokenList}>
            {tokenAccounts.map((account, index) => (
              <View key={index} style={styles.tokenCard}>
                <View style={styles.tokenInfo}>
                  <Text style={styles.tokenAddress}>
                    {account.account.data.parsed.info.mint.slice(0, 8)}...
                    {account.account.data.parsed.info.mint.slice(-8)}
                  </Text>
                  <Text style={styles.tokenBalance}>
                    {account.account.data.parsed.info.tokenAmount.uiAmountString}
                  </Text>
                </View>
              </View>
            ))}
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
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
  emptyState: {
    alignItems: 'center',
    marginTop: 64,
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
    marginTop: 16,
  },
  tokenList: {
    gap: 12,
  },
  tokenCard: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 16,
  },
  tokenInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tokenAddress: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
  },
  tokenBalance: {
    fontSize: 16,
    color: '#10b981',
    fontWeight: 'bold',
  },
});

export default WalletScreen;