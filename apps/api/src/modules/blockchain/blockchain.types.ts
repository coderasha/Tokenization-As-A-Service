import type { BlockchainType } from '@taas/shared';

export interface MintAssetOnChainRequest {
  blockchain: BlockchainType;
  assetId: string;
  ownerWallet: string;
  divisions: number;
  minPurchase: number;
  maxPurchase: number;
  tokenUri: string;
}

export interface MintAssetOnChainResult {
  blockchain: BlockchainType;
  txHash: string;
  externalId: string;
}

export interface BlockchainAdapter {
  kind: BlockchainType;
  mintAsset(req: MintAssetOnChainRequest): Promise<MintAssetOnChainResult>;
}
