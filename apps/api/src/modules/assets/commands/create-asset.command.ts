import { CreateAssetDto } from '../dto/create-asset.dto.js';

export class CreateAssetCommand {
  constructor(readonly payload: CreateAssetDto) {}
}
