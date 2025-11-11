import React, { useState } from 'react';
import { Wallet, ChevronDown, LogOut } from 'lucide-react';
import { useUser } from '../context/UserContext';
export function WalletConnect() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    isConnected,
    walletAddress,
    balance,
    connectWallet,
    disconnectWallet
  } = useUser();
  const handleConnect = () => {
    const randomNames = ['alpha', 'beta', 'gamma', 'delta', 'omega', 'sigma', 'theta', 'crypto', 'defi', 'web3', 'portal', 'moon', 'rocket', 'hodl', 'degen'];
    const randomName = randomNames[Math.floor(Math.random() * randomNames.length)];
    const randomNumber = Math.floor(Math.random() * 9999);
    const mockAddress = `${randomName}${randomNumber}.near`;
    connectWallet(mockAddress);
    setIsOpen(false);
  };
  const handleDisconnect = () => {
    disconnectWallet();
    setIsOpen(false);
  };
  return <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-full text-sm md:text-base ${isConnected ? 'bg-green-500/20 text-green-500' : 'bg-green-500/20 text-green-500'} hover:bg-green-500/30 transition-all`}>
        <Wallet className="h-3 w-3 md:h-4 md:w-4" />
        {isConnected ? <div className="flex items-center gap-1 md:gap-2">
            <span className="hidden sm:inline truncate max-w-[80px] md:max-w-none">
              {walletAddress}
            </span>
            <span className="sm:hidden truncate max-w-[60px]">
              {walletAddress?.split('.')[0].substring(0, 6)}...
            </span>
            <span className="text-xs bg-black px-1 md:px-2 py-0.5 rounded hidden md:inline">
              ${balance.toFixed(2)}
            </span>
          </div> : <span className="hidden sm:inline">Connect</span>}
        <ChevronDown className="h-2 w-2 md:h-3 md:w-3" />
      </button>
      {isOpen && <div className="absolute right-0 mt-2 w-48 bg-black rounded-md shadow-lg overflow-hidden z-10 border border-green-500/30">
          {!isConnected ? <div className="py-1">
              <button className="w-full px-4 py-2 text-sm text-gray-200 hover:bg-green-500/10 text-left flex items-center gap-2" onClick={handleConnect}>
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                NEAR Wallet
              </button>
            </div> : <div className="py-1">
              <button className="w-full px-4 py-2 text-sm text-red-400 hover:bg-green-500/10 text-left flex items-center gap-2" onClick={handleDisconnect}>
                <LogOut className="h-4 w-4" />
                Disconnect
              </button>
            </div>}
        </div>}
    </div>;
}