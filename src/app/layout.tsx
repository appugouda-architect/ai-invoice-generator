import type { Metadata } from "next";
import { FilePlus, Clock } from "@/components/Icons";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Generator",
  description: "Create professional invoices with live preview and PDF export",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-zinc-900 dark:via-black dark:to-purple-900/20">
        <header className="border-b bg-white/50 dark:bg-black/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold" style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Invoice Generator
            </h1>
            <nav className="flex items-center gap-3">
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)', color: 'white', boxShadow: '0 4px 14px rgba(124, 58, 237, 0.3)' }}
              >
                <FilePlus size={18} />
                Create
              </a>
              <a
                href="#history"
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all hover:scale-105"
                style={{ background: 'white', color: '#374151', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)' }}
              >
                <Clock size={18} />
                History
              </a>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-white/50 dark:bg-black/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 text-center text-sm text-gray-500">
            Invoice Generator — Create professional invoices in seconds
          </div>
        </footer>
      </body>
    </html>
  );
}