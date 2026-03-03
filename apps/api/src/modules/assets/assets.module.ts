import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { AssetsController } from './assets.controller.js';
import { AssetsService } from './assets.service.js';
import { StorageModule } from '../storage/storage.module.js';
import { BlockchainModule } from '../blockchain/blockchain.module.js';
import { CreateAssetHandler } from './commands/create-asset.handler.js';

@Module({
  imports: [CqrsModule, StorageModule, BlockchainModule],
  controllers: [AssetsController],
  providers: [AssetsService, CreateAssetHandler]
})
export class AssetsModule {}
