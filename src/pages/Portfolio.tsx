import React from 'react';
import { Header } from '../components/Header';
import { useUser } from '../context/UserContext';
import { TrendingUp, TrendingDown, Wallet, Rocket } from 'lucide-react';
export function Portfolio() {
  const {
    portfolio,
    balance,
    createdTokens
  } = useUser();
  const totalValue = portfolio.reduce((sum, token) => sum + token.totalValue, 0);
  const totalProfitLoss = portfolio.reduce((sum, token) => sum + token.profitLoss, 0);
  const totalProfitLossPercentage = totalValue > 0 ? totalProfitLoss / (totalValue - totalProfitLoss) * 100 : 0;
  const totalCreatorRevenue = createdTokens.reduce((sum, token) => sum + token.totalRevenue, 0);
  return <div className="flex flex-col w-full min-h-screen bg-gray-950">
      <Header />
      <main className="flex-1 px-4 py-8 max-w-6xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-white mb-8">Your Portfolio</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-400">Total Balance</p>
              <Wallet className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-white">
              ${balance.toFixed(2)}
            </p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-400">Portfolio Value</p>
              <TrendingUp className="h-5 w-5 text-blue-400" />
            </div>
            <p className="text-3xl font-bold text-white">
              ${totalValue.toFixed(2)}
            </p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-400">Total P/L</p>
              {totalProfitLoss >= 0 ? <TrendingUp className="h-5 w-5 text-green-400" /> : <TrendingDown className="h-5 w-5 text-red-400" />}
            </div>
            <p className={`text-3xl font-bold ${totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ${Math.abs(totalProfitLoss).toFixed(2)}
            </p>
            <p className={`text-sm ${totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalProfitLoss >= 0 ? '+' : '-'}
              {Math.abs(totalProfitLossPercentage).toFixed(2)}%
            </p>
          </div>
        </div>
        {createdTokens.length > 0 && <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden mb-8">
            <div className="p-6 border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-green-500" />
                <h2 className="text-xl font-bold text-white">
                  Created Tokens & Revenue
                </h2>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold text-green-400">
                  ${totalCreatorRevenue.toFixed(2)}
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Token
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Created
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Total Sales
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Revenue (5%)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {createdTokens.map(token => <tr key={token.tokenId} className="hover:bg-gray-800/50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-white font-medium">
                            {token.tokenName}
                          </p>
                          <p className="text-gray-400 text-sm">
                            {token.tokenSymbol}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-400 text-sm">
                        {new Date(token.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right text-white">
                        {token.totalSales}
                      </td>
                      <td className="px-6 py-4 text-right text-green-400 font-bold">
                        ${token.totalRevenue.toFixed(2)}
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>}
        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold text-white">Your Tokens</h2>
          </div>
          {portfolio.length === 0 ? <div className="p-12 text-center">
              <p className="text-gray-400 mb-4">
                You don't have any tokens yet
              </p>
              <p className="text-gray-500 text-sm">
                Start swiping to build your portfolio!
              </p>
            </div> : <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Token
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Avg Price
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Current Price
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Total Value
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      P/L
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {portfolio.map(token => <tr key={token.tokenId} className="hover:bg-gray-800/50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-white font-medium">
                            {token.tokenName}
                          </p>
                          <p className="text-gray-400 text-sm">
                            {token.tokenSymbol}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-white">
                        {token.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right text-white">
                        ${token.averagePrice.toFixed(4)}
                      </td>
                      <td className="px-6 py-4 text-right text-white">
                        ${token.currentPrice.toFixed(4)}
                      </td>
                      <td className="px-6 py-4 text-right text-white font-medium">
                        ${token.totalValue.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className={token.profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}>
                          <p className="font-medium">
                            ${Math.abs(token.profitLoss).toFixed(2)}
                          </p>
                          <p className="text-sm">
                            {token.profitLoss >= 0 ? '+' : '-'}
                            {Math.abs(token.profitLossPercentage).toFixed(2)}%
                          </p>
                        </div>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>}
        </div>
      </main>
    </div>;
}