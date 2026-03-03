import { Module } from '@nestjs/common';
import { KycController } from './kyc.controller.js';

@Module({
  controllers: [KycController]
})
export class KycModule {}
