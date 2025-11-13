'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import axios from 'axios';

interface PNL {
  symbol: string;
  total_pnl: string;
}

export default function PNLPage() {
  const [pnlData, setPnlData] = useState<PNL[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPNL();
  }, []);

  const fetchPNL = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/pnl`);
      setPnlData(response.data);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { error?: string } }; message?: string };
      const msg = err?.response?.data?.error || err?.message || String(error);
      setMessage(`❌ Error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  const getTotalPNL = () => {
    return pnlData.reduce((sum, item) => sum + parseFloat(item.total_pnl), 0).toFixed(2);
  };

  const getPNLColor = (pnl: string) => {
    const value = parseFloat(pnl);
    return value >= 0 ? 'text-green-400' : 'text-red-400';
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
          <h1 className="text-5xl font-bold text-white mb-4">P&L</h1>
          <p className="text-gray-400 text-sm">View your profit and loss by symbol</p>
        </div>

        {/* PNL List */}
        {loading ? (
          <div className="text-center text-gray-400 py-12">
            <p>Loading P&L data...</p>
          </div>
        ) : message ? (
          <div className="text-center text-red-400 text-sm py-12">
            <p>{message}</p>
          </div>
        ) : pnlData.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p>No P&L data available</p>
          </div>
        ) : (
          <>
            <div className="bg-gray-900 rounded-lg p-6 mb-8 border border-gray-800">
              <div className="space-y-6">
                {pnlData.map((item, index) => (
                  <div 
                    key={item.symbol}
                    className={`flex justify-between items-center ${
                      index !== pnlData.length - 1 ? 'border-b border-gray-700 pb-6' : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                        Symbol
                      </p>
                      <p className="text-3xl font-bold text-white">
                        {item.symbol}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                        Total P&L
                      </p>
                      <p className={`text-3xl font-bold ${getPNLColor(item.total_pnl)}`}>
                        ${parseFloat(item.total_pnl).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total PNL Summary */}
            <div className="bg-gray-900 rounded-lg p-6 mb-8 border border-gray-800">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Total P&L
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-4xl font-bold ${getPNLColor(getTotalPNL())}`}>
                    ${getTotalPNL()}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Refresh Button */}
        <button
          onClick={fetchPNL}
          disabled={loading}
          className="w-full bg-white text-black py-4 rounded font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
        >
          {loading ? 'Refreshing...' : 'Refresh P&L'}
        </button>
      </div>
    </main>
  );
}