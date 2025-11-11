import React from 'react';
import { Header } from '../components/Header';
import { useUser } from '../context/UserContext';
import { User, Wallet, Shield, Bell, Globe } from 'lucide-react';
export function Profile() {
  const {
    isConnected,
    walletAddress,
    balance,
    transactions,
    portfolio
  } = useUser();
  return <div className="flex flex-col w-full min-h-screen bg-gray-950">
      <Header />
      <main className="flex-1 px-4 py-8 max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-white mb-8">Profile Settings</h1>
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                <User className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Anonymous User</h2>
                <p className="text-gray-400">
                  {isConnected ? walletAddress : 'Not connected'}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Total Transactions</p>
                <p className="text-2xl font-bold text-white">
                  {transactions.length}
                </p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Tokens Owned</p>
                <p className="text-2xl font-bold text-white">
                  {portfolio.length}
                </p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Account Balance</p>
                <p className="text-2xl font-bold text-white">
                  ${balance.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl border border-gray-800">
            <div className="p-6 border-b border-gray-800">
              <h3 className="text-lg font-bold text-white">Account Settings</h3>
            </div>
            <div className="divide-y divide-gray-800">
              <div className="p-6 flex items-center justify-between hover:bg-gray-800/50 cursor-pointer">
                <div className="flex items-center gap-4">
                  <Wallet className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-white font-medium">Wallet Management</p>
                    <p className="text-gray-400 text-sm">
                      Manage connected wallets
                    </p>
                  </div>
                </div>
                <button className="text-pink-400 hover:text-pink-300">
                  Configure
                </button>
              </div>
              <div className="p-6 flex items-center justify-between hover:bg-gray-800/50 cursor-pointer">
                <div className="flex items-center gap-4">
                  <Shield className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-white font-medium">Security</p>
                    <p className="text-gray-400 text-sm">
                      Two-factor authentication and security settings
                    </p>
                  </div>
                </div>
                <button className="text-pink-400 hover:text-pink-300">
                  Configure
                </button>
              </div>
              <div className="p-6 flex items-center justify-between hover:bg-gray-800/50 cursor-pointer">
                <div className="flex items-center gap-4">
                  <Bell className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-white font-medium">Notifications</p>
                    <p className="text-gray-400 text-sm">
                      Manage notification preferences
                    </p>
                  </div>
                </div>
                <button className="text-pink-400 hover:text-pink-300">
                  Configure
                </button>
              </div>
              <div className="p-6 flex items-center justify-between hover:bg-gray-800/50 cursor-pointer">
                <div className="flex items-center gap-4">
                  <Globe className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-white font-medium">Language & Region</p>
                    <p className="text-gray-400 text-sm">
                      Set your preferred language and region
                    </p>
                  </div>
                </div>
                <button className="text-pink-400 hover:text-pink-300">
                  Configure
                </button>
              </div>
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
            <h3 className="text-lg font-bold text-white mb-4">
              Connected Networks
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {['NEAR', 'Ethereum', 'Binance', 'Solana', 'Sui'].map(network => <div key={network} className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mx-auto mb-2"></div>
                    <p className="text-white text-sm font-medium">{network}</p>
                  </div>)}
            </div>
          </div>
        </div>
      </main>
    </div>;
}