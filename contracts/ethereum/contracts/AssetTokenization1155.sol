// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC1155} from '@openzeppelin/contracts/token/ERC1155/ERC1155.sol';
import {ERC1155Supply} from '@openzeppelin/contracts/token/ERC1155/extensions/ERC1155Supply.sol';
import {AccessControl} from '@openzeppelin/contracts/access/AccessControl.sol';

contract AssetTokenization1155 is ERC1155, ERC1155Supply, AccessControl {
    bytes32 public constant ISSUER_ROLE = keccak256('ISSUER_ROLE');

    struct AssetConfig {
        uint256 totalDivisions;
        uint256 minPurchase;
        uint256 maxPurchase;
        uint96 royaltyBps;
        bool exists;
    }

    mapping(uint256 => string) private _tokenUris;
    mapping(uint256 => AssetConfig) public assetConfigs;

    event AssetCreated(
        uint256 indexed assetId,
        address indexed owner,
        uint256 totalDivisions,
        uint256 minPurchase,
        uint256 maxPurchase,
        string tokenUri
    );

    event AssetConfigUpdated(uint256 indexed assetId, uint256 minPurchase, uint256 maxPurchase, uint96 royaltyBps);

    constructor(address admin, string memory baseUri) ERC1155(baseUri) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(ISSUER_ROLE, admin);
    }

    function createAsset(
        uint256 assetId,
        address owner,
        uint256 totalDivisions,
        uint256 minPurchase,
        uint256 maxPurchase,
        uint96 royaltyBps,
        string calldata tokenUri,
        bytes calldata data
    ) external onlyRole(ISSUER_ROLE) {
        require(!assetConfigs[assetId].exists, 'asset exists');
        require(totalDivisions > 0, 'invalid divisions');
        require(minPurchase > 0 && maxPurchase >= minPurchase, 'invalid limits');
        require(royaltyBps <= 10_000, 'invalid royalty');

        assetConfigs[assetId] = AssetConfig({
            totalDivisions: totalDivisions,
            minPurchase: minPurchase,
            maxPurchase: maxPurchase,
            royaltyBps: royaltyBps,
            exists: true
        });

        _tokenUris[assetId] = tokenUri;
        _mint(owner, assetId, totalDivisions, data);

        emit AssetCreated(assetId, owner, totalDivisions, minPurchase, maxPurchase, tokenUri);
    }

    function updateAssetConfig(
        uint256 assetId,
        uint256 minPurchase,
        uint256 maxPurchase,
        uint96 royaltyBps,
        string calldata tokenUri
    ) external onlyRole(ISSUER_ROLE) {
        AssetConfig storage config = assetConfigs[assetId];
        require(config.exists, 'asset missing');
        require(minPurchase > 0 && maxPurchase >= minPurchase, 'invalid limits');
        require(royaltyBps <= 10_000, 'invalid royalty');

        config.minPurchase = minPurchase;
        config.maxPurchase = maxPurchase;
        config.royaltyBps = royaltyBps;
        _tokenUris[assetId] = tokenUri;

        emit AssetConfigUpdated(assetId, minPurchase, maxPurchase, royaltyBps);
    }

    function uri(uint256 assetId) public view override returns (string memory) {
        return _tokenUris[assetId];
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC1155, AccessControl) returns (bool) {
        return super.supportsInterface(interfaceId);
    }

    function _update(address from, address to, uint256[] memory ids, uint256[] memory values)
        internal
        override(ERC1155, ERC1155Supply)
    {
        super._update(from, to, ids, values);
    }
}
