import React, { useState } from 'react';
import { PageId, AppUser } from '../types';
import { Menu, X, ArrowRight, LogOut } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  currentUser?: AppUser | null;
  onOpenSignIn: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentPage, 
  onNavigate,
  currentUser,
  onOpenSignIn,
  onLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'impormasyon', label: 'Impormasyon sa E-Waste' },
    { id: 'magsumite', label: 'Magsumite ng Ulat' },
    { id: 'sentro', label: 'Mga Sentro ng Pagtanggap' },
    { id: 'tungkol', label: 'Tungkol sa Amin' },
    { id: 'makipag-ugnayan', label: 'Makipag-ugnayan' },
  ];

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 group cursor-pointer focus-visible:outline-emerald-600 rounded-md py-1"
            aria-label="Bumalik sa Homepage"
          >
            <div className="w-11 h-11 rounded-xl bg-white border border-emerald-100 flex items-center justify-center shadow-xs overflow-hidden p-0.5 group-hover:scale-105 transition-transform">
              <img
                src="/assets/aistudio/SagipElectronika_Logo_cfe28a20.jpg"
                alt="SagipElectronika Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-left">
              <span className="text-xl font-bold tracking-tight text-forest group-hover:text-emerald-700 transition-colors">
                SagipElectronika
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-gray-400 tracking-wide">
                Lumang Elektroniko, Bagong Pag-asa
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer relative whitespace-nowrap ${
                    isActive
                      ? 'text-forest bg-green-50/80 shadow-2xs font-bold'
                      : 'text-gray-600 hover:text-forest hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-emerald-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Auth & Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavClick(currentUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    currentUser.role === 'admin'
                      ? 'bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100'
                      : 'bg-emerald-50 text-forest border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  <img
                    src={currentUser.picture || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                    alt={currentUser.name}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span>{currentUser.role === 'admin' ? 'Admin Panel' : 'Aking Dashboard'}</span>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                  title="Mag-logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenSignIn}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-2xs transition-all cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Google Sign-In</span>
              </button>
            )}

            <button
              onClick={() => handleNavClick('magsumite')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold tracking-wide uppercase text-white bg-forest hover:bg-forest-light active:bg-forest-dark rounded-xl transition-all shadow-sm hover:shadow cursor-pointer"
            >
              <span>Iulat ang Gamit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-gray-700 hover:text-forest hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Buksan ang Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-1.5 shadow-xl transition-all animate-fadeIn">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-3 py-1">
            Mga Pahina
          </div>
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-forest text-white shadow-xs font-bold'
                    : 'text-gray-700 hover:bg-green-50 hover:text-forest'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-emerald-300" />}
              </button>
            );
          })}
          
          <div className="pt-3 border-t border-gray-100 mt-2 space-y-2">
            {currentUser ? (
              <div className="space-y-2">
                <button
                  onClick={() => handleNavClick(currentUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-green-50 text-forest text-xs font-bold border border-green-200 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <img src={currentUser.picture} alt="" className="w-6 h-6 rounded-full" />
                    <span>{currentUser.name}</span>
                  </div>
                  <span>{currentUser.role === 'admin' ? 'Admin Panel →' : 'Aking Dashboard →'}</span>
                </button>
                <button
                  onClick={onLogout}
                  className="w-full py-2 text-center text-xs text-rose-600 font-bold hover:bg-rose-50 rounded-xl"
                >
                  Mag-logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSignIn();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl cursor-pointer"
              >
                <span>Google Sign-In</span>
              </button>
            )}

            <button
              onClick={() => handleNavClick('magsumite')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs cursor-pointer"
            >
              <span>Magsumite ng Ulat Ngayon</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
