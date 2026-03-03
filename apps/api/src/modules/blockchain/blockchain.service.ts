import { Injectable } from '@nestjs/common';
import type { BlockchainType } from '@taas/shared';
import { EthereumAdapter } from './ethereum/ethereum.adapter.js';
import { FabricAdapter } from './fabric/fabric.adapter.js';
import { MintAssetOnChainRequest, MintAssetOnChainResult } from './blockchain.types.js';

@Injectable()
export class BlockchainService {
  constructor(
    private readonly ethereumAdapter: EthereumAdapter,
    private readonly fabricAdapter: FabricAdapter
  ) {}

  async mintAsset(req: MintAssetOnChainRequest): Promise<MintAssetOnChainResult> {
    const adapter = this.getAdapter(req.blockchain);
    return adapter.mintAsset(req);
  }

  private getAdapter(kind: BlockchainType) {
    return kind === 'ethereum' ? this.ethereumAdapter : this.fabricAdapter;
  }
}
