'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Trade {
  id: number;
  symbol: string;
  qty: number;
  price: string;
  timestamp: string;
}

export default function TradesPage() {
  const [formData, setFormData] = useState({
    symbol: '',
    quantity: '',
    price: '',
    timestamp: new Date().toISOString().slice(0, 16),
  });
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [loadingTrades, setLoadingTrades] = useState(true);

  useEffect(() => {
    fetchTrades();
  }, []);

  const fetchTrades = async () => {
    setLoadingTrades(true);
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/trades`);
      setTrades(response.data.reverse());
    } catch (error) {
      console.error('Failed to fetch trades:', error);
    } finally {
      setLoadingTrades(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/trades`, {
        symbol: formData.symbol.toUpperCase(),
        qty: parseFloat(formData.quantity),
        price: parseFloat(formData.price),
        timestamp: new Date(formData.timestamp).toISOString(),
      });

      setMessage(`✅ Trade submitted successfully!`);
      setFormData({
        symbol: '',
        quantity: '',
        price: '',
        timestamp: new Date().toISOString().slice(0, 16),
      });
      fetchTrades();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { error?: string } }; message?: string };
      const msg = err?.response?.data?.error || err?.message || String(error);
      setMessage(`❌ Error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getQtyColor = (qty: number) => (qty > 0 ? 'text-green-400' : 'text-red-400');

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="w-full max-w-7xl mx-auto flex gap-10">
        {/* Left: Trade Form - Sticky */}
        <div className="bg-gray-900/40 p-8 rounded-xl border border-gray-800 sticky top-10 w-1/2">
          <Link
            href="/"
            className="inline-flex items-center text-gray-500 hover:text-white text-sm mb-6 transition"
          >
            <span className="mr-2">←</span> Back to Home
          </Link>

          <h1 className="text-3xl font-bold mb-8">Submit Trade</h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-xs text-gray-400 mb-2 uppercase">Symbol</label>
              <input
                type="text"
                placeholder="AAPL"
                value={formData.symbol}
                onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                className="w-full bg-transparent border-b border-gray-600 pb-2 text-lg focus:border-white outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-2 uppercase">Quantity</label>
              <input
                type="number"
                placeholder="100 or -50"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full bg-transparent border-b border-gray-600 pb-2 text-lg focus:border-white outline-none"
                required
              />
              <p className="text-xs text-gray-500 mt-2">Positive for buy, negative for sell</p>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-2 uppercase">Price</label>
              <input
                type="number"
                step="0.01"
                placeholder="150.00"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full bg-transparent border-b border-gray-600 pb-2 text-lg focus:border-white outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-2 uppercase">Timestamp</label>
              <input
                type="datetime-local"
                value={formData.timestamp}
                onChange={(e) => setFormData({ ...formData, timestamp: e.target.value })}
                className="w-full bg-transparent border-b border-gray-600 pb-2 text-lg focus:border-white outline-none"
                style={{ colorScheme: 'dark', accentColor: 'white' }}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Trade'}
            </button>
          </form>

          {message && (
            <p
              className={`mt-6 text-center text-sm ${
                message.includes('✅') ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {message}
            </p>
          )}
        </div>

        {/* Right: Trades List - Scrollable */}
        <div className="bg-gray-900/40 p-8 rounded-xl border border-gray-800 h-fit">
          <h2 className="text-2xl font-bold mb-4">Recent Trades</h2>

          <div className="h-[70vh] overflow-y-auto rounded-md bg-gray-950/50 p-4 space-y-3">
            {loadingTrades ? (
              <div className="text-center text-gray-400 py-12">Loading trades...</div>
            ) : trades.length === 0 ? (
              <div className="text-center text-gray-400 py-12">No trades recorded yet</div>
            ) : (
              <>
                {trades.map((trade) => (
                  <div
                    key={trade.id}
                    className={`p-4 rounded-lg border transition-all ${
                      trade.qty > 0
                        ? 'bg-green-900/20 border-green-700/50 hover:bg-green-900/30 hover:border-green-600'
                        : 'bg-red-900/20 border-red-700/50 hover:bg-red-900/30 hover:border-red-600'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-bold text-lg text-white">{trade.symbol}</p>
                        <p className="text-gray-400 text-xs mt-1">{formatDate(trade.timestamp)}</p>
                      </div>
                      <div className="text-right ml-4 flex flex-col items-end">
                        <p className={`text-lg font-bold ${getQtyColor(trade.qty)}`}>
                          {trade.qty > 0 ? '+' : ''}
                          {trade.qty}
                        </p>
                        <p className="text-gray-300 text-sm font-semibold mt-1">
                          ${parseFloat(trade.price).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}