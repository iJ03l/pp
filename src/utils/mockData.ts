export interface Token {
  id: string;
  name: string;
  symbol: string;
  image: string;
  description: string;
  marketCap: number;
  price: number;
  change24h: number;
  volume24h: number;
  createdAt?: Date;
  creator?: string;
}
export const tokens: Token[] = [{
  id: '1',
  name: 'Cosmic Cat',
  symbol: 'CCAT',
  image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-1.2.1&auto=format&fit=crop&w=668&q=80',
  description: 'The first intergalactic feline token on NEAR Protocol.',
  marketCap: 450000,
  price: 0.0045,
  change24h: 23.5,
  volume24h: 120000
}, {
  id: '2',
  name: 'Rocket Doge',
  symbol: 'RDOGE',
  image: 'https://images.unsplash.com/photo-1597633425046-08f5110420b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Taking dog coins to the moon and beyond.',
  marketCap: 780000,
  price: 0.0078,
  change24h: 12.3,
  volume24h: 350000
}, {
  id: '3',
  name: 'Pixel Punk',
  symbol: 'PIXP',
  image: 'https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1364&q=80',
  description: 'Retro gaming meets DeFi in this nostalgic token.',
  marketCap: 320000,
  price: 0.0032,
  change24h: -5.2,
  volume24h: 89000
}, {
  id: '4',
  name: 'Astro Pepe',
  symbol: 'APEPE',
  image: 'https://images.unsplash.com/photo-1614935151651-0bea6508db6b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'The rarest space frog in the metaverse.',
  marketCap: 1200000,
  price: 0.012,
  change24h: 45.7,
  volume24h: 670000
}, {
  id: '5',
  name: 'Moon Lambo',
  symbol: 'MLAMB',
  image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1425&q=80',
  description: 'Driving luxury vehicles across the blockchain.',
  marketCap: 890000,
  price: 0.0089,
  change24h: 8.4,
  volume24h: 230000
}, {
  id: '6',
  name: 'Cyber Shiba',
  symbol: 'CSHIB',
  image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'The future of meme coins in the digital age.',
  marketCap: 650000,
  price: 0.0065,
  change24h: 18.2,
  volume24h: 180000
}, {
  id: '7',
  name: 'Neon Dragon',
  symbol: 'NDRG',
  image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Mythical creatures meet blockchain technology.',
  marketCap: 920000,
  price: 0.0092,
  change24h: -3.1,
  volume24h: 290000
}, {
  id: '8',
  name: 'Galaxy Panda',
  symbol: 'GPAN',
  image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Cute pandas exploring the cosmos.',
  marketCap: 540000,
  price: 0.0054,
  change24h: 31.8,
  volume24h: 160000
}, {
  id: '9',
  name: 'Turbo Turtle',
  symbol: 'TTUR',
  image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Slow and steady wins the race to the moon.',
  marketCap: 380000,
  price: 0.0038,
  change24h: 9.7,
  volume24h: 95000
}, {
  id: '10',
  name: 'Laser Lion',
  symbol: 'LLIO',
  image: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'King of the jungle meets king of the blockchain.',
  marketCap: 1100000,
  price: 0.011,
  change24h: 42.3,
  volume24h: 510000
}, {
  id: '11',
  name: 'Quantum Koala',
  symbol: 'QKOA',
  image: 'https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Australian charm with quantum computing power.',
  marketCap: 470000,
  price: 0.0047,
  change24h: -7.4,
  volume24h: 130000
}, {
  id: '12',
  name: 'Stellar Sloth',
  symbol: 'SSLO',
  image: 'https://images.unsplash.com/photo-1614338648851-c2f8e107c0c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Taking it slow to the stars.',
  marketCap: 290000,
  price: 0.0029,
  change24h: 15.6,
  volume24h: 72000
}, {
  id: '13',
  name: 'Phoenix Fire',
  symbol: 'PHNX',
  image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Rising from the ashes of traditional finance.',
  marketCap: 850000,
  price: 0.0085,
  change24h: 28.9,
  volume24h: 310000
}, {
  id: '14',
  name: 'Ninja Monkey',
  symbol: 'NMON',
  image: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Stealthy gains in the crypto jungle.',
  marketCap: 610000,
  price: 0.0061,
  change24h: -2.8,
  volume24h: 190000
}, {
  id: '15',
  name: 'Hyper Hamster',
  symbol: 'HHAM',
  image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
  description: 'Running on the wheel of DeFi innovation.',
  marketCap: 340000,
  price: 0.0034,
  change24h: 11.2,
  volume24h: 88000
}];
export interface Transaction {
  id: string;
  tokenId: string;
  tokenName: string;
  tokenSymbol: string;
  amount: number;
  price: number;
  totalCost: number;
  timestamp: Date;
  type: 'buy' | 'sell';
  status: 'completed' | 'pending' | 'failed';
}
export interface PortfolioToken {
  tokenId: string;
  tokenName: string;
  tokenSymbol: string;
  amount: number;
  averagePrice: number;
  currentPrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercentage: number;
}
export interface LiveActivity {
  id: string;
  type: 'buy' | 'launch';
  tokenName: string;
  tokenSymbol: string;
  amount?: number;
  price?: number;
  user: string;
  timestamp: Date;
}
export const mockLiveActivity: LiveActivity[] = [{
  id: '1',
  type: 'buy',
  tokenName: 'Cosmic Cat',
  tokenSymbol: 'CCAT',
  amount: 500,
  price: 0.0045,
  user: '0x1a2b...3c4d',
  timestamp: new Date(Date.now() - 1000 * 60 * 2)
}, {
  id: '2',
  type: 'launch',
  tokenName: 'Hyper Hamster',
  tokenSymbol: 'HHAM',
  user: '0x5e6f...7g8h',
  timestamp: new Date(Date.now() - 1000 * 60 * 5)
}, {
  id: '3',
  type: 'buy',
  tokenName: 'Rocket Doge',
  tokenSymbol: 'RDOGE',
  amount: 1200,
  price: 0.0078,
  user: '0x9i0j...1k2l',
  timestamp: new Date(Date.now() - 1000 * 60 * 8)
}, {
  id: '4',
  type: 'launch',
  tokenName: 'Phoenix Fire',
  tokenSymbol: 'PHNX',
  user: '0x3m4n...5o6p',
  timestamp: new Date(Date.now() - 1000 * 60 * 12)
}, {
  id: '5',
  type: 'buy',
  tokenName: 'Laser Lion',
  tokenSymbol: 'LLIO',
  amount: 800,
  price: 0.011,
  user: '0x7q8r...9s0t',
  timestamp: new Date(Date.now() - 1000 * 60 * 15)
}];