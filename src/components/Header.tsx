import React from 'react';
import { useApp } from '../context/AppContext';
import logoImg from '../assets/southeast-bank-logo.png';
import { 
  RotateCcw, 
  Bell,
  ChevronDown,
  LogOut,
  ShieldCheck,
  User as UserIcon
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    currentUser, 
    users, 
    loginAsUser, 
    logout,
    lang, 
    setLang, 
    t, 
    resetToFactory,
    requests
  } = useApp();

  const isCustomer = currentUser.role === 'CUSTOMER';
  const pendingCount = requests.filter(r => r.status === 'PENDING').length;

  // Filter staff-only users for the switcher (Customer cannot switch to staff from header!)
  const staffUsers = users.filter(u => u.role !== 'CUSTOMER');

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      
      {/* Institutional CBS System Health Ribbon (Authentic Enterprise Banking Feel) */}
      <div className="bg-slate-900 text-slate-300 text-[10px] px-4 sm:px-6 py-1 border-b border-slate-800 flex items-center justify-between font-mono tracking-tight">
        <div className="flex items-center gap-2.5 overflow-x-auto whitespace-nowrap">
          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            CBS HOST: CORE-LIVE-01
          </span>
          <span className="text-slate-700">|</span>
          <span>BRANCH: 001 - PRINCIPAL (DILKUSHA)</span>
          <span className="text-slate-700">|</span>
          <span className="hidden md:inline">DATE: 27-NOV-2026</span>
          <span className="text-slate-700 hidden md:inline">|</span>
          <span className="text-slate-400 hidden lg:inline">TERM: WS-PRIN-04</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-2 text-[10px] text-slate-400 font-mono">
            <span>SWITCH:</span>
            <span className="text-emerald-400 font-semibold">NPSB ● ONLINE</span>
            <span className="text-emerald-400 font-semibold">VISA ● CONNECTED</span>
          </span>
          <span className="px-1.5 py-0.2 rounded bg-slate-800 text-[9px] text-slate-300 font-mono">
            PCI-DSS CERTIFIED
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          
          {/* Brand Identity with Authentic Southeast Bank Logo */}
          <div className="flex items-center gap-3">
            <img 
              src={logoImg} 
              alt="Southeast Bank PLC" 
              className="h-8 w-8 object-contain rounded-md"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/southeast-bank-logo.png';
              }}
            />
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-sm sm:text-base text-slate-900 tracking-tight">
                Southeast Bank PLC
              </span>
              <span className="text-xs text-slate-400 font-normal hidden sm:inline">
                / {isCustomer ? 'Retail Cardholder Banking' : t.cardOps}
              </span>
            </div>
          </div>

          {/* User & Settings Toolbar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switch */}
            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 px-2 py-1 rounded hover:bg-slate-100 transition"
              title="Toggle language"
            >
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>

            {/* Notification Bell (Staff only) */}
            {!isCustomer && (
              <div 
                className="relative p-1.5 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                title={`${pendingCount} requests requiring authorization`}
              >
                <Bell className="w-4 h-4" />
                {pendingCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
                )}
              </div>
            )}

            <div className="h-4 w-px bg-slate-200" />

            {/* User Profile Pill - Strict Identity (No mid-session account switching!) */}
            <div className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">
              <div className="w-6 h-6 rounded-full bg-[#006747] text-white font-semibold text-[11px] flex items-center justify-center">
                {currentUser.name.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <span className="text-xs font-semibold text-slate-900 block leading-tight">
                  {currentUser.name}
                </span>
                <span className="text-[10px] text-slate-500 block leading-tight">
                  {isCustomer ? 'Retail Cardholder' : (currentUser.designation || currentUser.role.replace('_', ' '))}
                </span>
              </div>
            </div>

            {/* Sign Out Action Button */}
            <button
              onClick={logout}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 px-2 py-1 rounded hover:bg-rose-50 transition"
              title="Sign out of banking session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>

            {/* Reset Seed Button (Staff only) */}
            {!isCustomer && (
              <button
                onClick={() => {
                  if (confirm('Reset to standard Southeast Bank demo records?')) {
                    resetToFactory();
                  }
                }}
                className="text-[11px] text-slate-400 hover:text-slate-600 p-1.5 rounded hover:bg-slate-100 transition hidden lg:inline-flex items-center gap-1"
                title="Reset sample database"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};
