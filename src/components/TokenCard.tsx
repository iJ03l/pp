import React from 'react';
import { Token } from '../utils/mockData';
import { ArrowUp, ArrowDown, TrendingUp } from 'lucide-react';
interface TokenCardProps {
  token: Token;
}
export function TokenCard({
  token
}: TokenCardProps) {
  return <div className="relative w-full h-full bg-gray-900 rounded-3xl overflow-hidden shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80">
        <img src={token.image} alt={token.name} className="w-full h-full object-cover" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-3xl font-bold">{token.name}</h2>
          <span className="text-xl font-mono bg-black/40 px-3 py-1 rounded-full">
            ${token.symbol}
          </span>
        </div>
        <p className="text-gray-300 mb-4 line-clamp-2">{token.description}</p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-black/40 p-3 rounded-xl">
            <p className="text-gray-400 text-sm">Price</p>
            <p className="text-white font-bold">${token.price.toFixed(4)}</p>
          </div>
          <div className="bg-black/40 p-3 rounded-xl">
            <p className="text-gray-400 text-sm">24h Change</p>
            <div className={`flex items-center ${token.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {token.change24h >= 0 ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
              <p className="font-bold">
                {Math.abs(token.change24h).toFixed(1)}%
              </p>
            </div>
          </div>
          <div className="bg-black/40 p-3 rounded-xl">
            <p className="text-gray-400 text-sm">Market Cap</p>
            <p className="text-white font-bold">
              ${(token.marketCap / 1000).toFixed(1)}K
            </p>
          </div>
          <div className="bg-black/40 p-3 rounded-xl">
            <p className="text-gray-400 text-sm">24h Volume</p>
            <div className="flex items-center text-white">
              <TrendingUp className="h-4 w-4 mr-1 text-blue-400" />
              <p className="font-bold">
                ${(token.volume24h / 1000).toFixed(1)}K
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="text-center bg-red-500/20 text-red-400 w-20 py-1 rounded-full text-sm font-medium">
            SKIP
          </div>
          <div className="text-center bg-green-500/20 text-green-400 w-20 py-1 rounded-full text-sm font-medium">
            BUY
          </div>
        </div>
      </div>
    </div>;
}