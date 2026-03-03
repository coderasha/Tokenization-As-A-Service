'use strict';

const { Contract } = require('fabric-contract-api');

class AssetTokenizationContract extends Contract {
  async AssetExists(ctx, assetId) {
    const data = await ctx.stub.getState(assetId);
    return data && data.length > 0;
  }

  async CreateAsset(ctx, assetId, owner, totalDivisions, minPurchase, maxPurchase, metadataUri) {
    const exists = await this.AssetExists(ctx, assetId);
    if (exists) {
      throw new Error(`Asset ${assetId} already exists`);
    }

    const parsedDivisions = Number(totalDivisions);
    const parsedMin = Number(minPurchase);
    const parsedMax = Number(maxPurchase);

    if (!Number.isFinite(parsedDivisions) || parsedDivisions <= 0) {
      throw new Error('totalDivisions must be greater than zero');
    }

    if (!Number.isFinite(parsedMin) || !Number.isFinite(parsedMax) || parsedMin <= 0 || parsedMax < parsedMin) {
      throw new Error('invalid purchase limits');
    }

    const asset = {
      assetId,
      owner,
      totalDivisions: parsedDivisions,
      availableDivisions: parsedDivisions,
      minPurchase: parsedMin,
      maxPurchase: parsedMax,
      metadataUri,
      createdAt: new Date().toISOString(),
      type: 'tokenized-asset'
    };

    await ctx.stub.putState(assetId, Buffer.from(JSON.stringify(asset)));
    return JSON.stringify(asset);
  }

  async ReadAsset(ctx, assetId) {
    const data = await ctx.stub.getState(assetId);
    if (!data || data.length === 0) {
      throw new Error(`Asset ${assetId} does not exist`);
    }
    return data.toString();
  }

  async AllocateDivisions(ctx, assetId, investor, amount) {
    const data = await ctx.stub.getState(assetId);
    if (!data || data.length === 0) {
      throw new Error(`Asset ${assetId} does not exist`);
    }

    const asset = JSON.parse(data.toString());
    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      throw new Error('amount must be positive');
    }

    if (parsedAmount < asset.minPurchase || parsedAmount > asset.maxPurchase) {
      throw new Error('amount outside purchase limits');
    }

    if (asset.availableDivisions < parsedAmount) {
      throw new Error('insufficient available divisions');
    }

    asset.availableDivisions -= parsedAmount;
    asset.updatedAt = new Date().toISOString();

    const allocationKey = ctx.stub.createCompositeKey('allocation', [assetId, investor]);
    const existingAlloc = await ctx.stub.getState(allocationKey);
    const current = existingAlloc && existingAlloc.length > 0 ? JSON.parse(existingAlloc.toString()) : { amount: 0 };

    current.amount += parsedAmount;
    current.updatedAt = asset.updatedAt;

    await ctx.stub.putState(assetId, Buffer.from(JSON.stringify(asset)));
    await ctx.stub.putState(allocationKey, Buffer.from(JSON.stringify(current)));

    return JSON.stringify({ assetId, investor, allocated: parsedAmount, remaining: asset.availableDivisions });
  }
}

module.exports = AssetTokenizationContract;
module.exports.contracts = [AssetTokenizationContract];
