import { Module } from '@nestjs/common';
import { EthereumAdapter } from './ethereum/ethereum.adapter.js';
import { FabricAdapter } from './fabric/fabric.adapter.js';
import { BlockchainService } from './blockchain.service.js';

@Module({
  providers: [EthereumAdapter, FabricAdapter, BlockchainService],
  exports: [BlockchainService]
})
export class BlockchainModule {}
