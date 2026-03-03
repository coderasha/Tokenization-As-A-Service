import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly bucketName = process.env.ASSET_BUCKET_NAME || 'taas-assets';
  private readonly cloudfrontBaseUrl = process.env.CLOUDFRONT_BASE_URL || 'https://cdn.example.com';
  private readonly s3 = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });

  getAssetPath(assetId: string, fileName: string) {
    return `assets/${assetId}/${fileName}`;
  }

  async createUploadUrl(key: string, contentType: string, expiresIn = 900) {
    try {
      const command = new PutObjectCommand({
        Bucket: this.bucketName,
        Key: key,
        ContentType: contentType
      });

      const signedUrl = await getSignedUrl(this.s3, command, { expiresIn });
      return { signedUrl, key, expiresIn };
    } catch {
      this.logger.warn('Falling back to mock presigned URL (AWS credentials/config unavailable).');
      return {
        signedUrl: `http://localhost:8080/mock-upload/${encodeURIComponent(key)}`,
        key,
        expiresIn
      };
    }
  }

  async putMetadata(assetId: string, metadata: unknown) {
    const key = this.getAssetPath(assetId, 'metadata.json');

    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: this.bucketName,
          Key: key,
          Body: JSON.stringify(metadata, null, 2),
          ContentType: 'application/json',
          CacheControl: 'max-age=60, s-maxage=86400'
        })
      );
    } catch {
      this.logger.warn(`S3 put failed for ${key}; returning mock storage URIs for local runtime.`);
    }

    return {
      s3Uri: `s3://${this.bucketName}/${key}`,
      tokenUri: `${this.cloudfrontBaseUrl}/${key}`,
      key
    };
  }
}
