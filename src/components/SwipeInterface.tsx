import React, { useState, useRef } from 'react';
import TinderCard from 'react-tinder-card';
import { tokens } from '../utils/mockData';
import { TokenCard } from './TokenCard';
import { PurchaseModal } from './PurchaseModal';
export function SwipeInterface() {
  const [currentIndex, setCurrentIndex] = useState(tokens.length - 1);
  const [lastDirection, setLastDirection] = useState<string | undefined>();
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedToken, setSelectedToken] = useState(tokens[0]);
  const currentIndexRef = useRef(currentIndex);
  const childRefs = useRef<any[]>(Array(tokens.length).fill(0).map(() => React.createRef()));
  const updateCurrentIndex = (val: number) => {
    setCurrentIndex(val);
    currentIndexRef.current = val;
  };
  const canSwipe = currentIndex >= 0;
  const swiped = (direction: string, index: number) => {
    setLastDirection(direction);
    updateCurrentIndex(index - 1);
    if (direction === 'right') {
      setSelectedToken(tokens[index]);
      setShowPurchaseModal(true);
    }
  };
  const swipe = async (dir: string) => {
    if (canSwipe) {
      await childRefs.current[currentIndex].current.swipe(dir);
    }
  };
  return <div className="w-full max-w-md">
      <div className="relative h-[600px] bg-black rounded-3xl overflow-hidden touch-pan-y">
        {tokens.map((token, index) => <TinderCard ref={childRefs.current[index]} className="absolute w-full h-full" key={token.id} onSwipe={dir => swiped(dir, index)} preventSwipe={['up', 'down']} swipeRequirementType="position" swipeThreshold={100}>
            <div className="w-full h-full touch-none">
              <TokenCard token={token} />
            </div>
          </TinderCard>)}
      </div>
      <div className="flex justify-center gap-10 mt-8">
        <button onClick={() => swipe('left')} disabled={!canSwipe} className="bg-red-500/20 hover:bg-red-500/30 text-red-400 font-bold py-3 px-6 rounded-full shadow-lg transition-all border border-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed">
          SKIP
        </button>
        <button onClick={() => swipe('right')} disabled={!canSwipe} className="bg-green-500/20 hover:bg-green-500/30 text-green-500 font-bold py-3 px-6 rounded-full shadow-lg transition-all border border-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed">
          BUY
        </button>
      </div>
      {showPurchaseModal && <PurchaseModal token={selectedToken} onClose={() => setShowPurchaseModal(false)} />}
    </div>;
}