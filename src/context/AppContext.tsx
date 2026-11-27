import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Card, 
  CardRequest, 
  CardStatusHistory, 
  User, 
  Customer, 
  Account, 
  Branch, 
  VaultInventoryItem,
  CardDispute,
  BatchConsignment,
  DisputeStatus,
  StatusChangeReasonCode
} from '../types';
import { StorageService } from '../services/storageService';
import { Language, translations } from '../i18n/translations';

export type AppTab = 
  | 'dashboard' 
  | 'cards' 
  | 'vault-inventory'
  | 'disputes'
  | 'maker-checker' 
  | 'audit' 
  | 'branches-users'
  | 'my-cards' 
  | 'customer-transactions' 
  | 'customer-requests' 
  | 'customer-rewards' 
  | 'customer-support';

interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // Data
  cards: Card[];
  requests: CardRequest[];
  auditLogs: CardStatusHistory[];
  customers: Customer[];
  accounts: Account[];
  branches: Branch[];
  users: User[];
  currentUser: User;
  vaultItems: VaultInventoryItem[];
  disputes: CardDispute[];
  consignments: BatchConsignment[];
  
  // Authentication
  isAuthenticated: boolean;
  login: (loginId: string, pass: string) => { success: boolean; message: string };
  loginAsUser: (userId: string) => void;
  logout: () => void;

  // Vault Actions
  deliverVaultItem: (itemId: string, verificationMethod: 'SELF_NID' | 'SELF_BIOMETRIC' | 'NOMINEE_AUTH_LETTER', notes: string) => { success: boolean; message: string };
  addVaultItem: (item: VaultInventoryItem) => void;
  acknowledgeConsignment: (consignmentId: string) => boolean;

  // Real Banking Operations: PIN & Emergency Hotlisting
  resetPinCounter: (cardId: string) => boolean;
  generateGreenPin: (cardId: string) => string;
  hotlistCardWithIncident: (cardId: string, reason: StatusChangeReasonCode, policeGdNo: string, caseNo: string, notes: string) => boolean;
  
  // Disputes
  createDispute: (data: Omit<CardDispute, 'id' | 'filedAt' | 'handledByOfficerName'>) => CardDispute;
  updateDisputeStatus: (disputeId: string, newStatus: DisputeStatus, notes?: string, provCredit?: number) => boolean;
  
  // UI States
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations['en'];
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  
  // Actions
  setCurrentUserById: (userId: string) => void;
  refreshData: () => void;
  resetToFactory: () => void;
  showToast: (type: ToastNotification['type'], title: string, message: string) => void;
  toasts: ToastNotification[];
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [requests, setRequests] = useState<CardRequest[]>([]);
  const [auditLogs, setAuditLogs] = useState<CardStatusHistory[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [vaultItems, setVaultItems] = useState<VaultInventoryItem[]>([]);
  const [disputes, setDisputes] = useState<CardDispute[]>([]);
  const [consignments, setConsignments] = useState<BatchConsignment[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    StorageService.init();
    const session = StorageService.getAuthSession();
    return session.authenticated;
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    StorageService.init();
    const session = StorageService.getAuthSession();
    if (session.authenticated && session.user) {
      return session.user;
    }
    const users = StorageService.getUsers();
    return users[0] || {
      id: 'USR-ADMIN',
      name: 'Kazi Nazrul Islam',
      username: 'admin',
      email: 'kazi.nazrul@southeastbank.com.bd',
      role: 'ADMIN',
      designation: 'Senior Vice President & Head of Card Division',
      branchId: 'BR-001',
    };
  });

  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<AppTab>(() => {
    return currentUser.role === 'CUSTOMER' ? 'my-cards' : 'dashboard';
  });
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const refreshData = () => {
    StorageService.init();
    setCards(StorageService.getCards());
    setRequests(StorageService.getRequests());
    setAuditLogs(StorageService.getAuditLogs());
    setCustomers(StorageService.getCustomers());
    setAccounts(StorageService.getAccounts());
    setBranches(StorageService.getBranches());
    setVaultItems(StorageService.getVaultInventory());
    setDisputes(StorageService.getDisputes());
    setConsignments(StorageService.getConsignments());
    const loadedUsers = StorageService.getUsers();
    setUsers(loadedUsers);

    const session = StorageService.getAuthSession();
    if (session.authenticated && session.user) {
      setIsAuthenticated(true);
      setCurrentUser(session.user);
    } else {
      const currentUserId = StorageService.getCurrentUserId();
      const active = loadedUsers.find(u => u.id === currentUserId) || loadedUsers[0];
      if (active) setCurrentUser(active);
    }
  };

  const login = (loginId: string, pass: string): { success: boolean; message: string } => {
    const res = StorageService.authenticate(loginId, pass);
    if (res.success && res.user) {
      setIsAuthenticated(true);
      setCurrentUser(res.user);
      if (res.user.role === 'CUSTOMER') {
        setActiveTab('my-cards');
      } else {
        setActiveTab('dashboard');
      }
      showToast('success', 'Authentication Successful', `Signed in as ${res.user.name} (${res.user.role.replace('_', ' ')})`);
      return { success: true, message: res.message };
    } else {
      showToast('error', 'Authentication Failed', res.message);
      return { success: false, message: res.message };
    }
  };

  const loginAsUser = (userId: string) => {
    const res = StorageService.authenticateByUserId(userId);
    if (res.success && res.user) {
      setIsAuthenticated(true);
      setCurrentUser(res.user);
      if (res.user.role === 'CUSTOMER') {
        setActiveTab('my-cards');
      } else {
        setActiveTab('dashboard');
      }
      showToast('info', 'Switched User', `Signed in as ${res.user.name} (${res.user.role.replace('_', ' ')})`);
    } else {
      showToast('error', 'Sign In Failed', res.message);
    }
  };

  const logout = () => {
    StorageService.logout();
    setIsAuthenticated(false);
    showToast('info', 'Signed Out', 'Your Southeast Bank CBS session has ended.');
  };

  const deliverVaultItem = (
    itemId: string,
    verificationMethod: 'SELF_NID' | 'SELF_BIOMETRIC' | 'NOMINEE_AUTH_LETTER',
    notes: string
  ): { success: boolean; message: string } => {
    const res = StorageService.deliverVaultItem(itemId, verificationMethod, notes, currentUser);
    if (res.success) {
      refreshData();
      showToast('success', 'Handover Recorded', res.message);
    } else {
      showToast('error', 'Delivery Failed', res.message);
    }
    return res;
  };

  const addVaultItem = (item: VaultInventoryItem) => {
    StorageService.addVaultItem(item, currentUser);
    refreshData();
    showToast('success', 'Placed in Vault', `${item.itemType} safely filed in ${item.location.boxNo} (${item.location.slotOrEnvelopeNo})`);
  };

  const acknowledgeConsignment = (consignmentId: string): boolean => {
    const success = StorageService.acknowledgeConsignment(consignmentId, currentUser.name, currentUser.id);
    if (success) {
      refreshData();
      showToast('success', 'Consignment Acknowledged', `Inward batch ${consignmentId} received & verified in vault.`);
    }
    return success;
  };

  const resetPinCounter = (cardId: string): boolean => {
    const success = StorageService.resetPinCounter(cardId, currentUser);
    if (success) {
      refreshData();
      showToast('success', 'PIN Counter Reset', 'ATM PIN retry counter reset to 0. Card unlocked.');
    }
    return success;
  };

  const generateGreenPin = (cardId: string): string => {
    const token = StorageService.generateGreenPin(cardId, currentUser);
    if (token) {
      refreshData();
      showToast('success', 'Green PIN Dispatched', `6-Digit Token ${token} sent to registered customer mobile.`);
    }
    return token;
  };

  const hotlistCardWithIncident = (
    cardId: string, 
    reason: StatusChangeReasonCode, 
    policeGdNo: string, 
    caseNo: string, 
    notes: string
  ): boolean => {
    const success = StorageService.hotlistCardWithIncident(cardId, reason, policeGdNo, caseNo, notes, currentUser);
    if (success) {
      refreshData();
      showToast('warning', 'Card Emergency Hotlisted', `Card blocked across Visa/Mastercard/NPSB switches. Case Ref: ${caseNo || 'INC-LOG'}`);
    }
    return success;
  };

  const createDispute = (data: Omit<CardDispute, 'id' | 'filedAt' | 'handledByOfficerName'>): CardDispute => {
    const res = StorageService.createDispute(data, currentUser.name);
    refreshData();
    showToast('success', 'Dispute Ticket Logged', `Claim ${res.id} registered for BDT ${res.claimedAmount.toLocaleString()}`);
    return res;
  };

  const updateDisputeStatus = (
    disputeId: string, 
    newStatus: DisputeStatus, 
    notes?: string, 
    provCredit?: number
  ): boolean => {
    const success = StorageService.updateDisputeStatus(disputeId, newStatus, notes, provCredit);
    if (success) {
      refreshData();
      showToast('info', 'Dispute Status Updated', `Claim ${disputeId} transitioned to ${newStatus}`);
    }
    return success;
  };

  useEffect(() => {
    // Force remove any dark class from documentElement
    document.documentElement.classList.remove('dark');
    refreshData();
  }, []);

  const setCurrentUserById = (userId: string) => {
    StorageService.setCurrentUserId(userId);
    const user = users.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      if (user.role === 'CUSTOMER') {
        setActiveTab('my-cards');
      } else if (['my-cards', 'customer-transactions', 'customer-requests', 'customer-rewards', 'customer-support'].includes(activeTab)) {
        setActiveTab('dashboard');
      }
      showToast('info', 'User Switched', `Now acting as ${user.name} (${user.designation})`);
    }
  };

  const resetToFactory = () => {
    StorageService.resetToSeed();
    refreshData();
    showToast('success', 'Reset Completed', 'All card and audit records restored to Southeast Bank factory demo state.');
  };

  const showToast = (type: ToastNotification['type'], title: string, message: string) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const t = translations[lang];

  return (
    <AppContext.Provider
      value={{
        cards,
        requests,
        auditLogs,
        customers,
        accounts,
        branches,
        users,
        currentUser,
        vaultItems,
        disputes,
        consignments,
        isAuthenticated,
        login,
        loginAsUser,
        logout,
        deliverVaultItem,
        addVaultItem,
        acknowledgeConsignment,
        resetPinCounter,
        generateGreenPin,
        hotlistCardWithIncident,
        createDispute,
        updateDisputeStatus,
        lang,
        setLang,
        t,
        activeTab,
        setActiveTab,
        setCurrentUserById,
        refreshData,
        resetToFactory,
        showToast,
        toasts,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
