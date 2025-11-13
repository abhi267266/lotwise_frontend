import './globals.css';

export const metadata = {
  title: 'Lotwise Portfolio Tracker',
  description: 'Track trades, positions and realized P&L',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white antialiased flex items-center justify-center">{children}</body>
    </html>
  );
}
