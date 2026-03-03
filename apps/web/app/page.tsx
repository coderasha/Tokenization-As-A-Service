'use client';

import { useState } from 'react';
import { WalletConnect } from '../components/wallet-connect';
import { TokenizeForm } from '../components/tokenize-form';

export default function HomePage() {
  const [wallet, setWallet] = useState('');

  return (
    <main>
      <section className="hero card">
        <h1>Dual-Blockchain Asset Tokenization</h1>
        <p>
          Tokenize assets as ERC1155 IDs with configurable fungible divisions or route issuance through
          permissioned Hyperledger Fabric.
        </p>
      </section>

      <section className="grid two">
        <WalletConnect onConnected={setWallet} />
        <div className="card">
          <h3>Storage & Delivery</h3>
          <p className="small">Metadata source of truth: AWS S3 with CloudFront CDN-backed tokenURI.</p>
          <p className="small">Upload path model: assets/{'{assetId}'}/images, documents, thumbnails, metadata.json</p>
        </div>
      </section>

      <section style={{ marginTop: '1rem' }}>
        <TokenizeForm wallet={wallet} />
      </section>
    </main>
  );
}
