import React, { useState } from 'react';
import { Token } from '../utils/mockData';
import { X, Check } from 'lucide-react';
import { useUser } from '../context/UserContext';
interface PurchaseModalProps {
  token: Token;
  onClose: () => void;
}
export function PurchaseModal({
  token,
  onClose
}: PurchaseModalProps) {
  const [amount, setAmount] = useState(100);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const {
    addTransaction,
    updatePortfolio,
    balance,
    addLiveActivity,
    walletAddress
  } = useUser();
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(e.target.value));
  };
  const handlePurchase = () => {
    const totalCost = amount * token.price;
    if (totalCost > balance) {
      alert('Insufficient balance');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      const transaction = {
        id: Date.now().toString(),
        tokenId: token.id,
        tokenName: token.name,
        tokenSymbol: token.symbol,
        amount,
        price: token.price,
        totalCost,
        timestamp: new Date(),
        type: 'buy' as const,
        status: 'completed' as const
      };
      addTransaction(transaction);
      updatePortfolio(token.id, token.name, token.symbol, amount, token.price);
      addLiveActivity({
        id: Date.now().toString(),
        type: 'buy',
        tokenName: token.name,
        tokenSymbol: token.symbol,
        amount,
        price: token.price,
        user: walletAddress || 'Anonymous',
        timestamp: new Date()
      });
      setIsProcessing(false);
      setIsComplete(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 2000);
  };
  const totalCost = amount * token.price;
  return <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-black rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-green-500/30">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Buy {token.symbol}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </div>
          {!isComplete ? <>
              <div className="flex items-center gap-4 mb-6">
                <img src={token.image} alt={token.name} className="w-16 h-16 rounded-full object-cover border-2 border-green-500/30" />
                <div>
                  <h3 className="text-lg font-bold text-white">{token.name}</h3>
                  <p className="text-gray-400">
                    ${token.price.toFixed(4)} per token
                  </p>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-gray-400 mb-2">
                  Amount to purchase
                </label>
                <input type="range" min="10" max="1000" step="10" value={amount} onChange={handleAmountChange} className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer" style={{
              background: `linear-gradient(to right, #22c55e 0%, #22c55e ${(amount - 10) / 990 * 100}%, #1f2937 ${(amount - 10) / 990 * 100}%, #1f2937 100%)`
            }} />
                <div className="flex justify-between mt-2">
                  <span className="text-gray-400">10</span>
                  <span className="text-white font-bold">
                    {amount} {token.symbol}
                  </span>
                  <span className="text-gray-400">1000</span>
                </div>
              </div>
              <div className="bg-gray-900 p-4 rounded-xl mb-6 border border-green-500/30">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Total cost</span>
                  <span className="text-white font-bold">
                    ${totalCost.toFixed(4)}
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Network fee</span>
                  <span className="text-green-500">$0.001 (NEAR)</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-green-500/30">
                  <span className="text-gray-400">Your balance</span>
                  <span className="text-white font-bold">
                    ${balance.toFixed(2)}
                  </span>
                </div>
              </div>
              <button onClick={handlePurchase} disabled={isProcessing || totalCost > balance} className={`w-full py-3 rounded-xl font-bold ${isProcessing || totalCost > balance ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-black'} transition-all`}>
                {isProcessing ? 'Processing...' : totalCost > balance ? 'Insufficient Balance' : `Buy ${token.symbol}`}
              </button>
            </> : <div className="flex flex-col items-center py-6">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Purchase Complete!
              </h3>
              <p className="text-gray-400 text-center">
                You have successfully purchased {amount} {token.symbol}
              </p>
            </div>}
        </div>
        <div className="bg-gray-900 px-6 py-4 border-t border-green-500/30">
          <p className="text-xs text-gray-400 text-center">
            Powered by NEAR Protocol & RHEA Finance
          </p>
        </div>
      </div>
    </div>;
}