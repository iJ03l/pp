import React from 'react';
import { Header } from '../components/Header';
import { SwipeInterface } from '../components/SwipeInterface';
import { LiveFeed } from '../components/LiveFeed';
import { SearchBar } from '../components/SearchBar';
export function Home() {
  return <div className="flex flex-col w-full min-h-screen bg-black">
      <Header />
      <main className="flex-1 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <SearchBar />
          </div>
          <div className="mb-8">
            <LiveFeed />
          </div>
          <div className="flex items-center justify-center">
            <SwipeInterface />
          </div>
        </div>
      </main>
    </div>;
}