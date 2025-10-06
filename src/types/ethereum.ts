declare global {
  interface Window {
    ethereum?: WindowEthereum;
  }
}

export type WindowEthereum = {
  request: (args: { method: string; params?: string[] }) => Promise<string[]>;
  on: (eventName: string, handler: (accounts: string[]) => void) => void;
  removeListener: (eventName: string, handler: (accounts: string[]) => void) => void;
  isMetaMask?: boolean;
};