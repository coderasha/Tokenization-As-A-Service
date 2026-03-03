import { expect } from 'chai';
import { ethers } from 'hardhat';

describe('AssetTokenization1155', () => {
  it('mints total divisions as fungible balance for asset token id', async () => {
    const [admin, owner] = await ethers.getSigners();
    const Contract = await ethers.getContractFactory('AssetTokenization1155');
    const contract = await Contract.deploy(admin.address, 'https://cdn.example.com/assets/{id}.json');

    await contract.createAsset(
      1,
      owner.address,
      10_000,
      10,
      1_000,
      250,
      'https://cdn.example.com/assets/1/metadata.json',
      '0x'
    );

    expect(await contract.balanceOf(owner.address, 1)).to.eq(10_000);
    const config = await contract.assetConfigs(1);
    expect(config.totalDivisions).to.eq(10_000);
    expect(await contract.uri(1)).to.eq('https://cdn.example.com/assets/1/metadata.json');
  });
});
