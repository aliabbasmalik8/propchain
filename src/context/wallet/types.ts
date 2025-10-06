// MetaMask provider types

export interface EthereumProvider {
  request<T = unknown>(args: RequestArguments): Promise<T>;
  on(eventName: string, handler: (...args: unknown[]) => void): void;
  removeListener(eventName: string, handler: (...args: unknown[]) => void): void;
  isMetaMask?: boolean;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

export interface WalletContextType {
  account: string | null;
  connecting: boolean;
  error: string | null;
  isConnected: boolean;
  initializing: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
}

export interface RequestArguments {
  method: string;
  params?: unknown[] | object;
}