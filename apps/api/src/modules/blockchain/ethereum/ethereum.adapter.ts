import { Injectable, Logger } from '@nestjs/common';
import { BlockchainAdapter, MintAssetOnChainRequest, MintAssetOnChainResult } from '../blockchain.types.js';

@Injectable()
export class EthereumAdapter implements BlockchainAdapter {
  readonly kind = 'ethereum' as const;
  private readonly logger = new Logger(EthereumAdapter.name);

  async mintAsset(req: MintAssetOnChainRequest): Promise<MintAssetOnChainResult> {
    this.logger.log(`Mint ERC1155 assetId=${req.assetId} divisions=${req.divisions}`);

    return {
      blockchain: 'ethereum',
      txHash: `0xeth-${req.assetId}-${Date.now()}`,
      externalId: req.assetId
    };
  }
}
