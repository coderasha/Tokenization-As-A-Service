# TAAS Architecture (Dual Blockchain + S3 TokenURI)

## Core tokenization model
- Each asset maps to exactly one ERC1155 token ID.
- The asset issuer selects `totalDivisions` (for example 10,000 shares).
- Each division is a fungible unit balance under that token ID.
- `tokenURI` points to CloudFront URL backed by S3 `assets/{assetId}/metadata.json`.

## S3 structure
```text
bucket/
  assets/{assetId}/metadata.json
  assets/{assetId}/images/main.jpg
  assets/{assetId}/images/gallery/*
  assets/{assetId}/documents/title-deed.pdf
  assets/{assetId}/documents/legal/*
  assets/{assetId}/thumbnails/*
  users/{userId}/kyc/*
  public/*
```

## Data flow
1. Web client requests presigned upload URL from API.
2. Browser uploads files directly to S3.
3. API generates metadata JSON and writes it to S3.
4. API uses CloudFront URL as `tokenURI` for Ethereum/Fabric minting.
5. Blockchain event consumers index ownership into PostgreSQL and OpenSearch.
6. Redis caches marketplace and portfolio responses.

## Service boundaries
- `apps/web`: Next.js 15 UI (wallet auth, tokenize flow, marketplace discovery).
- `apps/api`: NestJS 11 + CQRS orchestrator for KYC, storage, tokenization, search.
- `contracts/ethereum`: ERC1155 issuance and supply rules.
- `fabric/chaincode`: permissioned asset lifecycle.
- `infra/terraform`: AWS infra (EKS, RDS pg17, Redis 7.2, OpenSearch, S3+CloudFront).
