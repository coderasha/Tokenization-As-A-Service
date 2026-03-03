import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TAAS | Dual-Blockchain Tokenization',
  description: 'ERC1155 + Hyperledger Fabric asset tokenization platform'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
