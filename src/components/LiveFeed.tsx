import React, { useEffect, useState } from 'react';
import { useUser } from '../context/UserContext';
import { TrendingUp, Rocket, ChevronLeft, ChevronRight } from 'lucide-react';
import { tokens } from '../utils/mockData';
import { PurchaseModal } from './PurchaseModal';
export function LiveFeed() {
  const {
    liveActivity
  } = useUser();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedToken, setSelectedToken] = useState(tokens[0]);
  useEffect(() => {
    if (liveActivity.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % liveActivity.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [liveActivity.length]);
  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };
  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + liveActivity.length) % liveActivity.length);
  };
  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % liveActivity.length);
  };
  const handleActivityClick = (activity: any) => {
    const token = tokens.find(t => t.symbol === activity.tokenSymbol || t.name === activity.tokenName);
    if (token) {
      setSelectedToken(token);
      setShowPurchaseModal(true);
    }
  };
  if (liveActivity.length === 0) {
    return <div className="bg-black rounded-xl border border-green-500/30 overflow-hidden">
        <div className="p-6 text-center">
          <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
          <p className="text-gray-400 text-sm">No activity yet</p>
        </div>
      </div>;
  }
  const currentActivity = liveActivity[currentIndex];
  const activityToken = tokens.find(t => t.symbol === currentActivity.tokenSymbol || t.name === currentActivity.tokenName);
  return <>
      <div className="bg-black rounded-xl border border-green-500/30 overflow-hidden">
        <div className="p-4 border-b border-green-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            <h2 className="text-lg font-bold text-white">Live Activity</h2>
          </div>
          <div className="flex items-center gap-1 text-green-500 text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span>Live</span>
          </div>
        </div>
        <div className="relative">
          <div className="p-8 cursor-pointer hover:bg-green-500/5 transition-colors" onClick={() => handleActivityClick(currentActivity)}>
            {currentActivity.type === 'buy' ? <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-green-500/30">
                  {activityToken ? <img src={activityToken.image} alt={currentActivity.tokenName} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-green-500/20 flex items-center justify-center">
                      <TrendingUp className="h-8 w-8 text-green-500" />
                    </div>}
                </div>
                <p className="text-white font-bold text-xl mb-2">
                  {currentActivity.user}
                </p>
                <p className="text-gray-400 mb-1">
                  bought{' '}
                  <span className="text-green-500 font-bold">
                    {currentActivity.amount} {currentActivity.tokenSymbol}
                  </span>
                </p>
                <p className="text-gray-500 text-sm">
                  $
                  {(currentActivity.amount! * currentActivity.price!).toFixed(2)}{' '}
                  • {formatTimeAgo(currentActivity.timestamp)}
                </p>
              </div> : <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-green-500/30">
                  {activityToken ? <img src={activityToken.image} alt={currentActivity.tokenName} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-green-500/20 flex items-center justify-center">
                      <Rocket className="h-8 w-8 text-green-500" />
                    </div>}
                </div>
                <p className="text-white font-bold text-xl mb-2">
                  New Token Launched!
                </p>
                <p className="text-gray-400 mb-1">
                  <span className="text-green-500 font-bold">
                    {currentActivity.tokenName}
                  </span>
                </p>
                <p className="text-gray-500 text-sm">
                  By {currentActivity.user} •{' '}
                  {formatTimeAgo(currentActivity.timestamp)}
                </p>
              </div>}
          </div>
          <button onClick={goToPrevious} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-green-500/20 hover:bg-green-500/30 flex items-center justify-center text-green-500 transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={goToNext} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-green-500/20 hover:bg-green-500/30 flex items-center justify-center text-green-500 transition-colors">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-2 pb-4">
          {liveActivity.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-green-500 w-6' : 'bg-green-500/30'}`} />)}
        </div>
      </div>
      {showPurchaseModal && <PurchaseModal token={selectedToken} onClose={() => setShowPurchaseModal(false)} />}
    </>;
}