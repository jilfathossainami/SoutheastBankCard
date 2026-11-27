import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  CreditCard, 
  CheckSquare, 
  History, 
  Plus,
  Receipt,
  Gift,
  HelpCircle,
  Building2,
  FileText,
  Archive,
  AlertOctagon
} from 'lucide-react';

interface SidebarProps {
  onOpenNewCardModal: () => void;
  onOpenNewRequestModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenNewCardModal, onOpenNewRequestModal }) => {
  const { 
    activeTab, 
    setActiveTab, 
    t, 
    currentUser, 
    cards, 
    requests,
    vaultItems,
    disputes
  } = useApp();

  const isCustomer = currentUser.role === 'CUSTOMER';
  const isMaker = currentUser.role === 'OFFICER_MAKER';
  const isChecker = currentUser.role === 'OFFICER_CHECKER';
  const isAdmin = currentUser.role === 'ADMIN';

  const pendingCount = requests.filter(r => r.status === 'PENDING').length;

  // --- Customer Navigation Items ---
  const customerNavItems = [
    {
      id: 'my-cards',
      label: 'My Cards & Limits',
      icon: CreditCard,
      badge: null,
    },
    {
      id: 'customer-transactions',
      label: 'Transactions & Statement',
      icon: Receipt,
      badge: null,
    },
    {
      id: 'customer-requests',
      label: 'Service Requisitions',
      icon: FileText,
      badge: null,
    },
    {
      id: 'customer-rewards',
      label: 'Rewards & Lounge Access',
      icon: Gift,
      badge: '4 Passes',
      badgeColor: 'bg-emerald-50 text-emerald-700',
    },
    {
      id: 'customer-support',
      label: 'Help & Card Security',
      icon: HelpCircle,
      badge: null,
    },
  ];

  // --- Bank Staff Navigation Items ---
  const staffNavItems = [
    {
      id: 'dashboard',
      label: t.dashboard,
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'cards',
      label: t.cardManagement,
      icon: CreditCard,
      badge: cards.length,
    },
    {
      id: 'vault-inventory',
      label: t.vaultInventory || 'Vault & Box Tracking',
      icon: Archive,
      badge: vaultItems.filter(v => v.status === 'IN_VAULT').length || null,
      badgeColor: 'bg-amber-100 text-amber-800 font-semibold',
    },
    {
      id: 'disputes',
      label: t.disputesDesk || 'Disputes & Chargebacks',
      icon: AlertOctagon,
      badge: disputes.filter(d => d.status === 'CLAIM_FILED' || d.status === 'UNDER_INVESTIGATION').length || null,
      badgeColor: 'bg-purple-100 text-purple-800 font-semibold',
    },
    {
      id: 'maker-checker',
      label: isChecker ? 'Pending Approvals' : isMaker ? 'My Requisitions' : 'Dual-Control Approvals',
      icon: CheckSquare,
      badge: pendingCount > 0 ? pendingCount : null,
      badgeColor: 'bg-rose-100 text-rose-700 font-semibold',
    },
    {
      id: 'audit',
      label: t.auditTrail,
      icon: History,
      badge: null,
    },
    {
      id: 'branches-users',
      label: 'Branches & Officers',
      icon: Building2,
      badge: null,
    },
  ];

  const currentNav = isCustomer ? customerNavItems : staffNavItems;

  return (
    <aside className="w-56 flex-shrink-0 flex flex-col justify-between p-3.5 bg-white border-r border-slate-200">
      
      <div className="space-y-4">
        
        {/* Quick Action Button */}
        {!isCustomer ? (
          <button
            onClick={onOpenNewCardModal}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#006747] hover:bg-[#005238] text-white font-medium text-xs transition shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.issueNewCard}</span>
          </button>
        ) : (
          <button
            onClick={onOpenNewRequestModal}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#006747] hover:bg-[#005238] text-white font-medium text-xs transition shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Service Request</span>
          </button>
        )}

        {/* Navigation Items */}
        <nav className="space-y-0.5">
          {currentNav.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition ${
                  isActive
                    ? 'bg-slate-100 text-slate-900 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#006747]' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge !== null && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                      item.badgeColor || 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-400">
        <p className="font-semibold text-slate-800 truncate">
          {currentUser.name}
        </p>
        <p className="truncate text-slate-500">
          {isCustomer ? 'Priority Retail Banking' : currentUser.designation || currentUser.role}
        </p>
        <div className="pt-1 flex items-center gap-1.5 text-[10px] text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>{isCustomer ? 'Card Security Enforced' : 'CBS Switch Online'}</span>
        </div>
      </div>

    </aside>
  );
};
