// Solana types
import { PublicKey, Transaction } from '@solana/web3.js';
import { TokenInfo } from '@solana/spl-token-registry';

export interface WalletContextType {
  connected: boolean;
  publicKey: PublicKey | null;
  signTransaction: (transaction: Transaction) => Promise<Transaction>;
  signAllTransactions: (transactions: Transaction[]) => Promise<Transaction[]>;
  signMessage: (message: Uint8Array) => Promise<Uint8Array>;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  wallet: any;
}

export interface TokenCreationParams {
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: number;
  description: string;
  imageUri: string;
  revokeFreezeAuthority: boolean;
  revokeMintAuthority: boolean;
}

export interface CreatedToken {
  mint: PublicKey;
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: number;
  description: string;
  imageUri: string;
  mintAuthority: PublicKey | null;
  freezeAuthority: PublicKey | null;
  signature: string;
  createdAt: Date;
}

export interface TokenAccount {
  pubkey: PublicKey;
  account: {
    data: {
      parsed: {
        info: {
          mint: string;
          owner: string;
          tokenAmount: {
            amount: string;
            decimals: number;
            uiAmount: number;
            uiAmountString: string;
          };
        };
      };
    };
  };
}

export interface LiquidityPoolParams {
  tokenA: PublicKey;
  tokenB: PublicKey;
  amountA: number;
  amountB: number;
  slippage: number;
}

export interface LiquidityPool {
  id: PublicKey;
  tokenA: PublicKey;
  tokenB: PublicKey;
  reserve0: number;
  reserve1: number;
  totalSupply: number;
  feeRate: number;
}

export interface BurnTokenParams {
  mint: PublicKey;
  amount: number;
}

export interface NavigationProps {
  navigation: {
    navigate: (screen: string, params?: any) => void;
    goBack: () => void;
    reset: (state: any) => void;
  };
  route: {
    params?: any;
  };
}

// UI Component types
export interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

export interface InputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  multiline?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address';
}

export interface LoadingState {
  isLoading: boolean;
  message?: string;
}

export interface ErrorState {
  hasError: boolean;
  message?: string;
}
