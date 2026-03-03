'use client';

import { useState } from 'react';
import { postJson } from '../lib/api';

interface CreateAssetResponse {
  assetId: string;
  tokenUri: string;
  chainReference: { blockchain: 'ethereum' | 'fabric'; txHash: string };
}

export function TokenizeForm({ wallet }: { wallet: string }) {
  const [result, setResult] = useState<CreateAssetResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    try {
      const payload = {
        ownerUserId: 'demo-user',
        ownerWallet: wallet,
        title: String(formData.get('title')),
        description: String(formData.get('description')),
        valuationUsd: Number(formData.get('valuationUsd')),
        divisions: Number(formData.get('divisions')),
        minPurchase: Number(formData.get('minPurchase')),
        maxPurchase: Number(formData.get('maxPurchase')),
        blockchain: String(formData.get('blockchain'))
      };

      const created = await postJson<CreateAssetResponse>('/assets', payload);
      setResult(created);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h3>Tokenize New Asset</h3>
      <form action={onSubmit} className="grid">
        <input name="title" placeholder="Asset title" required />
        <textarea name="description" placeholder="Asset description" rows={4} required />
        <div className="grid two">
          <input name="valuationUsd" type="number" min={0} step="100" placeholder="Valuation (USD)" required />
          <input name="divisions" type="number" min={1} placeholder="Total fungible divisions" required />
        </div>
        <div className="grid two">
          <input name="minPurchase" type="number" min={1} placeholder="Min purchase" required />
          <input name="maxPurchase" type="number" min={1} placeholder="Max purchase" required />
        </div>
        <select name="blockchain" defaultValue="ethereum">
          <option value="ethereum">Ethereum ERC1155</option>
          <option value="fabric">Hyperledger Fabric</option>
        </select>
        <button type="submit" disabled={loading || !wallet}>
          {loading ? 'Tokenizing...' : 'Create Tokenized Asset'}
        </button>
      </form>

      {result ? (
        <div style={{ marginTop: '1rem' }}>
          <strong>Asset Created</strong>
          <p className="small">ID: {result.assetId}</p>
          <p className="small">TokenURI: {result.tokenUri}</p>
          <p className="small">Chain Tx: {result.chainReference.txHash}</p>
        </div>
      ) : null}
    </div>
  );
}
