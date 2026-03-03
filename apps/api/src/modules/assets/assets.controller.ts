import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateAssetDto } from './dto/create-asset.dto.js';
import { AssetsService } from './assets.service.js';
import { StorageService } from '../storage/storage.service.js';

@Controller('assets')
export class AssetsController {
  constructor(
    private readonly assetsService: AssetsService,
    private readonly storageService: StorageService
  ) {}

  @Post()
  create(@Body() dto: CreateAssetDto) {
    return this.assetsService.createAsset(dto);
  }

  @Post(':assetId/uploads/presign')
  presign(
    @Param('assetId') assetId: string,
    @Body() body: { fileName: string; contentType: string; folder?: 'images' | 'documents' | 'thumbnails' }
  ) {
    const folder = body.folder || 'documents';
    const key = this.storageService.getAssetPath(assetId, `${folder}/${body.fileName}`);
    return this.storageService.createUploadUrl(key, body.contentType);
  }

  @Get(':assetId/metadata-uri')
  getMetadataUri(@Param('assetId') assetId: string) {
    return {
      path: this.storageService.getAssetPath(assetId, 'metadata.json')
    };
  }
}
