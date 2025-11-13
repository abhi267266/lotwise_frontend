'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import axios from 'axios';

interface Position {
  symbol: string;
  open_qty: string;
}

export default function PositionsPage() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPositions();
  }, []);

  const fetchPositions = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/positions`);
      setPositions(response.data);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { error?: string } }; message?: string };
      const msg = err?.response?.data?.error || err?.message || String(error);
      setMessage(`❌ Error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Header with back link */}
        <div className="mb-16">
          <Link
            href="/" 
            className="inline-flex items-center text-gray-500 hover:text-white text-sm transition-colors mb-8"
          >
            <span className="mr-2">←</span> Back to Home
          </Link>
          <h1 className="text-5xl font-bold text-white mb-4">Positions</h1>
          <p className="text-gray-400 text-sm">View your current open positions</p>
        </div>

        {/* Positions List */}
        {loading ? (
          <div className="text-center text-gray-400 py-12">
            <p>Loading positions...</p>
          </div>
        ) : message ? (
          <div className="text-center text-red-400 text-sm py-12">
            <p>{message}</p>
          </div>
        ) : positions.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p>No open positions</p>
          </div>
        ) : (
          <div className="bg-gray-900 rounded-lg p-6 mb-8 border border-gray-800">
            <div className="space-y-6">
              {positions.map((position, index) => (
                <div 
                  key={position.symbol}
                  className={`flex justify-between items-center ${
                    index !== positions.length - 1 ? 'border-b border-gray-700 pb-6' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                      Symbol
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {position.symbol}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                      Quantity
                    </p>
                    <p className="text-3xl font-bold text-green-400">
                      {position.open_qty}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Refresh Button */}
        <button
          onClick={fetchPositions}
          disabled={loading}
          className="w-full bg-white text-black py-4 rounded font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
        >
          {loading ? 'Refreshing...' : 'Refresh Positions'}
        </button>
      </div>
    </main>
  );
}