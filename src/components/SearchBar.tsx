import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { tokens, Token } from '../utils/mockData';
import { PurchaseModal } from './PurchaseModal';
export function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Token[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    const results = tokens.filter(token => token.name.toLowerCase().includes(query.toLowerCase()) || token.symbol.toLowerCase().includes(query.toLowerCase()) || token.description.toLowerCase().includes(query.toLowerCase()));
    setSearchResults(results);
    setShowResults(true);
  };
  const handleTokenClick = (token: Token) => {
    setSelectedToken(token);
    setShowPurchaseModal(true);
    setShowResults(false);
    setSearchQuery('');
  };
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowResults(false);
  };
  return <>
      <div className="relative w-full max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input type="text" value={searchQuery} onChange={e => handleSearch(e.target.value)} placeholder="Search tokens by name, symbol, or description..." className="w-full bg-gray-900 border border-green-500/30 rounded-full pl-12 pr-12 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500" />
          {searchQuery && <button onClick={clearSearch} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>}
        </div>
        {showResults && <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-green-500/30 rounded-xl overflow-hidden shadow-2xl z-50 max-h-96 overflow-y-auto">
            {searchResults.length === 0 ? <div className="p-8 text-center">
                <p className="text-gray-400">No tokens found</p>
                <p className="text-gray-500 text-sm mt-1">
                  Try a different search term
                </p>
              </div> : <div className="divide-y divide-green-500/10">
                {searchResults.map(token => <button key={token.id} onClick={() => handleTokenClick(token)} className="w-full p-4 hover:bg-green-500/5 transition-colors flex items-center gap-4 text-left">
                    <img src={token.image} alt={token.name} className="w-12 h-12 rounded-full object-cover border border-green-500/30" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-bold">{token.name}</h3>
                        <span className="text-gray-400 text-sm">
                          ${token.symbol}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm line-clamp-1">
                        {token.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">
                        ${token.price.toFixed(4)}
                      </p>
                      <p className={`text-sm ${token.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {token.change24h >= 0 ? '+' : ''}
                        {token.change24h.toFixed(1)}%
                      </p>
                    </div>
                  </button>)}
              </div>}
          </div>}
      </div>
      {showPurchaseModal && selectedToken && <PurchaseModal token={selectedToken} onClose={() => {
      setShowPurchaseModal(false);
      setSelectedToken(null);
    }} />}
    </>;
}