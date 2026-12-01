import React, { useState } from 'react';
import { AppUser } from '../types';
import { apiGoogleSignIn } from '../utils/api';
import { X, ShieldCheck, UserCheck, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';

interface GoogleSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: AppUser) => void;
}

export const GoogleSignInModal: React.FC<GoogleSignInModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  if (!isOpen) return null;

  const handleSignIn = async (profile: { email: string; name: string; picture?: string; googleId?: string }) => {
    setLoading(true);
    setError('');
    try {
      const result = await apiGoogleSignIn(profile);
      onSuccess(result.user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Nabigo ang Google Sign-In.');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail.trim() || !customName.trim()) {
      setError('Pakilagay ang iyong pangalan at email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customEmail)) {
      setError('Wastong email format ang kailangan (hal. name@gmail.com).');
      return;
    }

    handleSignIn({
      email: customEmail.trim(),
      name: customName.trim(),
      picture: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(customName)}`
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl border border-gray-200 relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
          aria-label="Isara"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-forest text-white flex items-center justify-center mx-auto shadow-md">
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
            Mag-sign in sa SagipElectronika
          </h2>
          <p className="text-xs text-gray-500">
            Ligtas na authentication gamit ang iyong Google account.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Quick Google Test Accounts */}
        <div className="space-y-2.5">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Pumili ng Google Account para sa Pagsusuri:
          </span>

          {/* Regular User 1 */}
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSignIn({
              email: 'maria.santos@email.ph',
              name: 'Maria Santos',
              picture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
              googleId: 'google_maria_102'
            })}
            className="w-full p-3 rounded-2xl border border-gray-200 hover:border-emerald-500 bg-white hover:bg-emerald-50/40 text-left flex items-center justify-between transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-forest font-bold flex items-center justify-center text-xs">
                MS
              </div>
              <div>
                <span className="font-bold text-sm text-gray-900 block group-hover:text-forest transition-colors">
                  Maria Santos
                </span>
                <span className="text-[11px] text-gray-400 block">
                  maria.santos@email.ph • Regular User
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              User Portal →
            </span>
          </button>

          {/* Regular User 2 */}
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSignIn({
              email: 'juan.delacruz@email.ph',
              name: 'Juan Dela Cruz',
              picture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
              googleId: 'google_juan_103'
            })}
            className="w-full p-3 rounded-2xl border border-gray-200 hover:border-emerald-500 bg-white hover:bg-emerald-50/40 text-left flex items-center justify-between transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                JD
              </div>
              <div>
                <span className="font-bold text-sm text-gray-900 block group-hover:text-forest transition-colors">
                  Juan Dela Cruz
                </span>
                <span className="text-[11px] text-gray-400 block">
                  juan.delacruz@email.ph • Regular User
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              User Portal →
            </span>
          </button>

          {/* Authorized Administrator Account */}
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSignIn({
              email: 'admin@sagipelectronika.ph',
              name: 'Admin Juan',
              picture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
              googleId: 'google_admin_juan_101'
            })}
            className="w-full p-3 rounded-2xl border border-purple-200 hover:border-purple-500 bg-purple-50/30 hover:bg-purple-50 text-left flex items-center justify-between transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                AJ
              </div>
              <div>
                <span className="font-bold text-sm text-gray-900 block group-hover:text-purple-900 transition-colors">
                  Admin Juan
                </span>
                <span className="text-[11px] text-purple-600 font-semibold block">
                  admin@sagipelectronika.ph • Authorized Admin
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-purple-700 bg-purple-100 px-2.5 py-1 rounded-full">
              Admin Panel →
            </span>
          </button>
        </div>

        {/* Custom Google Account registration section */}
        <div className="border-t border-gray-100 pt-4 space-y-3">
          <button
            type="button"
            onClick={() => setShowCustomForm(!showCustomForm)}
            className="w-full text-center text-xs font-bold text-gray-600 hover:text-forest transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>{showCustomForm ? 'Itago ang Custom Google Login' : 'Mag-login gamit ang Bagong Google Account'}</span>
          </button>

          {showCustomForm && (
            <form onSubmit={handleCustomSubmit} className="space-y-3 pt-2 bg-gray-50 p-4 rounded-2xl border border-gray-200">
              <div className="text-[11px] text-gray-500">
                Pansin: Ang bawat bagong rehistradong account ay <strong>awtomatikong binibigyan ng "user" role</strong> lamang.
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">
                  Pangalan
                </label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Hal. Roberto Gomez"
                  className="w-full px-3 py-2 bg-white rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-600 mb-1">
                  Google Email Address
                </label>
                <input
                  type="email"
                  required
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  placeholder="roberto.gomez@gmail.com"
                  className="w-full px-3 py-2 bg-white rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-forest hover:bg-forest-light text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Mag-sign in at Mag-rehistro</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Security Note */}
        <div className="text-[11px] text-gray-400 text-center leading-relaxed">
          Protektado ng server-side session tokens at role permission validation.
        </div>

      </div>
    </div>
  );
};
