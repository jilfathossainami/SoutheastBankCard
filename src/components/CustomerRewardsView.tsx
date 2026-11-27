import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Gift, 
  Plane, 
  Sparkles, 
  CheckCircle2, 
  QrCode, 
  X,
  CreditCard,
  ShoppingBag,
  Utensils
} from 'lucide-react';

export const CustomerRewardsView: React.FC = () => {
  const { currentUser, cards } = useApp();
  const [showQrPass, setShowQrPass] = useState(false);

  const customerId = currentUser.customerId || 'CUST-001';
  const myCards = cards.filter(c => c.customerId === customerId);
  const primaryCard = myCards[0];

  const offers = [
    {
      merchant: 'Balaka Executive Lounge',
      location: 'Hazrat Shahjalal International Airport, Dhaka',
      offer: 'Complimentary International Lounge Access + Dining',
      validity: 'Valid until 31 Dec 2026',
      icon: Plane,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      merchant: 'Shwapno Superstores',
      location: 'All Outlets & Online',
      offer: '10% Cashback on Grocery purchases above BDT 3,000',
      validity: 'Every Friday & Saturday',
      icon: ShoppingBag,
      color: 'bg-emerald-50 text-emerald-700',
    },
    {
      merchant: 'Agoda Global Hotel Bookings',
      location: 'Worldwide Dual-Currency',
      offer: '12% Instant Hotel Discount with Southeast Bank Mastercard',
      validity: 'Promo Code: SEBMASTER12',
      icon: Sparkles,
      color: 'bg-purple-50 text-purple-700',
    },
    {
      merchant: 'Radisson Blu Water Garden',
      location: 'Airport Road, Dhaka',
      offer: 'Buy 1 Get 1 Buffet Dinner for Platinum & World Cardholders',
      validity: 'Year-round privilege',
      icon: Utensils,
      color: 'bg-amber-50 text-amber-700',
    },
  ];

  return (
    <div className="space-y-4">
      
      {/* Title */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
          Rewards & Airport Lounge Privileges
        </h1>
        <p className="text-xs text-slate-500">
          Exclusive cardholder perks, Balaka VIP lounge access, and merchant cashback rewards.
        </p>
      </div>

      {/* Rewards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        
        {/* Points Balance */}
        <div className="p-4 rounded-xl bg-white border border-slate-200">
          <span className="text-[11px] text-slate-500 font-medium block">Reward Points Balance</span>
          <span className="text-2xl font-bold font-mono text-slate-900 mt-1 block">
            14,250 <span className="text-xs text-slate-400 font-sans font-normal">pts</span>
          </span>
          <span className="text-[11px] text-emerald-700 font-medium mt-1 block">
            ≈ BDT 2,850 Cash Value
          </span>
        </div>

        {/* Airport Lounge Passes */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Balaka Lounge Access</span>
              <Plane className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <span className="text-2xl font-bold font-mono text-slate-900 block">
              4 <span className="text-xs text-slate-400 font-sans font-normal">Visits Left</span>
            </span>
            <span className="text-[10px] text-slate-400">Hazrat Shahjalal Int'l Airport</span>
          </div>

          <button
            onClick={() => setShowQrPass(true)}
            className="mt-3 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
          >
            <QrCode className="w-3.5 h-3.5 text-slate-600" />
            <span>Digital Lounge Pass</span>
          </button>
        </div>

        {/* Card Tier Privilege */}
        <div className="p-4 rounded-xl bg-white border border-slate-200">
          <span className="text-[11px] text-slate-500 font-medium block">Active Tier Status</span>
          <span className="text-lg font-bold text-slate-900 mt-1 block">
            {primaryCard ? `${primaryCard.type} ${primaryCard.product}` : 'Visa Platinum'}
          </span>
          <span className="text-[10px] text-slate-400">
            Priority Banking Customer • Concierge Support
          </span>
        </div>

      </div>

      {/* Featured Partner Offers */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
        <span className="font-semibold text-xs text-slate-900 block">
          Current Partner Discounts & Privileges
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {offers.map((offer, idx) => {
            const Icon = offer.icon;
            return (
              <div key={idx} className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-md ${offer.color}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-slate-900">{offer.merchant}</span>
                  </div>
                </div>

                <p className="font-medium text-slate-800 text-[11px]">{offer.offer}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>{offer.location}</span>
                  <span className="text-slate-500 font-medium">{offer.validity}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Digital Lounge QR Modal */}
      {showQrPass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 border border-slate-200 shadow-xl space-y-4 text-center">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="font-semibold text-xs text-slate-900">Digital Lounge Entry Pass</span>
              <button onClick={() => setShowQrPass(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-2 space-y-3">
              <div className="w-40 h-40 mx-auto bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center p-3">
                {/* Simulated QR matrix */}
                <div className="grid grid-cols-6 gap-1 w-full h-full p-2 bg-white rounded">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`rounded-xs ${
                        (i % 2 === 0 || i % 5 === 0 || i < 6 || i > 30) ? 'bg-slate-900' : 'bg-slate-100'
                      }`} 
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                <p className="text-[11px] text-slate-500 font-mono">
                  Card: {primaryCard?.cardNoMasked || '4532 •••• •••• 8821'}
                </p>
                <p className="text-[10px] text-emerald-700 font-semibold mt-1">
                  ✓ Valid for Balaka Executive Lounge Access (1 Guest permitted)
                </p>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 border-t border-slate-100 pt-2">
              Present this QR screen along with your boarding pass at the lounge reception desk.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
