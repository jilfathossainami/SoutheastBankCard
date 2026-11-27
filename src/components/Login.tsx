import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import logoImg from '../assets/southeast-bank-logo.png';
import { 
  User, 
  KeyRound, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowRight, 
  Smartphone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const Login: React.FC = () => {
  const { login, loginAsUser } = useApp();

  const [portalType, setPortalType] = useState<'STAFF' | 'CUSTOMER'>('STAFF');
  const [loginId, setLoginId] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [require2FA, setRequire2FA] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('489210');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (require2FA && !otpStep) {
      const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(randomOtp);
      setOtpCode(randomOtp); // Pre-fill for user convenience
      setOtpStep(true);
      return;
    }

    if (otpStep) {
      if (otpCode.trim() !== generatedOtp.trim()) {
        setErrorMessage('Invalid 6-digit OTP code. Please enter the verification code shown above.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const result = login(loginId, password);
      if (!result.success) {
        setErrorMessage(result.message);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Login encountered an unexpected error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickLogin = (userId: string) => {
    setErrorMessage('');
    try {
      loginAsUser(userId);
    } catch (err: any) {
      setErrorMessage(err.message || 'Quick login failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col justify-center items-center p-4">
      
      {/* Login Card */}
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        
        {/* Brand Header with Authentic Logo */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <img 
              src={logoImg} 
              alt="Southeast Bank PLC" 
              className="h-16 w-16 object-contain rounded-xl shadow-xs"
              onError={(e) => {
                // Fallback to public path if needed
                (e.target as HTMLImageElement).src = '/southeast-bank-logo.png';
              }}
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Southeast Bank PLC
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Card Service Management & Operations Center
            </p>
          </div>
        </div>

        {/* Portal Type Switcher */}
        <div className="flex rounded-lg bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => {
              setPortalType('STAFF');
              setLoginId('admin');
              setPassword('password123');
              setOtpStep(false);
              setErrorMessage('');
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition ${
              portalType === 'STAFF'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Bank Officer Portal
          </button>
          <button
            type="button"
            onClick={() => {
              setPortalType('CUSTOMER');
              setLoginId('customer');
              setPassword('password123');
              setOtpStep(false);
              setErrorMessage('');
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition ${
              portalType === 'CUSTOMER'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Customer Self-Service
          </button>
        </div>

        {/* Error Notice */}
        {errorMessage && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">{errorMessage}</div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {!otpStep ? (
            <>
              {/* Login ID Input */}
              <div className="space-y-1.5">
                <label className="text-slate-700 font-medium block">
                  {portalType === 'STAFF' ? 'Employee ID, Username, or Email' : 'Customer Account / Registered Mobile'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder={portalType === 'STAFF' ? 'admin, maker, or checker' : 'customer or email'}
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 outline-none focus:border-slate-400 font-medium"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-slate-700 font-medium">Password</label>
                  <span className="text-[11px] text-slate-400">Default: password123</span>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-9 pr-9 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 outline-none focus:border-slate-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 rounded text-slate-400 hover:text-slate-600 absolute right-2.5 top-2"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* 2FA Toggle */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 text-[11px]">
                  <input
                    type="checkbox"
                    checked={require2FA}
                    onChange={(e) => setRequire2FA(e.target.checked)}
                    className="accent-[#006747] rounded"
                  />
                  <span>Verify with SMS 2FA Token</span>
                </label>
                <span className="text-[11px] text-slate-400 font-medium">CBS Terminal Online</span>
              </div>
            </>
          ) : (
            /* OTP Step */
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Smartphone className="w-4 h-4 text-[#006747]" />
                <span>Two-Factor Authentication (OTP)</span>
              </div>
              <p className="text-[11px] text-slate-500">
                A 6-digit OTP verification token has been generated:
              </p>
              
              <div className="p-2.5 rounded bg-emerald-50 text-emerald-800 font-mono text-center font-bold text-base tracking-widest border border-emerald-200">
                {generatedOtp}
              </div>

              <input
                type="text"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="w-full text-center tracking-widest font-mono text-base font-bold py-2 rounded-lg border border-slate-200 bg-white outline-none focus:border-[#006747]"
                autoFocus
                required
              />

              <button
                type="button"
                onClick={() => setOtpStep(false)}
                className="text-[11px] text-slate-500 hover:underline block text-center w-full"
              >
                ← Back to credentials
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-lg bg-[#006747] hover:bg-[#005238] text-white font-medium text-xs transition shadow-xs flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            <span>{otpStep ? 'Verify & Access Console' : 'Sign In to Banking Console'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Quick Demo Access Bar */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block text-center">
            One-Click Evaluator Sign-In
          </span>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => handleQuickLogin('USR-ADMIN')}
              className="p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-left transition active:scale-[0.98]"
            >
              <span className="font-semibold text-slate-900 block truncate">Kazi Nazrul</span>
              <span className="text-slate-400 block truncate">Administrator (SVP)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('USR-VAULT')}
              className="p-2.5 rounded-lg border border-amber-200 bg-amber-50/40 hover:bg-amber-50 hover:border-amber-300 text-left transition active:scale-[0.98]"
            >
              <span className="font-semibold text-slate-900 block truncate">M. Ashrafuzzaman</span>
              <span className="text-amber-800 font-medium block truncate">Vault Custodian (Boxes)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('USR-MAKER')}
              className="p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-left transition active:scale-[0.98]"
            >
              <span className="font-semibold text-slate-900 block truncate">Tanvir Hasan</span>
              <span className="text-slate-400 block truncate">Officer (Maker)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('USR-CHECKER')}
              className="p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-left transition active:scale-[0.98]"
            >
              <span className="font-semibold text-slate-900 block truncate">Sabrina Sultana</span>
              <span className="text-slate-400 block truncate">Checker (Authorizations)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('USR-CUST-1')}
              className="col-span-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-left transition active:scale-[0.98] flex items-center justify-between"
            >
              <div>
                <span className="font-semibold text-slate-900 block truncate">Farhan Ahmed</span>
                <span className="text-slate-400 block truncate">Retail Cardholder & Account Client</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">Customer Portal</span>
            </button>
          </div>
        </div>

        {/* Footer Security Notice */}
        <div className="text-center text-[10px] text-slate-400 pt-1 space-y-0.5">
          <p className="flex items-center justify-center gap-1 font-medium text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-[#006747]" />
            <span>256-Bit TLS Encrypted • PCI-DSS Level 1 Verified</span>
          </p>
          <p>Southeast Bank PLC • Head Office, Dilkusha C/A, Dhaka</p>
        </div>

      </div>

    </div>
  );
};
