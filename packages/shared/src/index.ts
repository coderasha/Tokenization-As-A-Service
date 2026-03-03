export type BlockchainType = 'ethereum' | 'fabric';

export interface AssetTokenizationConfig {
  assetId: string;
  totalDivisions: number;
  minPurchase: number;
  maxPurchase: number;
  dividendRule: 'pro-rata' | 'manual';
  tokenUri: string;
  blockchain: BlockchainType;
}

export interface AssetMetadata {
  name: string;
  description: string;
  category: string;
  location?: string;
  valuationUsd: number;
  documents: Array<{ name: string; path: string; access: 'private' | 'restricted' | 'public' }>;
  images: Array<{ path: string; role: 'main' | 'gallery' | 'thumbnail' }>;
  attributes: Array<{ trait_type: string; value: string | number }>;
  divisions: number;
  minPurchase: number;
  maxPurchase: number;
  version: number;
  updatedAt: string;
}

export interface CreateAssetRequest {
  ownerUserId: string;
  ownerWallet: string;
  title: string;
  description: string;
  valuationUsd: number;
  divisions: number;
  blockchain: BlockchainType;
}
