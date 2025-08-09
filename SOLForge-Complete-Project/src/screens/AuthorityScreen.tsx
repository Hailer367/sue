import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PublicKey } from '@solana/web3.js';
import { useWallet } from '@/contexts/WalletContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { tokenService } from '@/services/TokenService';

const AuthorityScreen: React.FC = () => {
  const { connected, signTransaction } = useWallet();
  const [loading, setLoading] = useState({ mint: false, freeze: false });
  const [mintAddress, setMintAddress] = useState('');

  const handleRevokeMintAuthority = async () => {
    if (!connected) {
      Alert.alert('Wallet Not Connected', 'Please connect your wallet first.');
      return;
    }

    if (!mintAddress.trim()) {
      Alert.alert('Validation Error', 'Please enter a token mint address.');
      return;
    }

    try {
      const mint = new PublicKey(mintAddress);
      setLoading(prev => ({ ...prev, mint: true }));

      const signature = await tokenService.revokeMintAuthority(
        mint,
        null as any, // Simplified
        signTransaction
      );

      Alert.alert(
        'Mint Authority Revoked!',
        `No more tokens can be minted for this token.\nTransaction: ${signature}`
      );
    } catch (error) {
      console.error('Revoke mint authority error:', error);
      Alert.alert(
        'Operation Failed',
        error instanceof Error ? error.message : 'Unknown error occurred'
      );
    } finally {
      setLoading(prev => ({ ...prev, mint: false }));
    }
  };

  const handleRevokeFreezeAuthority = async () => {
    if (!connected) {
      Alert.alert('Wallet Not Connected', 'Please connect your wallet first.');
      return;
    }

    if (!mintAddress.trim()) {
      Alert.alert('Validation Error', 'Please enter a token mint address.');
      return;
    }

    try {
      const mint = new PublicKey(mintAddress);
      setLoading(prev => ({ ...prev, freeze: true }));

      const signature = await tokenService.revokeFreezeAuthority(
        mint,
        null as any, // Simplified
        signTransaction
      );

      Alert.alert(
        'Freeze Authority Revoked!',
        `Token accounts can no longer be frozen.\nTransaction: ${signature}`
      );
    } catch (error) {
      console.error('Revoke freeze authority error:', error);
      Alert.alert(
        'Operation Failed',
        error instanceof Error ? error.message : 'Unknown error occurred'
      );
    } finally {
      setLoading(prev => ({ ...prev, freeze: false }));
    }
  };

  if (!connected) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notConnectedContainer}>
          <Ionicons name="wallet-outline" size={64} color="#6b7280" />
          <Text style={styles.notConnectedText}>
            Connect your wallet to manage authorities
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Ionicons name="shield-checkmark" size={48} color="#f59e0b" />
          <Text style={styles.title}>Authority Management</Text>
          <Text style={styles.subtitle}>
            Revoke mint and freeze authorities for trust
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Token Mint Address"
            value={mintAddress}
            onChangeText={setMintAddress}
            placeholder="Enter token mint address..."
          />

          <View style={styles.buttonGroup}>
            <Button
              title="Revoke Mint Authority"
              onPress={handleRevokeMintAuthority}
              loading={loading.mint}
              disabled={loading.mint || loading.freeze}
              variant="primary"
              size="large"
            />

            <Button
              title="Revoke Freeze Authority"
              onPress={handleRevokeFreezeAuthority}
              loading={loading.freeze}
              disabled={loading.mint || loading.freeze}
              variant="secondary"
              size="large"
            />
          </View>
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
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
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
  form: {
    gap: 16,
  },
  buttonGroup: {
    marginTop: 16,
    gap: 12,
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

export default AuthorityScreen;