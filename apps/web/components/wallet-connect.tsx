'use client';

import { useState } from 'react';

declare global {
  interface Window {
    ethereum?: { request: (args: { method: string }) => Promise<string[]> };
  }
}

export function WalletConnect({ onConnected }: { onConnected: (wallet: string) => void }) {
  const [wallet, setWallet] = useState<string>('');

  async function connect() {
    const accounts = await window.ethereum?.request({ method: 'eth_requestAccounts' });
    const selected = accounts?.[0] ?? '';
    setWallet(selected);
    if (selected) onConnected(selected);
  }

  return (
    <div className="card">
      <h3>Wallet</h3>
      <p className="small">Connect MetaMask for Ethereum transactions.</p>
      <button onClick={connect} type="button">
        {wallet ? `Connected: ${wallet.slice(0, 6)}...${wallet.slice(-4)}` : 'Connect MetaMask'}
      </button>
    </div>
  );
}
