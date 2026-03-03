import { Injectable, Logger } from '@nestjs/common';
import { BlockchainAdapter, MintAssetOnChainRequest, MintAssetOnChainResult } from '../blockchain.types.js';

@Injectable()
export class FabricAdapter implements BlockchainAdapter {
  readonly kind = 'fabric' as const;
  private readonly logger = new Logger(FabricAdapter.name);

  async mintAsset(req: MintAssetOnChainRequest): Promise<MintAssetOnChainResult> {
    this.logger.log(`Commit Fabric assetId=${req.assetId} divisions=${req.divisions}`);

    return {
      blockchain: 'fabric',
      txHash: `fabric-${req.assetId}-${Date.now()}`,
      externalId: req.assetId
    };
  }
}
