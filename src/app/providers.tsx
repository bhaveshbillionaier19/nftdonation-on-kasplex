"use client";

import * as React from "react";
import { RainbowKitProvider, getDefaultConfig } from "@rainbow-me/rainbowkit";
import { metaMaskWallet } from "@rainbow-me/rainbowkit/wallets";
import { WagmiProvider, http } from "wagmi";
import { type Chain } from "viem";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const kasplexTestnet = {
  id: 167012,
  name: 'Kasplex Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'KAS',
    symbol: 'KAS',
  },
  
  
  rpcUrls: {
    default: { http: ['https://rpc.kasplextest.xyz'] },
    public: { http: ['https://rpc.kasplextest.xyz'] },
  },
  blockExplorers: {
    default: { name: 'Kasplex Explorer', url: 'https://explorer.testnet.kasplextest.xyz' },
  },
} as const satisfies Chain;

const config = getDefaultConfig({
  appName: "Fan Donation Platform",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? "",
  chains: [kasplexTestnet],
  wallets: [
    {
      groupName: "Preferred",
      wallets: [metaMaskWallet],
    },
  ],
  transports: {
    [kasplexTestnet.id]: http(process.env.NEXT_PUBLIC_RPC_URL || "https://rpc.kasplextest.xyz"),
  },
  ssr: true,
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider modalSize="compact">
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
