import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  CreditCard,
  CheckCircle2
} from 'lucide-react';

export const BranchesUsersView: React.FC = () => {
  const { branches, users, cards } = useApp();

  const staffUsers = users.filter(u => u.role !== 'CUSTOMER');

  return (
    <div className="space-y-4">
      
      {/* Title */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
          Branches & Operations Officers
        </h1>
        <p className="text-xs text-slate-500">
          Southeast Bank PLC branch routing network and authorized card division personnel.
        </p>
      </div>

      {/* Branch Directory Grid */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-xs text-slate-900">
            Authorized Card Issuing Branches ({branches.length})
          </span>
          <span className="text-[11px] text-slate-400">CBS Routing Network</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {branches.map(b => {
            const branchCards = cards.filter(c => c.branchId === b.id).length;
            return (
              <div key={b.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-semibold text-slate-900 block">{b.name}</span>
                    <span className="text-[10px] text-slate-400">Branch Code: {b.code}</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 font-semibold">
                    {b.district}
                  </span>
                </div>

                <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <div className="flex items-center gap-1">
                    <CreditCard className="w-3 h-3 text-slate-400" />
                    <span>{branchCards} Cards</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span className="font-mono text-[10px]">{b.phone.split(' ')[2] || b.phone}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Authorized Officers Table */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
        <span className="font-semibold text-xs text-slate-900 block">
          Authorized Card Division Officers (Maker-Checker Matrix)
        </span>

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Officer Name</th>
                <th className="py-2.5 px-4">Official Email</th>
                <th className="py-2.5 px-4">Role & Authority</th>
                <th className="py-2.5 px-4">Designation</th>
                <th className="py-2.5 px-4 text-center">Dual-Control Rights</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {staffUsers.map(u => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-medium text-slate-900">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-semibold text-[10px] flex items-center justify-center">
                        {u.name.charAt(0)}
                      </div>
                      <span>{u.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500">
                    {u.email}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                      u.role === 'ADMIN' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                      u.role === 'OFFICER_CHECKER' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                      'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {u.designation}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-[11px] font-medium text-slate-700">
                      {u.role === 'ADMIN' ? 'Full Authority' :
                       u.role === 'OFFICER_CHECKER' ? 'Checker (Authorize / Reject)' :
                       'Maker (Initiate & Submit)'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
