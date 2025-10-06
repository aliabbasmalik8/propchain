export interface RequestArguments {
  method: string;
  params?: unknown[] | object;
}

export interface EthereumProvider {
  isMetaMask?: boolean;
  request: <T = unknown>(args: RequestArguments) => Promise<T>;
  on(eventName: string, handler: (...args: unknown[]) => void): void;
  removeListener(eventName: string, handler: (...args: unknown[]) => void): void;
  selectedAddress: string | null;
  chainId: string;
  isConnected(): boolean;
}

export interface WalletState {
  account: string | null;
  connecting: boolean;
  error: string | null;
  isConnected: boolean;
  chainId: string | null;
}

export interface WalletContextType extends WalletState {
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchChain: (chainId: string) => Promise<void>;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}