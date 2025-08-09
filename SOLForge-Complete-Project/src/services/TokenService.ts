import {
  Connection,
  Keypair,
  PublicKey,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
  sendAndConfirmTransaction,
  clusterApiUrl
} from '@solana/web3.js';
import {
  createMint,
  createAssociatedTokenAccount,
  mintTo,
  burn,
  setAuthority,
  AuthorityType,
  getAssociatedTokenAddress,
  createAssociatedTokenAccountInstruction,
  createMintToInstruction,
  createBurnInstruction,
  createSetAuthorityInstruction,
} from '@solana/spl-token';
import {
  createCreateMetadataAccountV3Instruction,
  PROGRAM_ID as METADATA_PROGRAM_ID,
  DataV2,
} from '@metaplex-foundation/mpl-token-metadata';
import { TokenCreationParams, CreatedToken, BurnTokenParams } from '@/types';

export class TokenService {
  private connection: Connection;

  constructor() {
    this.connection = new Connection(clusterApiUrl('mainnet-beta'), 'confirmed');
  }

  /**
   * Create a new SPL token with metadata
   */
  async createToken(
    params: TokenCreationParams,
    payer: Keypair,
    signTransaction: (transaction: Transaction) => Promise<Transaction>
  ): Promise<CreatedToken> {
    try {
      const mintKeypair = Keypair.generate();

      // Create the mint account
      const transaction = new Transaction();

      const mintRent = await this.connection.getMinimumBalanceForRentExemption(82);

      transaction.add(
        SystemProgram.createAccount({
          fromPubkey: payer.publicKey,
          newAccountPubkey: mintKeypair.publicKey,
          lamports: mintRent,
          space: 82,
          programId: new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'),
        })
      );

      // Initialize mint
      transaction.add(
        createMint(
          this.connection,
          payer,
          payer.publicKey,
          params.revokeFreezeAuthority ? null : payer.publicKey,
          params.decimals,
          mintKeypair
        )
      );

      // Create metadata account
      const [metadataAccount] = PublicKey.findProgramAddressSync(
        [
          Buffer.from('metadata'),
          METADATA_PROGRAM_ID.toBuffer(),
          mintKeypair.publicKey.toBuffer(),
        ],
        METADATA_PROGRAM_ID
      );

      const metadataData: DataV2 = {
        name: params.name,
        symbol: params.symbol,
        uri: params.imageUri || '',
        sellerFeeBasisPoints: 0,
        creators: null,
        collection: null,
        uses: null,
      };

      transaction.add(
        createCreateMetadataAccountV3Instruction(
          {
            metadata: metadataAccount,
            mint: mintKeypair.publicKey,
            mintAuthority: payer.publicKey,
            payer: payer.publicKey,
            updateAuthority: payer.publicKey,
          },
          {
            createMetadataAccountArgsV3: {
              data: metadataData,
              isMutable: true,
              collectionDetails: null,
            },
          }
        )
      );

      // Get associated token account
      const associatedTokenAddress = await getAssociatedTokenAddress(
        mintKeypair.publicKey,
        payer.publicKey
      );

      // Create associated token account
      transaction.add(
        createAssociatedTokenAccountInstruction(
          payer.publicKey,
          associatedTokenAddress,
          payer.publicKey,
          mintKeypair.publicKey
        )
      );

      // Mint tokens to the associated account
      transaction.add(
        createMintToInstruction(
          mintKeypair.publicKey,
          associatedTokenAddress,
          payer.publicKey,
          params.totalSupply * Math.pow(10, params.decimals)
        )
      );

      // Sign with mint keypair
      transaction.partialSign(mintKeypair);

      // Sign with wallet
      const signedTransaction = await signTransaction(transaction);

      // Send transaction
      const signature = await this.connection.sendRawTransaction(
        signedTransaction.serialize()
      );

      await this.connection.confirmTransaction(signature);

      // Revoke authorities if requested
      if (params.revokeMintAuthority) {
        await this.revokeMintAuthority(mintKeypair.publicKey, payer, signTransaction);
      }

      return {
        mint: mintKeypair.publicKey,
        name: params.name,
        symbol: params.symbol,
        decimals: params.decimals,
        totalSupply: params.totalSupply,
        description: params.description,
        imageUri: params.imageUri,
        mintAuthority: params.revokeMintAuthority ? null : payer.publicKey,
        freezeAuthority: params.revokeFreezeAuthority ? null : payer.publicKey,
        signature,
        createdAt: new Date(),
      };
    } catch (error) {
      console.error('Error creating token:', error);
      throw new Error(`Failed to create token: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Revoke mint authority for a token
   */
  async revokeMintAuthority(
    mint: PublicKey,
    authority: Keypair,
    signTransaction: (transaction: Transaction) => Promise<Transaction>
  ): Promise<string> {
    try {
      const transaction = new Transaction().add(
        createSetAuthorityInstruction(
          mint,
          authority.publicKey,
          AuthorityType.MintTokens,
          null
        )
      );

      const signedTransaction = await signTransaction(transaction);
      const signature = await this.connection.sendRawTransaction(
        signedTransaction.serialize()
      );

      await this.connection.confirmTransaction(signature);
      return signature;
    } catch (error) {
      console.error('Error revoking mint authority:', error);
      throw new Error(`Failed to revoke mint authority: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Revoke freeze authority for a token
   */
  async revokeFreezeAuthority(
    mint: PublicKey,
    authority: Keypair,
    signTransaction: (transaction: Transaction) => Promise<Transaction>
  ): Promise<string> {
    try {
      const transaction = new Transaction().add(
        createSetAuthorityInstruction(
          mint,
          authority.publicKey,
          AuthorityType.FreezeAccount,
          null
        )
      );

      const signedTransaction = await signTransaction(transaction);
      const signature = await this.connection.sendRawTransaction(
        signedTransaction.serialize()
      );

      await this.connection.confirmTransaction(signature);
      return signature;
    } catch (error) {
      console.error('Error revoking freeze authority:', error);
      throw new Error(`Failed to revoke freeze authority: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Burn tokens
   */
  async burnTokens(
    params: BurnTokenParams,
    owner: Keypair,
    signTransaction: (transaction: Transaction) => Promise<Transaction>
  ): Promise<string> {
    try {
      const associatedTokenAddress = await getAssociatedTokenAddress(
        params.mint,
        owner.publicKey
      );

      const transaction = new Transaction().add(
        createBurnInstruction(
          associatedTokenAddress,
          params.mint,
          owner.publicKey,
          params.amount
        )
      );

      const signedTransaction = await signTransaction(transaction);
      const signature = await this.connection.sendRawTransaction(
        signedTransaction.serialize()
      );

      await this.connection.confirmTransaction(signature);
      return signature;
    } catch (error) {
      console.error('Error burning tokens:', error);
      throw new Error(`Failed to burn tokens: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get token accounts for a wallet
   */
  async getTokenAccounts(walletAddress: PublicKey) {
    try {
      const tokenAccounts = await this.connection.getParsedTokenAccountsByOwner(
        walletAddress,
        {
          programId: new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'),
        }
      );

      return tokenAccounts.value;
    } catch (error) {
      console.error('Error fetching token accounts:', error);
      throw new Error(`Failed to fetch token accounts: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const tokenService = new TokenService();
