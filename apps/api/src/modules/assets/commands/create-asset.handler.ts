import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { randomUUID } from 'crypto';
import { StorageService } from '../../storage/storage.service.js';
import { BlockchainService } from '../../blockchain/blockchain.service.js';
import { CreateAssetCommand } from './create-asset.command.js';

@CommandHandler(CreateAssetCommand)
export class CreateAssetHandler implements ICommandHandler<CreateAssetCommand> {
  constructor(
    private readonly storageService: StorageService,
    private readonly blockchainService: BlockchainService
  ) {}

  async execute(command: CreateAssetCommand) {
    const assetId = randomUUID();

    const metadata = {
      name: command.payload.title,
      description: command.payload.description,
      valuationUsd: command.payload.valuationUsd,
      divisions: command.payload.divisions,
      minPurchase: command.payload.minPurchase,
      maxPurchase: command.payload.maxPurchase,
      attributes: [
        { trait_type: 'blockchain', value: command.payload.blockchain },
        { trait_type: 'asset_id', value: assetId }
      ],
      documents: [],
      images: [],
      version: 1,
      updatedAt: new Date().toISOString()
    };

    const storage = await this.storageService.putMetadata(assetId, metadata);

    const onChain = await this.blockchainService.mintAsset({
      assetId,
      blockchain: command.payload.blockchain,
      ownerWallet: command.payload.ownerWallet,
      divisions: command.payload.divisions,
      minPurchase: command.payload.minPurchase,
      maxPurchase: command.payload.maxPurchase,
      tokenUri: storage.tokenUri
    });

    return {
      assetId,
      ownerUserId: command.payload.ownerUserId,
      blockchain: command.payload.blockchain,
      s3Uri: storage.s3Uri,
      tokenUri: storage.tokenUri,
      chainReference: onChain
    };
  }
}
