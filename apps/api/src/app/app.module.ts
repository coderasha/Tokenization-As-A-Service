import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CqrsModule } from '@nestjs/cqrs';
import { AssetsModule } from '../modules/assets/assets.module.js';
import { StorageModule } from '../modules/storage/storage.module.js';
import { BlockchainModule } from '../modules/blockchain/blockchain.module.js';
import { AuthModule } from '../modules/auth/auth.module.js';
import { KycModule } from '../modules/kyc/kyc.module.js';
import { SearchModule } from '../modules/search/search.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CqrsModule.forRoot(),
    AuthModule,
    KycModule,
    StorageModule,
    BlockchainModule,
    AssetsModule,
    SearchModule
  ]
})
export class AppModule {}
