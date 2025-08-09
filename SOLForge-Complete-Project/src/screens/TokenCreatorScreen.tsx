import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
  TouchableOpacity,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useWallet } from '@/contexts/WalletContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { tokenService } from '@/services/TokenService';
import { TokenCreationParams, NavigationProps } from '@/types';

const TokenCreatorScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const { connected, publicKey, signTransaction } = useWallet();
  const [loading, setLoading] = useState(false);
  const [imageUri, setImageUri] = useState<string>('');

  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    decimals: '6',
    totalSupply: '',
    description: '',
    revokeFreezeAuthority: true,
    revokeMintAuthority: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Token name is required';
    }

    if (!formData.symbol.trim()) {
      newErrors.symbol = 'Token symbol is required';
    } else if (formData.symbol.length > 8) {
      newErrors.symbol = 'Symbol must be 8 characters or less';
    }

    const decimals = parseInt(formData.decimals);
    if (isNaN(decimals) || decimals < 0 || decimals > 9) {
      newErrors.decimals = 'Decimals must be between 0 and 9';
    }

    const supply = parseFloat(formData.totalSupply);
    if (isNaN(supply) || supply <= 0) {
      newErrors.totalSupply = 'Total supply must be greater than 0';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Token description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImagePicker = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'Permission to access photos is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleCreateToken = async () => {
    if (!connected || !publicKey) {
      Alert.alert('Wallet Not Connected', 'Please connect your wallet first.');
      return;
    }

    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fix the errors in the form.');
      return;
    }

    setLoading(true);

    try {
      const params: TokenCreationParams = {
        name: formData.name.trim(),
        symbol: formData.symbol.trim().toUpperCase(),
        decimals: parseInt(formData.decimals),
        totalSupply: parseFloat(formData.totalSupply),
        description: formData.description.trim(),
        imageUri: imageUri || '', // In production, upload to IPFS/Arweave
        revokeFreezeAuthority: formData.revokeFreezeAuthority,
        revokeMintAuthority: formData.revokeMintAuthority,
      };

      // This is simplified - in production you'd need a proper keypair
      const payerKeypair = null; // You'd derive this from wallet adapter

      const createdToken = await tokenService.createToken(
        params,
        payerKeypair as any,
        signTransaction
      );

      Alert.alert(
        'Token Created Successfully!',
        `Token ${params.symbol} has been created.\nMint: ${createdToken.mint.toBase58()}`,
        [
          {
            text: 'View Transaction',
            onPress: () => {
              // Open Solana explorer
            },
          },
          {
            text: 'Create Another',
            onPress: () => {
              // Reset form
              setFormData({
                name: '',
                symbol: '',
                decimals: '6',
                totalSupply: '',
                description: '',
                revokeFreezeAuthority: true,
                revokeMintAuthority: false,
              });
              setImageUri('');
            },
          },
          {
            text: 'Go Home',
            onPress: () => navigation.navigate('Home'),
          },
        ]
      );
    } catch (error) {
      console.error('Token creation error:', error);
      Alert.alert(
        'Token Creation Failed',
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
            Connect your wallet to create tokens
          </Text>
          <Button
            title="Go to Home"
            onPress={() => navigation.navigate('Home')}
            variant="primary"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Create SPL Token</Text>
          <Text style={styles.subtitle}>
            Launch your custom token on Solana blockchain
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Token Name"
            value={formData.name}
            onChangeText={(value) => setFormData({ ...formData, name: value })}
            placeholder="e.g., My Awesome Token"
            error={errors.name}
          />

          <Input
            label="Symbol (Max 8 characters)"
            value={formData.symbol}
            onChangeText={(value) => setFormData({ ...formData, symbol: value })}
            placeholder="e.g., MAT"
            error={errors.symbol}
          />

          <Input
            label="Decimals"
            value={formData.decimals}
            onChangeText={(value) => setFormData({ ...formData, decimals: value })}
            placeholder="6"
            keyboardType="numeric"
            error={errors.decimals}
          />

          <Input
            label="Total Supply"
            value={formData.totalSupply}
            onChangeText={(value) => setFormData({ ...formData, totalSupply: value })}
            placeholder="1000000"
            keyboardType="numeric"
            error={errors.totalSupply}
          />

          <Input
            label="Description"
            value={formData.description}
            onChangeText={(value) => setFormData({ ...formData, description: value })}
            placeholder="Describe your token..."
            multiline
            error={errors.description}
          />

          <View style={styles.imageSection}>
            <Text style={styles.inputLabel}>Token Image (Optional)</Text>
            <TouchableOpacity style={styles.imagePicker} onPress={handleImagePicker}>
              {imageUri ? (
                <Image source={{ uri: imageUri }} style={styles.selectedImage} />
              ) : (
                <View style={styles.imagePickerContent}>
                  <Ionicons name="camera" size={32} color="#6b7280" />
                  <Text style={styles.imagePickerText}>Choose Image</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.optionsSection}>
            <Text style={styles.sectionTitle}>Authority Options</Text>

            <TouchableOpacity
              style={styles.optionRow}
              onPress={() =>
                setFormData({
                  ...formData,
                  revokeFreezeAuthority: !formData.revokeFreezeAuthority,
                })
              }
            >
              <Ionicons
                name={formData.revokeFreezeAuthority ? 'checkbox' : 'square-outline'}
                size={24}
                color="#6366f1"
              />
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>Revoke Freeze Authority</Text>
                <Text style={styles.optionDescription}>
                  Recommended for liquidity pools. Prevents freezing token accounts.
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionRow}
              onPress={() =>
                setFormData({
                  ...formData,
                  revokeMintAuthority: !formData.revokeMintAuthority,
                })
              }
            >
              <Ionicons
                name={formData.revokeMintAuthority ? 'checkbox' : 'square-outline'}
                size={24}
                color="#6366f1"
              />
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>Revoke Mint Authority</Text>
                <Text style={styles.optionDescription}>
                  Ensures no more tokens can be minted. Provides security for buyers.
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <Button
            title="Create Token"
            onPress={handleCreateToken}
            loading={loading}
            disabled={loading}
            variant="primary"
            size="large"
          />
        </View>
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
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
  form: {
    gap: 16,
  },
  imageSection: {
    marginVertical: 8,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  imagePicker: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    borderStyle: 'dashed',
  },
  imagePickerContent: {
    alignItems: 'center',
  },
  imagePickerText: {
    color: '#9ca3af',
    marginTop: 8,
    fontSize: 14,
  },
  selectedImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  optionsSection: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  optionContent: {
    marginLeft: 12,
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  optionDescription: {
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
    marginVertical: 24,
  },
});

export default TokenCreatorScreen;
