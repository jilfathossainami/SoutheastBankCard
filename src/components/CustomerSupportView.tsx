import React from 'react';
import { useApp } from '../context/AppContext';
import { StorageService } from '../services/storageService';
import { 
  PhoneCall, 
  ShieldAlert, 
  AlertTriangle, 
  Lock, 
  HelpCircle, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export const CustomerSupportView: React.FC = () => {
  const { currentUser, cards, refreshData, showToast } = useApp();

  const customerId = currentUser.customerId || 'CUST-001';
  const myCards = cards.filter(c => c.customerId === customerId);

  const handleEmergencyFreezeAll = () => {
    if (!confirm('Emergency Freeze: This will temporarily block all your active cards. Continue?')) return;
    myCards.forEach(c => {
      if (c.status === 'ACTIVATED') {
        StorageService.changeCardStatus(
          c.id,
          'BLOCKED',
          'CUSTOMER_REQUEST',
          'Emergency total freeze triggered by customer',
          currentUser
        );
      }
    });
    refreshData();
    showToast('error', 'All Cards Frozen', 'All cards have been blocked for security.');
  };

  return (
    <div className="space-y-4">
      
      {/* Title */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
          Help & Card Security Center
        </h1>
        <p className="text-xs text-slate-500">
          24/7 dedicated cardholder support, emergency card suspension, and Bangladesh Bank regulatory guidelines.
        </p>
      </div>

      {/* Emergency Contact & Quick Actions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Call Center Card */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold text-xs text-slate-900 block">
                24/7 Card Operations Call Center
              </span>
              <span className="text-[11px] text-slate-400">Head Office, Dilkusha, Dhaka</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Short Code (Local):</span>
              <span className="font-mono font-bold text-slate-900 text-sm">16206</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">International / Landline:</span>
              <span className="font-mono font-medium text-slate-800">+880 2-9556000</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Email:</span>
              <span className="font-mono text-slate-700">cards@southeastbank.com.bd</span>
            </div>
          </div>
        </div>

        {/* Emergency Card Freeze Action */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center gap-2 text-rose-700 font-semibold text-xs mb-1">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Emergency Fraud Protection</span>
            </div>
            <p className="text-xs text-slate-600">
              Suspect unauthorized transactions or stolen credentials? Immediately freeze all card operations with one click.
            </p>
          </div>

          <button
            onClick={handleEmergencyFreezeAll}
            className="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs transition flex items-center justify-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Emergency Freeze All Cards</span>
          </button>
        </div>

      </div>

      {/* Frequently Asked Security Questions */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3 text-xs">
        <span className="font-semibold text-slate-900 block">
          Cardholder Security & Usage FAQ
        </span>

        <div className="divide-y divide-slate-100">
          <div className="py-2.5 space-y-1">
            <p className="font-medium text-slate-800">
              How do I activate or change my Green PIN?
            </p>
            <p className="text-slate-500 text-[11px]">
              You can set or reset your 4-digit card PIN at any Southeast Bank ATM nationwide, or request a Green-PIN dispatch through our Call Center (16206) or the Service Requisitions tab.
            </p>
          </div>

          <div className="py-2.5 space-y-1">
            <p className="font-medium text-slate-800">
              How do I enable Dual-Currency for overseas travel?
            </p>
            <p className="text-slate-500 text-[11px]">
              Per Bangladesh Bank regulations, present your valid passport and travel quota at your Southeast Bank branch for annual quota endorsement. Once endorsed, toggle "International / USD Roaming" on in your card limits.
            </p>
          </div>

          <div className="py-2.5 space-y-1">
            <p className="font-medium text-slate-800">
              What are the daily cash withdrawal limits?
            </p>
            <p className="text-slate-500 text-[11px]">
              Debit cards allow up to BDT 100,000 daily at Southeast Bank ATMs (maximum BDT 20,000 per transaction). Credit cards allow cash advance up to 50% of your sanctioned credit limit.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
