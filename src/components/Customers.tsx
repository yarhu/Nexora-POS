import React, { useState } from 'react';
import { Search, UserPlus, CreditCard, Award, X, Trash2 } from 'lucide-react';
import { Customer } from '../types';

interface CustomersProps {
  customers: Customer[];
  onAddCustomer: (customer: Customer) => void;
  onUpdateCustomer: (customer: Customer) => void;
  onDeleteCustomer: (id: string) => void;
}

export default function Customers({
  customers,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
}: CustomersProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Add/Edit Customer modal
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formAddress, setFormAddress] = useState('');

  // Repay Credit Modal
  const [repayingCustomer, setRepayingCustomer] = useState<Customer | null>(null);
  const [repayAmount, setRepayAmount] = useState('');

  const filteredCustomers = customers.filter((c) => {
    // Exclude default retail customer from lists if they prefer, or include them at bottom
    return (
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm)
    );
  });

  const handleOpenAdd = () => {
    setEditingCustomer(null);
    setFormName('');
    setFormPhone('');
    setFormAddress('');
    setShowForm(true);
  };

  const handleOpenEdit = (cust: Customer) => {
    setEditingCustomer(cust);
    setFormName(cust.name);
    setFormPhone(cust.phone);
    setFormAddress(cust.address);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) return;

    const custData: Customer = {
      id: editingCustomer ? editingCustomer.id : `cust-${Date.now()}`,
      name: formName,
      phone: formPhone || 'N/A',
      address: formAddress || 'N/A',
      points: editingCustomer ? editingCustomer.points : 0,
      creditBalance: editingCustomer ? editingCustomer.creditBalance : 0,
    };

    if (editingCustomer) {
      onUpdateCustomer(custData);
    } else {
      onAddCustomer(custData);
    }
    setShowForm(false);
  };

  const handleRepaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repayingCustomer) return;

    const amount = Number(repayAmount);
    if (!amount || amount <= 0 || amount > repayingCustomer.creditBalance) {
      alert('ပေးဆပ်ငွေပမာဏမှားယွင်းနေပါသည်။');
      return;
    }

    const updated: Customer = {
      ...repayingCustomer,
      creditBalance: repayingCustomer.creditBalance - amount,
    };

    onUpdateCustomer(updated);
    setRepayingCustomer(null);
    setRepayAmount('');
    alert('အကြွေးပေးချေမှုမှတ်တမ်းအား အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ။');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">ဝယ်သူစာရင်း ထိန်းသိမ်းခြင်း</h2>
          <p className="text-neutral-500 text-sm mt-0.5">အသင်းဝင်များ၊ ကုန်သည်များနှင့် လက်လီဝယ်သူများ၏ အချက်အလက်များနှင့် ရမှတ်စီမံခန့်ခွဲမှု</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" /> ဝယ်သူအသစ်မှတ်ပုံတင်ရန်
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">မှတ်ပုံတင်ပြီး ဝယ်သူ</span>
            <span className="text-2xl font-black text-neutral-900 font-sans block mt-1">
              {customers.filter(c => c.id !== 'cust-default').length} ဦး
            </span>
          </div>
          <span className="text-3xl">👥</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">စုစုပေါင်း အကြွေးကျန်စရိတ်</span>
            <span className="text-2xl font-black text-red-600 font-sans block mt-1">
              {customers.reduce((sum, c) => sum + c.creditBalance, 0).toLocaleString()} MMK
            </span>
          </div>
          <span className="text-3xl text-red-500">💳</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">ချီးမြှင့်ပြီး ရမှတ်စုစုပေါင်း</span>
            <span className="text-2xl font-black text-amber-600 font-sans block mt-1">
              {customers.reduce((sum, c) => sum + c.points, 0).toLocaleString()} Point
            </span>
          </div>
          <span className="text-3xl">⭐</span>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ဝယ်သူအမည် သို့မဟုတ် ဖုန်းနံပါတ်ဖြင့် ရှာဖွေပါ..."
            className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:outline-none"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold text-xs uppercase tracking-wider">
                <th className="p-4">ဝယ်သူအမည်</th>
                <th className="p-4">ဖုန်းနံပါတ်</th>
                <th className="p-4">နေရပ်လိပ်စာ</th>
                <th className="p-4 text-center">စုဆောင်းရမှတ်</th>
                <th className="p-4 text-right">အကြွေးကျန်ငွေ (MMK)</th>
                <th className="p-4 text-right">လုပ်ဆောင်ချက်</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-neutral-400 font-semibold">
                    သတ်မှတ်ချက်နှင့်ကိုက်ညီသော ဝယ်သူမတွေ့ရှိပါ။
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="p-4 font-bold text-neutral-900">{cust.name}</td>
                    <td className="p-4 text-neutral-600 font-medium">{cust.phone}</td>
                    <td className="p-4 text-neutral-500 text-xs truncate max-w-xs">{cust.address}</td>
                    <td className="p-4 text-center">
                      {cust.id !== 'cust-default' ? (
                        <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-150 rounded text-xs font-black flex items-center gap-1 justify-center w-max mx-auto font-mono">
                          <Award className="w-3.5 h-3.5" /> {cust.points}
                        </span>
                      ) : (
                        <span className="text-neutral-400 font-bold">-</span>
                      )}
                    </td>
                    <td className="p-4 text-right font-bold font-mono">
                      {cust.creditBalance > 0 ? (
                        <span className="text-red-600 bg-red-50 px-2 py-1 rounded">
                          {cust.creditBalance.toLocaleString()}
                        </span>
                      ) : (
                        <span className="text-green-600">0</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      {cust.id !== 'cust-default' ? (
                        <div className="flex justify-end gap-1.5">
                          {cust.creditBalance > 0 && (
                            <button
                              onClick={() => {
                                setRepayingCustomer(cust);
                                setRepayAmount(cust.creditBalance.toString());
                              }}
                              className="px-2.5 py-1 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded"
                            >
                              အကြွေးဆပ်ရန်
                            </button>
                          )}
                          <button
                            onClick={() => handleOpenEdit(cust)}
                            className="px-2 py-1 border border-neutral-200 hover:bg-neutral-50 rounded text-xs font-bold text-neutral-700"
                          >
                            ပြင်ဆင်
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('ဝယ်သူစာရင်းမှ ဖျက်ပစ်ရန် သေချာပါသလား?')) {
                                onDeleteCustomer(cust.id);
                              }
                            }}
                            className="p-1 text-neutral-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-neutral-400 font-bold">ပြင်ဆင်၍မရပါ</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CUSTOMER ADD/EDIT FORM */}
      {showForm && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-neutral-200 max-w-sm w-full overflow-hidden shadow-2xl animate-in fade-in-50"
          >
            <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h4 className="font-bold text-neutral-900">
                {editingCustomer ? 'ဝယ်သူအချက်အလက် ပြင်ဆင်ခြင်း' : 'ဝယ်သူအသစ် မှတ်ပုံတင်ခြင်း'}
              </h4>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ဝယ်သူအမည် <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="ဦးသန်းထွန်း"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ဖုန်းနံပါတ်</label>
                <input
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="09xxxxxxxxx"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">လိပ်စာ</label>
                <textarea
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  placeholder="လမ်း၊ မြို့နယ်..."
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm h-20 resize-none"
                />
              </div>
            </div>
            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-2 border border-neutral-200 bg-white rounded-lg text-xs font-bold"
              >
                ပယ်ဖျက်
              </button>
              <button
                type="submit"
                className="flex-1 py-2 bg-neutral-900 text-white rounded-lg text-xs font-bold"
              >
                သိမ်းဆည်းမည်
              </button>
            </div>
          </form>
        </div>
      )}

      {/* REPAY CREDIT MODAL */}
      {repayingCustomer && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleRepaySubmit}
            className="bg-white rounded-2xl border border-neutral-200 max-w-sm w-full overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h4 className="font-bold text-neutral-900">အကြွေးဆပ်ငွေသွင်းမှတ်တမ်းတင်ရန်</h4>
              <button
                type="button"
                onClick={() => setRepayingCustomer(null)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-red-50 text-red-900 p-3.5 rounded-lg border border-red-100 text-center">
                <span className="text-xs font-bold block uppercase tracking-wider text-red-500">စုစုပေါင်းအကြွေးကျန်</span>
                <span className="text-xl font-black font-mono block mt-1">{repayingCustomer.creditBalance.toLocaleString()} MMK</span>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ယခုပေးချေငွေပမာဏ (MMK) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  required
                  value={repayAmount}
                  onChange={(e) => setRepayAmount(e.target.value)}
                  max={repayingCustomer.creditBalance}
                  min={1}
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono font-bold"
                />
              </div>
            </div>
            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-3">
              <button
                type="button"
                onClick={() => setRepayingCustomer(null)}
                className="flex-1 py-2 border border-neutral-200 bg-white rounded-lg text-xs font-bold"
              >
                မလုပ်တော့ပါ
              </button>
              <button
                type="submit"
                className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-bold"
              >
                ငွေသွင်းမှုအတည်ပြုမည်
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
