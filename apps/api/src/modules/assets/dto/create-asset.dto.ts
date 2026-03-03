import { IsEnum, IsInt, IsNumber, IsString, Max, Min } from 'class-validator';
import type { BlockchainType } from '@taas/shared';

enum BlockchainKind {
  Ethereum = 'ethereum',
  Fabric = 'fabric'
}

export class CreateAssetDto {
  @IsString()
  ownerUserId!: string;

  @IsString()
  ownerWallet!: string;

  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsNumber()
  valuationUsd!: number;

  @IsInt()
  @Min(1)
  @Max(10_000_000)
  divisions!: number;

  @IsEnum(BlockchainKind)
  blockchain!: BlockchainType;

  @IsInt()
  @Min(1)
  minPurchase!: number;

  @IsInt()
  @Min(1)
  maxPurchase!: number;
}
