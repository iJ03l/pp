import React, { useState, createContext, useContext } from 'react';
import { Transaction, PortfolioToken, LiveActivity, mockLiveActivity, Token } from '../utils/mockData';
interface CreatedToken {
  tokenId: string;
  tokenName: string;
  tokenSymbol: string;
  createdAt: Date;
  totalRevenue: number;
  totalSales: number;
}
interface UserContextType {
  isConnected: boolean;
  walletAddress: string | null;
  balance: number;
  transactions: Transaction[];
  portfolio: PortfolioToken[];
  liveActivity: LiveActivity[];
  createdTokens: CreatedToken[];
  connectWallet: (address: string) => void;
  disconnectWallet: () => void;
  addTransaction: (transaction: Transaction) => void;
  updatePortfolio: (tokenId: string, tokenName: string, tokenSymbol: string, amount: number, price: number) => void;
  addLiveActivity: (activity: LiveActivity) => void;
  createToken: (tokenData: any) => Promise<string>;
  addCreatorRevenue: (tokenId: string, amount: number) => void;
}
const UserContext = createContext<UserContextType | undefined>(undefined);
export function UserProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState(10000);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioToken[]>([]);
  const [liveActivity, setLiveActivity] = useState<LiveActivity[]>(mockLiveActivity);
  const [createdTokens, setCreatedTokens] = useState<CreatedToken[]>([]);
  const connectWallet = (address: string) => {
    setIsConnected(true);
    setWalletAddress(address);
  };
  const disconnectWallet = () => {
    setIsConnected(false);
    setWalletAddress(null);
  };
  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
    setBalance(prev => prev - transaction.totalCost);
  };
  const updatePortfolio = (tokenId: string, tokenName: string, tokenSymbol: string, amount: number, price: number) => {
    setPortfolio(prev => {
      const existingToken = prev.find(t => t.tokenId === tokenId);
      if (existingToken) {
        const newAmount = existingToken.amount + amount;
        const newAveragePrice = (existingToken.averagePrice * existingToken.amount + price * amount) / newAmount;
        const totalValue = newAmount * price;
        const profitLoss = totalValue - newAmount * newAveragePrice;
        const profitLossPercentage = profitLoss / (newAmount * newAveragePrice) * 100;
        return prev.map(t => t.tokenId === tokenId ? {
          ...t,
          amount: newAmount,
          averagePrice: newAveragePrice,
          currentPrice: price,
          totalValue,
          profitLoss,
          profitLossPercentage
        } : t);
      } else {
        return [...prev, {
          tokenId,
          tokenName,
          tokenSymbol,
          amount,
          averagePrice: price,
          currentPrice: price,
          totalValue: amount * price,
          profitLoss: 0,
          profitLossPercentage: 0
        }];
      }
    });
  };
  const addLiveActivity = (activity: LiveActivity) => {
    setLiveActivity(prev => [activity, ...prev].slice(0, 20));
  };
  const createToken = async (tokenData: any): Promise<string> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const tokenId = Date.now().toString();
        // Add to created tokens
        setCreatedTokens(prev => [...prev, {
          tokenId,
          tokenName: tokenData.name,
          tokenSymbol: tokenData.symbol,
          createdAt: new Date(),
          totalRevenue: 0,
          totalSales: 0
        }]);
        const launchActivity: LiveActivity = {
          id: Date.now().toString(),
          type: 'launch',
          tokenName: tokenData.name,
          tokenSymbol: tokenData.symbol,
          user: walletAddress || 'Anonymous',
          timestamp: new Date()
        };
        addLiveActivity(launchActivity);
        resolve(tokenId);
      }, 2000);
    });
  };
  const addCreatorRevenue = (tokenId: string, amount: number) => {
    setCreatedTokens(prev => prev.map(token => token.tokenId === tokenId ? {
      ...token,
      totalRevenue: token.totalRevenue + amount * 0.05,
      totalSales: token.totalSales + 1
    } : token));
  };
  return <UserContext.Provider value={{
    isConnected,
    walletAddress,
    balance,
    transactions,
    portfolio,
    liveActivity,
    createdTokens,
    connectWallet,
    disconnectWallet,
    addTransaction,
    updatePortfolio,
    addLiveActivity,
    createToken,
    addCreatorRevenue
  }}>
      {children}
    </UserContext.Provider>;
}
export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}