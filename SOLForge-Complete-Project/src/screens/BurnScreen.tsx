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

const BurnScreen: React.FC = () => {
  const { connected, signTransaction } = useWallet();
  const [loading, setLoading] = useState(false);
  const [mintAddress, setMintAddress] = useState('');
  const [amount, setAmount] = useState('');

  const handleBurnTokens = async () => {
    if (!connected) {
      Alert.alert('Wallet Not Connected', 'Please connect your wallet first.');
      return;
    }

    if (!mintAddress.trim() || !amount.trim()) {
      Alert.alert('Validation Error', 'Please fill in all fields.');
      return;
    }

    try {
      const mint = new PublicKey(mintAddress);
      const burnAmount = parseFloat(amount);

      if (isNaN(burnAmount) || burnAmount <= 0) {
        Alert.alert('Invalid Amount', 'Please enter a valid amount to burn.');
        return;
      }

      setLoading(true);

      const signature = await tokenService.burnTokens(
        { mint, amount: burnAmount },
        null as any, // Simplified - would need proper keypair
        signTransaction
      );

      Alert.alert(
        'Tokens Burned Successfully!',
        `${burnAmount} tokens have been permanently removed from circulation.\nTransaction: ${signature}`
      );

      setMintAddress('');
      setAmount('');
    } catch (error) {
      console.error('Token burn error:', error);
      Alert.alert(
        'Burn Failed',
        error instanceof Error ? error.message : 'Unknown error occurred'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!connected) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notConnectedContainer}>
          <Ionicons name="wallet-outline" size={64} color="#6b7280" />
          <Text style={styles.notConnectedText}>
            Connect your wallet to burn tokens
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Ionicons name="flame" size={48} color="#ef4444" />
          <Text style={styles.title}>Burn Tokens</Text>
          <Text style={styles.subtitle}>
            Permanently reduce token supply
          </Text>
        </View>

        <View style={styles.warningBox}>
          <Ionicons name="warning" size={24} color="#f59e0b" />
          <Text style={styles.warningText}>
            Warning: Burned tokens cannot be recovered. This action is permanent.
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Token Mint Address"
            value={mintAddress}
            onChangeText={setMintAddress}
            placeholder="Enter token mint address..."
          />

          <Input
            label="Amount to Burn"
            value={amount}
            onChangeText={setAmount}
            placeholder="Enter amount..."
            keyboardType="numeric"
          />

          <Button
            title="Burn Tokens"
            onPress={handleBurnTokens}
            loading={loading}
            disabled={loading}
            variant="danger"
            size="large"
          />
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
  warningBox: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  warningText: {
    fontSize: 14,
    color: '#92400e',
    marginLeft: 12,
    flex: 1,
  },
  form: {
    gap: 16,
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

export default BurnScreen;