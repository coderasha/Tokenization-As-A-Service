# TAAS: Tokenization-as-a-Service Platform

Production-grade dual-blockchain asset tokenization scaffold for:
- Ethereum ERC1155 (OpenZeppelin v5) fractional ownership
- Hyperledger Fabric permissioned issuance
- S3 + CloudFront token metadata and document storage

## Monorepo layout
- `apps/web`: Next.js 15 + React 19 frontend
- `apps/api`: NestJS 11 backend with CQRS + SWC
- `packages/shared`: shared domain types
- `contracts/ethereum`: Solidity 0.8.24 ERC1155 contract
- `fabric/chaincode`: Fabric 2.5 chaincode
- `infra`: Terraform + Kubernetes + ArgoCD manifests

## Quick start
```bash
pnpm install
pnpm dev
```

Run local dependencies:
```bash
docker compose up -d
```

## Key API endpoints
- `POST /auth/wallet/verify`
- `POST /kyc/:userId/submit`
- `GET /kyc/:userId/status`
- `POST /assets`
- `POST /assets/:assetId/uploads/presign`
- `GET /assets/:assetId/metadata-uri`
- `GET /search/assets?q=...`

## Tokenization lifecycle
1. Upload documents/images via presigned URLs.
2. Generate `metadata.json` in `assets/{assetId}/`.
3. Set CloudFront metadata URL as token URI.
4. Mint asset divisions on Ethereum or create Fabric asset.
5. Index ownership and analytics.

## Notes
This is a production-oriented scaffold with core domain implementation and integration points. You still need to:
- wire real database repositories and migration tooling
- implement full wallet signature verification and SIWE
- implement full on-chain transaction submission and event indexing
- connect KYC provider workflows and Lambda processors
- secure Terraform networking/IAM specifics
