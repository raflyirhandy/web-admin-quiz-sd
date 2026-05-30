import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Admin Panel CMS',
  description: 'Backend CMS untuk Aplikasi Android',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col z-10">
            <div className="h-16 flex items-center justify-center border-b border-gray-100">
              <h1 className="text-xl font-bold text-indigo-600">Admin Panel</h1>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              <Link 
                href="/" 
                className="block px-4 py-2 rounded-md hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
              >
                Dashboard
              </Link>
              {/* Ini menu Kelola User yang baru ditambahkan */}
              <Link 
                href="/users" 
                className="block px-4 py-2 rounded-md hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
              >
                Kelola User
              </Link>
              <Link 
                href="/materi" 
                className="block px-4 py-2 rounded-md hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
              >
                Kelola Materi
              </Link>
              <Link 
                href="/quiz" 
                className="block px-4 py-2 rounded-md hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
              >
                Kelola Quiz
              </Link>
              <Link 
                href="/riwayat" 
                className="block px-4 py-2 rounded-md hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
              >
                Riwayat Kuis
              </Link>
            </nav>
            <div className="p-4 text-sm text-gray-500 text-center border-t border-gray-100">
              © 2026 CMS Admin
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col h-screen overflow-hidden">
            {/* Mobile Header */}
            <header className="h-16 bg-white shadow-sm flex items-center px-4 md:hidden z-10">
              <h1 className="text-lg font-bold text-indigo-600">Admin Panel</h1>
            </header>

            {/* Content Container */}
            <main className="flex-1 overflow-auto p-6 md:p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}