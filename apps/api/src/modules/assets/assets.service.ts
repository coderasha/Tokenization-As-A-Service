import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateAssetDto } from './dto/create-asset.dto.js';
import { CreateAssetCommand } from './commands/create-asset.command.js';

@Injectable()
export class AssetsService {
  constructor(private readonly commandBus: CommandBus) {}

  createAsset(dto: CreateAssetDto) {
    return this.commandBus.execute(new CreateAssetCommand(dto));
  }
}
