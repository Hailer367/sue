import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Connection, PublicKey, Transaction, clusterApiUrl } from '@solana/web3.js';
import { 
  transact,
  Web3MobileWallet,
  WalletAdapterNetwork
} from '@solana-mobile/mobile-wallet-adapter-protocol-web3js';
import { WalletContextType } from '@/types';

interface WalletProviderProps {
  children: ReactNode;
}

const WalletContext = createContext<WalletContextType | null>(null);

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState<PublicKey | null>(null);
  const [wallet, setWallet] = useState<Web3MobileWallet | null>(null);

  const connection = new Connection(clusterApiUrl('mainnet-beta'), 'confirmed');

  const connect = async () => {
    try {
      await transact(async (wallet: Web3MobileWallet) => {
        const authorizationResult = await wallet.authorize({
          cluster: WalletAdapterNetwork.Mainnet,
          identity: {
            name: 'SOLForge',
            uri: 'https://solforge.app',
            icon: 'favicon.ico',
          },
        });

        setWallet(wallet);
        setPublicKey(new PublicKey(authorizationResult.accounts[0].address));
        setConnected(true);
      });
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      throw error;
    }
  };

  const disconnect = async () => {
    try {
      if (wallet) {
        await transact(async (wallet: Web3MobileWallet) => {
          await wallet.deauthorize();
        });
      }
      setWallet(null);
      setPublicKey(null);
      setConnected(false);
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
    }
  };

  const signTransaction = async (transaction: Transaction): Promise<Transaction> => {
    if (!wallet || !publicKey) {
      throw new Error('Wallet not connected');
    }

    return await transact(async (wallet: Web3MobileWallet) => {
      const signedTransaction = await wallet.signTransactions({
        transactions: [transaction],
      });
      return signedTransaction[0];
    });
  };

  const signAllTransactions = async (transactions: Transaction[]): Promise<Transaction[]> => {
    if (!wallet || !publicKey) {
      throw new Error('Wallet not connected');
    }

    return await transact(async (wallet: Web3MobileWallet) => {
      const signedTransactions = await wallet.signTransactions({
        transactions,
      });
      return signedTransactions;
    });
  };

  const signMessage = async (message: Uint8Array): Promise<Uint8Array> => {
    if (!wallet || !publicKey) {
      throw new Error('Wallet not connected');
    }

    return await transact(async (wallet: Web3MobileWallet) => {
      const signedMessage = await wallet.signMessages({
        addresses: [publicKey.toBase58()],
        payloads: [message],
      });
      return signedMessage[0];
    });
  };

  const value: WalletContextType = {
    connected,
    publicKey,
    signTransaction,
    signAllTransactions,
    signMessage,
    connect,
    disconnect,
    wallet,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};
