'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Lotwise</h1>
          <p className="text-gray-400 text-sm">
            Portfolio tracker
          </p>
        </div>

        <nav className="space-y-4 mb-16">
          <Link 
            href="/trades" 
            className="block w-full text-center py-4 text-white hover:text-gray-300 transition-colors border-b border-gray-800 hover:border-gray-600"
          >
            Submit Trade
          </Link>
          <Link 
            href="/positions" 
            className="block w-full text-center py-4 text-white hover:text-gray-300 transition-colors border-b border-gray-800 hover:border-gray-600"
          >
            Positions
          </Link>
          <Link 
            href="/pnl" 
            className="block w-full text-center py-4 text-white hover:text-gray-300 transition-colors border-b border-gray-800 hover:border-gray-600"
          >
            Realized P&L
          </Link>
        </nav>

        <div className="text-center">
          <p className="text-xs text-gray-600">
            Submit trades and view positions with automatic FIFO lot matching
          </p>
        </div>
      </div>
    </main>
  );
}