import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StorageService } from '../services/storageService';
import { CardSecurityControls } from '../types';
import { VisualCard } from './VisualCard';
import { 
  CreditCard, 
  Lock, 
  Unlock, 
  AlertTriangle, 
  Save
} from 'lucide-react';

export const CustomerPortal: React.FC = () => {
  const { cards, currentUser, refreshData, showToast } = useApp();

  const customerId = currentUser.customerId || 'CUST-001';
  const myCards = cards.filter(c => c.customerId === customerId);

  const [selectedCardId, setSelectedCardId] = useState<string>(myCards[0]?.id || '');
  const selectedCard = myCards.find(c => c.id === selectedCardId) || myCards[0];

  const [controls, setControls] = useState<CardSecurityControls>(
    selectedCard?.controls || {
      eCommerceEnabled: true,
      internationalEnabled: false,
      contactlessEnabled: true,
      atmDailyLimit: 50000,
      posDailyLimit: 200000,
      ecommerceDailyLimit: 50000,
    }
  );

  React.useEffect(() => {
    if (selectedCard?.controls) {
      setControls(selectedCard.controls);
    }
  }, [selectedCardId]);

  if (!selectedCard) {
    return (
      <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
        <CreditCard className="w-10 h-10 text-slate-300 mx-auto mb-2" />
        <p className="text-xs text-slate-500">No cards registered under your customer profile.</p>
      </div>
    );
  }

  // Freeze/Unfreeze
  const handleToggleFreeze = () => {
    if (selectedCard.status === 'ACTIVATED') {
      if (!confirm('Temporarily freeze this card? Transactions will be blocked until unfrozen.')) return;
      StorageService.changeCardStatus(
        selectedCard.id,
        'BLOCKED',
        'CUSTOMER_REQUEST',
        'Cardholder temporary freeze via portal',
        currentUser
      );
      showToast('warning', 'Card Frozen', 'Transactions temporarily disabled.');
      refreshData();
    } else if (selectedCard.status === 'BLOCKED') {
      StorageService.changeCardStatus(
        selectedCard.id,
        'ACTIVATED',
        'CUSTOMER_REQUEST',
        'Cardholder self-service unfreeze',
        currentUser
      );
      showToast('success', 'Card Active', 'Your card is active.');
      refreshData();
    }
  };

  // Report Lost
  const handleReportLost = () => {
    const details = prompt('Briefly describe what happened:');
    if (details === null) return;

    StorageService.changeCardStatus(
      selectedCard.id,
      'BLOCKED',
      'LOST',
      `CUSTOMER REPORT: ${details || 'Card reported lost/stolen by cardholder'}`,
      currentUser
    );

    StorageService.createRequest(
      selectedCard.id,
      selectedCard.customerId,
      'CARD_REPLACEMENT',
      {
        reason: `Reported lost/stolen: ${details || 'Card lost'}`,
        newProduct: selectedCard.product,
      },
      currentUser
    );

    showToast('error', 'Card Blocked', 'Card blocked immediately. Replacement dispatched to branch.');
    refreshData();
  };

  const handleSaveLimits = () => {
    StorageService.updateCardControls(selectedCard.id, controls, currentUser);
    showToast('success', 'Limits Saved', 'Daily limits updated.');
    refreshData();
  };

  const transactions = StorageService.getTransactionsByCardId(selectedCard.id);

  return (
    <div className="space-y-5">
      
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs text-slate-400 font-medium block">Priority Retail Banking</span>
          <h1 className="text-base sm:text-lg font-semibold text-slate-900">
            Welcome back, {currentUser.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your Southeast Bank cards, spending limits, and security settings.
          </p>
        </div>

        <button
          onClick={handleReportLost}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-medium transition self-start sm:self-auto"
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Report Lost / Stolen</span>
        </button>
      </div>

      {/* Card Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {myCards.map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedCardId(c.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs transition whitespace-nowrap ${
              selectedCard.id === c.id
                ? 'bg-slate-900 text-white border-slate-900 font-medium'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${c.status === 'ACTIVATED' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            <span className="font-mono">{c.cardNoMasked}</span>
            <span className="opacity-70 text-[10px]">({c.type} {c.category})</span>
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: Card & Quick State */}
        <div className="lg:col-span-5 space-y-3 flex flex-col items-center">
          <VisualCard card={selectedCard} />

          {/* Freeze / Status Panel */}
          <div className="w-full p-4 rounded-xl bg-white border border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-slate-900 block">
                  {selectedCard.status === 'ACTIVATED' ? 'Card is Active' : 'Card is Frozen'}
                </span>
                <span className="text-[11px] text-slate-400">
                  {selectedCard.status === 'ACTIVATED' ? 'Available for all transactions' : 'Transactions currently blocked'}
                </span>
              </div>

              <button
                onClick={handleToggleFreeze}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  selectedCard.status === 'ACTIVATED'
                    ? 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                    : 'bg-[#006747] text-white hover:bg-[#005238]'
                }`}
              >
                {selectedCard.status === 'ACTIVATED' ? 'Freeze Card' : 'Unfreeze'}
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-slate-500">Available Limit</span>
              <span className="font-mono font-semibold text-slate-900">
                {selectedCard.currency === 'USD' ? '$' : 'BDT '}
                {(selectedCard.availableBalance ?? selectedCard.creditLimit ?? 0).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Limits & Recent Transactions */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Daily Limits Controls */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Daily Channel Spending Limits</span>
              <button
                onClick={handleSaveLimits}
                className="px-3 py-1 rounded-lg bg-[#006747] text-white text-xs font-medium hover:bg-[#005238] transition"
              >
                Save Limits
              </button>
            </div>

            {/* Feature switches */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <label className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between cursor-pointer">
                <span className="text-slate-700 font-medium">Online</span>
                <input
                  type="checkbox"
                  checked={controls.eCommerceEnabled}
                  onChange={(e) => setControls({ ...controls, eCommerceEnabled: e.target.checked })}
                  className="accent-[#006747]"
                />
              </label>

              <label className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between cursor-pointer">
                <span className="text-slate-700 font-medium">USD / Roaming</span>
                <input
                  type="checkbox"
                  checked={controls.internationalEnabled}
                  onChange={(e) => setControls({ ...controls, internationalEnabled: e.target.checked })}
                  className="accent-[#006747]"
                />
              </label>

              <label className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between cursor-pointer">
                <span className="text-slate-700 font-medium">Tap to Pay</span>
                <input
                  type="checkbox"
                  checked={controls.contactlessEnabled}
                  onChange={(e) => setControls({ ...controls, contactlessEnabled: e.target.checked })}
                  className="accent-[#006747]"
                />
              </label>
            </div>

            {/* Sliders */}
            <div className="space-y-2 pt-1">
              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>ATM Cash Limit</span>
                  <span className="font-mono font-medium text-slate-900">BDT {controls.atmDailyLimit.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={200000}
                  step={5000}
                  value={controls.atmDailyLimit}
                  onChange={(e) => setControls({ ...controls, atmDailyLimit: Number(e.target.value) })}
                  className="w-full accent-[#006747]"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>POS Merchant Limit</span>
                  <span className="font-mono font-medium text-slate-900">BDT {controls.posDailyLimit.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={500000}
                  step={10000}
                  value={controls.posDailyLimit}
                  onChange={(e) => setControls({ ...controls, posDailyLimit: Number(e.target.value) })}
                  className="w-full accent-[#006747]"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>E-Commerce Limit</span>
                  <span className="font-mono font-medium text-slate-900">BDT {controls.ecommerceDailyLimit.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={300000}
                  step={10000}
                  value={controls.ecommerceDailyLimit}
                  onChange={(e) => setControls({ ...controls, ecommerceDailyLimit: Number(e.target.value) })}
                  className="w-full accent-[#006747]"
                />
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5 text-xs">
            <span className="font-semibold text-slate-900 block">Recent Transactions</span>
            {transactions.length === 0 ? (
              <p className="text-slate-400 py-4 text-center">No recent activity.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {transactions.map(t => (
                  <div key={t.id} className="py-2 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-800">{t.merchantName}</p>
                      <p className="text-[10px] text-slate-400">{new Date(t.timestamp).toLocaleDateString()} • {t.category}</p>
                    </div>
                    <span className="font-mono font-medium text-slate-900">
                      {t.currency} {t.amount.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
