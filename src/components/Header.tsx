import React, { useState } from 'react';
import { WalletConnect } from './WalletConnect';
import { Menu, X, Home, Briefcase, Clock, User, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navItems = [{
    path: '/',
    label: 'Discover',
    icon: Home
  }, {
    path: '/portfolio',
    label: 'Portfolio',
    icon: Briefcase
  }, {
    path: '/transactions',
    label: 'Transactions',
    icon: Clock
  }, {
    path: '/profile',
    label: 'Profile',
    icon: User
  }];
  return <header className="w-full px-2 md:px-4 py-2 md:py-3 flex items-center justify-between bg-black border-b border-green-500/30">
      <div className="flex items-center gap-2 md:gap-6">
        <div className="flex items-center gap-1 md:gap-2">
          <img src="/Group_1.png" alt="portalpad.fun" className="h-6 w-6 md:h-8 md:w-8" />
          <h1 className="text-white font-bold text-sm md:text-xl">
            portalpad.fun
          </h1>
        </div>
        <nav className="hidden md:flex items-center gap-4">
          {navItems.map(item => <Link key={item.path} to={item.path} className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${location.pathname === item.path ? 'bg-green-500/20 text-green-500' : 'text-gray-400 hover:text-white hover:bg-green-500/10'}`}>
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>)}
        </nav>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <Link to="/create" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 hover:bg-green-600 text-black font-medium transition-all">
          <Plus className="h-4 w-4" />
          Create Token
        </Link>
        <WalletConnect />
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-400 hover:text-white">
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {isMenuOpen && <div className="absolute top-12 md:top-16 left-0 right-0 bg-black border-b border-green-500/30 md:hidden z-50">
          <nav className="flex flex-col p-3">
            <Link to="/create" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-green-500 text-black mb-2 text-sm">
              <Plus className="h-4 w-4" />
              Create Token
            </Link>
            {navItems.map(item => <Link key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm ${location.pathname === item.path ? 'bg-green-500/20 text-green-500' : 'text-gray-400 hover:text-white hover:bg-green-500/10'}`}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>)}
          </nav>
        </div>}
    </header>;
}