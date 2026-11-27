export type Language = 'en' | 'bn';

export const translations = {
  en: {
    // Brand & App
    bankName: 'Southeast Bank PLC',
    bankTagline: 'A Bank with Vision',
    systemTitle: 'Card Service Management System',
    cardOps: 'Card Operations Center',
    
    // Nav
    dashboard: 'Dashboard',
    cardManagement: 'Card Management',
    vaultInventory: 'Vault & Box Inventory',
    disputesDesk: 'Disputes & Chargebacks',
    makerChecker: 'Maker-Checker Queue',
    auditTrail: 'Audit Trail',
    customerPortal: 'Customer Portal',
    issueNewCard: 'Issue New Card',
    
    // User Roles
    admin: 'Administrator',
    officerMaker: 'Card Officer (Maker)',
    officerChecker: 'Authorizing Officer (Checker)',
    customerRole: 'Retail Customer',
    switchRole: 'Switch Role',
    
    // Stats & KPI
    totalCards: 'Total Cards',
    activeCards: 'Active Cards',
    blockedCards: 'Blocked Cards',
    pendingApproval: 'Pending Approvals',
    expiringSoon: 'Expiring in 30 Days',
    recentActivity: 'Recent Lifecycle Events',
    
    // Statuses
    PENDING: 'Pending',
    ACTIVATED: 'Activated',
    BLOCKED: 'Blocked',
    EXPIRED: 'Expired',
    CANCELLED: 'Cancelled',
    REPLACED: 'Replaced',
    
    // Card Types & Categories
    VISA: 'Visa',
    MASTERCARD: 'Mastercard',
    NEXUS: 'Nexus',
    DEBIT: 'Debit Card',
    CREDIT: 'Credit Card',
    PREPAID: 'Prepaid Card',
    CLASSIC: 'Classic',
    GOLD: 'Gold',
    PLATINUM: 'Platinum',
    TITANIUM: 'Titanium',
    WORLD: 'World',
    
    // Table / Card Details
    cardNumber: 'Card Number',
    cardholder: 'Cardholder Name',
    accountNo: 'Account Number',
    cardType: 'Card Type',
    productTier: 'Product Tier',
    status: 'Status',
    issueDate: 'Issue Date',
    expiryDate: 'Expiry Date',
    branch: 'Branch',
    balanceLimit: 'Balance / Limit',
    actions: 'Actions',
    viewDetails: 'View Details',
    changeStatus: 'Change Status',
    
    // Filters & Search
    searchPlaceholder: 'Search by name, last 4 digits, account, phone or NID...',
    filterByStatus: 'Filter by Status',
    filterByType: 'Filter by Card Network',
    filterByProduct: 'Filter by Tier',
    filterByBranch: 'Filter by Branch',
    allStatuses: 'All Statuses',
    allTypes: 'All Networks',
    allProducts: 'All Tiers',
    allBranches: 'All Branches',
    quickExpiring30: 'Expiring within 30 Days',
    clearFilters: 'Clear Filters',
    exportCSV: 'Export CSV',
    printReport: 'Print Report',
    showingResults: 'Showing',
    of: 'of',
    records: 'records',
    
    // State machine modal
    statusTransitionTitle: 'Card Status Lifecycle Transition',
    currentStatus: 'Current Status',
    selectNewStatus: 'Target Status',
    allowedTransitions: 'Allowed transitions strictly enforced by bank security policy.',
    reasonRequired: 'Reason Code (Mandatory)',
    reasonDescription: 'Officer Remarks / Justification',
    confirmStatusChange: 'Apply Status Transition',
    cancel: 'Cancel',
    noTransitionsAvailable: 'No transitions allowed from this terminal state.',
    
    // Tabs
    tabOverview: 'Overview',
    tabTransactions: 'Transactions',
    tabLimits: 'Limits & Security',
    tabAuditLog: 'Activity & Audit Log',
    
    // Limits
    atmDailyLimit: 'ATM Daily Limit',
    posDailyLimit: 'POS Daily Limit',
    ecommerceDailyLimit: 'E-Commerce Limit',
    ecommerceToggle: 'E-Commerce (Online Purchases)',
    internationalToggle: 'International / Dual-Currency Roaming',
    contactlessToggle: 'Contactless (NFC / Tap-to-Pay)',
    saveLimits: 'Save Security Controls',
    
    // Maker-Checker
    makerCheckerTitle: 'Dual-Control Maker-Checker Authorizations',
    makerCheckerDesc: 'All sensitive card requests initiated by a Maker officer require independent verification and approval by a designated Checker officer before taking effect.',
    requestType: 'Request Type',
    requestedBy: 'Initiated By',
    requestDate: 'Date & Time',
    makerRemarks: 'Maker Remarks',
    checkerAction: 'Checker Action',
    approve: 'Approve Request',
    reject: 'Reject Request',
    selfApprovalWarning: 'Maker cannot approve their own submission! Log in as Checker to authorize.',
    noPendingRequests: 'No pending requests in the authorization queue.',
    newServiceRequest: 'New Service Request',
    
    // Security & Compliance
    pciNotice: 'PCI-DSS Level 1 Compliant: Primary Account Numbers (PAN) are masked. CVV codes are never stored.',
    simulationNotice: 'Demonstration System: All records are simulated for Southeast Bank card operations training.',
    resetSeed: 'Reset Factory Demo Data',
  },
  bn: {
    // Brand & App
    bankName: 'সাউথইস্ট ব্যাংক পিএলসি',
    bankTagline: 'ভিশনসহ একটি ব্যাংক',
    systemTitle: 'কার্ড সার্ভিস ম্যানেজমেন্ট সিস্টেম',
    cardOps: 'কার্ড অপারেশন্স সেন্টার',
    
    // Nav
    dashboard: 'ড্যাশবোর্ড',
    cardManagement: 'কার্ড ব্যবস্থাপনা',
    vaultInventory: 'ভল্ট ও বক্স ইনভেন্টরি',
    disputesDesk: 'বিরোধ ও চার্জব্যাক ডেস্ক',
    makerChecker: 'মেকার-চেকার অনুমোদন',
    auditTrail: 'অডিট ট্রেইল ও লগ',
    customerPortal: 'গ্রাহক পোর্টাল',
    issueNewCard: 'নতুন কার্ড ইস্যু',
    
    // User Roles
    admin: 'অ্যাডমিনিস্ট্রেটর',
    officerMaker: 'কার্ড অফিসার (মেকার)',
    officerChecker: 'অনুমোদনকারী কর্মকর্তা (চেকার)',
    customerRole: 'রিটেল গ্রাহক',
    switchRole: 'রোল পরিবর্তন করুন',
    
    // Stats & KPI
    totalCards: 'মোট কার্ড',
    activeCards: 'সক্রিয় কার্ড',
    blockedCards: 'স্থগিত / ব্লকড কার্ড',
    pendingApproval: 'অনুমোদনের অপেক্ষায়',
    expiringSoon: '৩০ দিনে মেয়াদ শেষ হবে',
    recentActivity: 'সাম্প্রতিক কার্যক্রম',
    
    // Statuses
    PENDING: 'পেন্ডিং',
    ACTIVATED: 'সক্রিয় (Active)',
    BLOCKED: 'স্থগিত (Blocked)',
    EXPIRED: 'মেয়াদোত্তীর্ণ',
    CANCELLED: 'বাতিলকৃত',
    REPLACED: 'প্রতিস্থাপিত (Replaced)',
    
    // Card Types & Categories
    VISA: 'ভিসা (Visa)',
    MASTERCARD: 'মাস্টারকার্ড',
    NEXUS: 'নেক্সাস (Nexus)',
    DEBIT: 'ডেবিট কার্ড',
    CREDIT: 'ক্রেডিট কার্ড',
    PREPAID: 'প্রিপেইড কার্ড',
    CLASSIC: 'ক্লাসিক',
    GOLD: 'গোল্ড',
    PLATINUM: 'প্লাটিনাম',
    TITANIUM: 'টাইটানিয়াম',
    WORLD: 'ওয়ার্ল্ড',
    
    // Table / Card Details
    cardNumber: 'কার্ড নম্বর',
    cardholder: 'কার্ডধারীর নাম',
    accountNo: 'হিসাব নম্বর',
    cardType: 'কার্ডের ধরন',
    productTier: 'প্রোডাক্ট স্তর',
    status: 'স্থিতি (Status)',
    issueDate: 'ইস্যুর তারিখ',
    expiryDate: 'মেয়াদ উত্তীর্ণের তারিখ',
    branch: 'শাখা',
    balanceLimit: 'ব্যালেন্স / লিমিট',
    actions: 'পদক্ষেপ',
    viewDetails: 'বিস্তারিত দেখুন',
    changeStatus: 'স্থিতি পরিবর্তন',
    
    // Filters & Search
    searchPlaceholder: 'নাম, কার্ডের শেষ ৪ ডিজিট, অ্যাকাউন্ট বা ফোন দিয়ে খুঁজুন...',
    filterByStatus: 'স্থিতি অনুযায়ী ফিল্টার',
    filterByType: 'কার্ড নেটওয়ার্ক',
    filterByProduct: 'কার্ড ক্যাটাগরি',
    filterByBranch: 'শাখা অনুযায়ী ফিল্টার',
    allStatuses: 'সকল স্থিতি',
    allTypes: 'সকল নেটওয়ার্ক',
    allProducts: 'সকল ক্যাটাগরি',
    allBranches: 'সকল শাখা',
    quickExpiring30: '৩০ দিনে মেয়াদ শেষ হবে এমন কার্ড',
    clearFilters: 'ফিল্টার মুছুন',
    exportCSV: 'সিএসভি ডাউনলোড',
    printReport: 'রিপোর্ট প্রিন্ট',
    showingResults: 'প্রদর্শিত হচ্ছে',
    of: 'এর মধ্যে',
    records: 'টি রেকর্ড',
    
    // State machine modal
    statusTransitionTitle: 'কার্ডের স্থিতি (Lifecycle) পরিবর্তন',
    currentStatus: 'বর্তমান স্থিতি',
    selectNewStatus: 'নতুন স্থিতি নির্বাচন',
    allowedTransitions: 'ব্যাংকিং নিরাপত্তা নীতিমালা অনুযায়ী অনুমোদিত ট্রানজিশনসমূহ।',
    reasonRequired: 'পরিবর্তনের কারণ (বাধ্যতামূলক)',
    reasonDescription: 'অফিসার মন্তব্য / বিবরণ',
    confirmStatusChange: 'স্থিতি হালনাগাদ করুন',
    cancel: 'বাতিল',
    noTransitionsAvailable: 'এই স্থিতি থেকে পরবর্তী কোনো পরিবর্তন অনুমোদিত নয়।',
    
    // Tabs
    tabOverview: 'সারসংক্ষেপ',
    tabTransactions: 'লেনদেনসমূহ',
    tabLimits: 'নিরাপত্তা ও লিমিট',
    tabAuditLog: 'অডিট হিস্ট্রি',
    
    // Limits
    atmDailyLimit: 'এটিএম দৈনিক লিমিট',
    posDailyLimit: 'পিওএস (POS) দৈনিক লিমিট',
    ecommerceDailyLimit: 'ই-কমার্স দৈনিক লিমিট',
    ecommerceToggle: 'ই-কমার্স অনলাইন ট্রানজ্যাকশন',
    internationalToggle: 'আন্তর্জাতিক / ডুয়েল কারেন্সি রোমিং',
    contactlessToggle: 'কন্ট্যাক্টলেস এনএফসি (ট্যাপ টু পে)',
    saveLimits: 'লিমিট সংরক্ষণ করুন',
    
    // Maker-Checker
    makerCheckerTitle: 'মেকার-চেকার দ্বৈত অনুমোদন পদ্ধতি',
    makerCheckerDesc: 'মেকার কর্মকর্তা কর্তৃক প্রস্তাবিত সংবেদনশীল অনুরোধসমূহ কার্যকর হওয়ার পূর্বে চেকার কর্মকর্তা কর্তৃক যাচাই ও অনুমোদন প্রয়োজন।',
    requestType: 'অনুরোধের ধরন',
    requestedBy: 'উত্থাপনকারী',
    requestDate: 'তারিখ ও সময়',
    makerRemarks: 'মেকারের মন্তব্য',
    checkerAction: 'চেকার অ্যাকশন',
    approve: 'অনুমোদন দিন',
    reject: 'প্রত্যাখ্যান করুন',
    selfApprovalWarning: 'মেকার নিজে নিজের প্রস্তাব অনুমোদন করতে পারেন না! চেকার হিসেবে অনুমোদন করুন।',
    noPendingRequests: 'বর্তমানে অনুমোদনের অপেক্ষায় কোনো অনুরোধ নেই।',
    newServiceRequest: 'নতুন সার্ভিস রিকোয়েস্ট',
    
    // Security & Compliance
    pciNotice: 'পিসিআই-ডিএসএস অনুবর্তী: কার্ডের পূর্ণ নম্বর এবং সিভিভি কখনোই সংরক্ষণ করা হয় না।',
    simulationNotice: 'ডেমো সিস্টেম: সাউথইস্ট ব্যাংক কার্ড অপারেশন্সের জন্য সমস্ত তথ্য সিমুলেটেড।',
    resetSeed: 'ফ্যাক্টরি ডেমো ডেটা রিসেট',
  }
};
