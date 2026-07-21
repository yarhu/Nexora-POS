import React, { useState } from 'react';
import { Search, Plus, Truck, X, Trash2, Edit2 } from 'lucide-react';
import { Supplier } from '../types';

interface SuppliersProps {
  suppliers: Supplier[];
  onAddSupplier: (supplier: Supplier) => void;
  onUpdateSupplier: (supplier: Supplier) => void;
  onDeleteSupplier: (id: string) => void;
}

export default function Suppliers({
  suppliers,
  onAddSupplier,
  onUpdateSupplier,
  onDeleteSupplier,
}: SuppliersProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Add/Edit Supplier Form state
  const [showForm, setShowForm] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [formName, setFormName] = useState('');
  const [formContactName, setFormContactName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formAddress, setFormAddress] = useState('');

  // Pay Supplier outstanding balance modal
  const [payingSupplier, setPayingSupplier] = useState<Supplier | null>(null);
  const [payAmount, setPayAmount] = useState('');

  const filteredSuppliers = suppliers.filter((s) => {
    return (
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.contactName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleOpenAdd = () => {
    setEditingSupplier(null);
    setFormName('');
    setFormContactName('');
    setFormPhone('');
    setFormAddress('');
    setShowForm(true);
  };

  const handleOpenEdit = (sup: Supplier) => {
    setEditingSupplier(sup);
    setFormName(sup.name);
    setFormContactName(sup.contactName);
    setFormPhone(sup.phone);
    setFormAddress(sup.address);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) return;

    const supData: Supplier = {
      id: editingSupplier ? editingSupplier.id : `sup-${Date.now()}`,
      name: formName,
      contactName: formContactName || 'N/A',
      phone: formPhone || 'N/A',
      address: formAddress || 'N/A',
      outstandingBalance: editingSupplier ? editingSupplier.outstandingBalance : 0,
    };

    if (editingSupplier) {
      onUpdateSupplier(supData);
    } else {
      onAddSupplier(supData);
    }
    setShowForm(false);
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payingSupplier) return;

    const amount = Number(payAmount);
    if (!amount || amount <= 0 || amount > payingSupplier.outstandingBalance) {
      alert('ပေးချေမှု ပမာဏ မှားယွင်းနေပါသည်။');
      return;
    }

    const updated: Supplier = {
      ...payingSupplier,
      outstandingBalance: payingSupplier.outstandingBalance - amount,
    };

    onUpdateSupplier(updated);
    setPayingSupplier(null);
    setPayAmount('');
    alert('ကုန်သည်ထံ ပေးချေမှု မှတ်တမ်းအား အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ။');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">ကုန်သွင်းသူများ စီမံခန့်ခွဲမှု</h2>
          <p className="text-neutral-500 text-sm mt-0.5">ဖြန့်ချိရေးကိုယ်စားလှယ်များနှင့် လက်ကားကုန်သည်များ၏ ဆက်သွယ်ရန်လိပ်စာနှင့် စာရင်းစစ်ဆေးခြင်း</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> ကုန်သွင်းသူအသစ်ထည့်ရန်
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">စုစုပေါင်း ကုန်သွင်းသူကိုယ်စားလှယ်</span>
            <span className="text-2xl font-black text-neutral-900 font-sans block mt-1">
              {suppliers.length} ခု
            </span>
          </div>
          <span className="text-3xl">🚚</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">ကုန်သွင်းသူများသို့ ပေးရန်ကျန်ငွေ</span>
            <span className="text-2xl font-black text-amber-600 font-sans block mt-1">
              {suppliers.reduce((sum, s) => sum + s.outstandingBalance, 0).toLocaleString()} MMK
            </span>
          </div>
          <span className="text-3xl text-amber-500">💰</span>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ကုန်သည်အမည် သို့မဟုတ် ကိုယ်စားလှယ်အမည်ဖြင့် ရှာရန်..."
            className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:outline-none"
          />
        </div>
      </div>

      {/* Suppliers Table */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold text-xs uppercase tracking-wider">
                <th className="p-4">ကုမ္ပဏီ/ဖြန့်ချိရေးအမည်</th>
                <th className="p-4">ဆက်သွယ်ရန်ပုဂ္ဂိုလ်</th>
                <th className="p-4">ဖုန်းနံပါတ်</th>
                <th className="p-4">လိပ်စာ</th>
                <th className="p-4 text-right">ပေးရန်ကျန်ငွေ (MMK)</th>
                <th className="p-4 text-right">လုပ်ဆောင်ချက်</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm">
              {filteredSuppliers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-neutral-400 font-semibold">
                    သတ်မှတ်ချက်နှင့်ကိုက်ညီသော ကုန်သည် မရှိပါ။
                  </td>
                </tr>
              ) : (
                filteredSuppliers.map((sup) => (
                  <tr key={sup.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="p-4 font-bold text-neutral-900 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-neutral-400" /> {sup.name}
                    </td>
                    <td className="p-4 font-semibold text-neutral-700">{sup.contactName}</td>
                    <td className="p-4 text-neutral-600 font-mono text-xs">{sup.phone}</td>
                    <td className="p-4 text-neutral-500 text-xs truncate max-w-xs">{sup.address}</td>
                    <td className="p-4 text-right font-bold font-mono">
                      {sup.outstandingBalance > 0 ? (
                        <span className="text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-150">
                          {sup.outstandingBalance.toLocaleString()}
                        </span>
                      ) : (
                        <span className="text-green-600">0</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        {sup.outstandingBalance > 0 && (
                          <button
                            onClick={() => {
                              setPayingSupplier(sup);
                              setPayAmount(sup.outstandingBalance.toString());
                            }}
                            className="px-2.5 py-1 bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-bold rounded"
                          >
                            ငွေချေရန်
                          </button>
                        )}
                        <button
                          onClick={() => handleOpenEdit(sup)}
                          className="p-1 text-neutral-500 hover:text-neutral-900 rounded hover:bg-neutral-100 transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('ကုန်သွင်းသူအား စာရင်းမှ ဖျက်ပစ်ရန် သေချာပါသလား?')) {
                              onDeleteSupplier(sup.id);
                            }
                          }}
                          className="p-1 text-neutral-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD/EDIT SUPPLIER MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-neutral-200 max-w-sm w-full overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h4 className="font-bold text-neutral-900">
                {editingSupplier ? 'ကုန်သွင်းသူ ပြင်ဆင်ခြင်း' : 'ကုန်သွင်းသူ အသစ်ထည့်သွင်းခြင်း'}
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
                <label className="text-xs font-bold text-neutral-500 block mb-1">ဖြန့်ချိရေး/ဆိုင်အမည် <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="ကမ္ဘာဦးစာပေ ဖြန့်ချိရေး"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ဆက်သွယ်ရန် ကိုယ်စားလှယ်အမည်</label>
                <input
                  type="text"
                  value={formContactName}
                  onChange={(e) => setFormContactName(e.target.value)}
                  placeholder="ဦးအောင်ကျော်"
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

      {/* PAY SUPPLIER OUTSTANDING BALANCE MODAL */}
      {payingSupplier && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handlePaySubmit}
            className="bg-white rounded-2xl border border-neutral-200 max-w-sm w-full overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h4 className="font-bold text-neutral-900">ကုန်သည်သို့ ပေးရန်ကျန်ငွေ ပေးချေရန်</h4>
              <button
                type="button"
                onClick={() => setPayingSupplier(null)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-amber-50 text-amber-950 p-3.5 rounded-lg border border-amber-100 text-center font-semibold">
                <span className="text-xs font-bold block uppercase tracking-wider text-amber-700">စုစုပေါင်းပေးရန်ကျန်ငွေ</span>
                <span className="text-xl font-black font-mono block mt-1">{payingSupplier.outstandingBalance.toLocaleString()} MMK</span>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ယခုပေးချေငွေပမာဏ (MMK) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  max={payingSupplier.outstandingBalance}
                  min={1}
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono font-bold"
                />
              </div>
            </div>
            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-3">
              <button
                type="button"
                onClick={() => setPayingSupplier(null)}
                className="flex-1 py-2 border border-neutral-200 bg-white rounded-lg text-xs font-bold"
              >
                မလုပ်တော့ပါ
              </button>
              <button
                type="submit"
                className="flex-1 py-2 bg-neutral-900 text-white rounded-lg text-xs font-bold"
              >
                ပေးချေမှုအတည်ပြုမည်
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
