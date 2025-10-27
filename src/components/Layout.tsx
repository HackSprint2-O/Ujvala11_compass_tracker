import { useState } from 'react';
import { MapPin, Home, PlusCircle, Info, Search } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: 'home' | 'map' | 'add' | 'about';
  onNavigate: (page: 'home' | 'map' | 'add' | 'about') => void;
  onSearch?: (query: string) => void;
}

export function Layout({ children, currentPage, onNavigate, onSearch }: LayoutProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <MapPin className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-slate-900">Campus Explorer</span>
            </div>

            {onSearch && (
              <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search locations..."
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </form>
            )}

            <div className="flex items-center space-x-1">
              <button
                onClick={() => onNavigate('home')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === 'home'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Home className="w-5 h-5 md:hidden" />
                <span className="hidden md:inline">Home</span>
              </button>
              <button
                onClick={() => onNavigate('map')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === 'map'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <MapPin className="w-5 h-5 md:hidden" />
                <span className="hidden md:inline">Explore Map</span>
              </button>
              <button
                onClick={() => onNavigate('add')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === 'add'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <PlusCircle className="w-5 h-5 md:hidden" />
                <span className="hidden md:inline">Add Spot</span>
              </button>
              <button
                onClick={() => onNavigate('about')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === 'about'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Info className="w-5 h-5 md:hidden" />
                <span className="hidden md:inline">About</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>{children}</main>
    </div>
  );
}
