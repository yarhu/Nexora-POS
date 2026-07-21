import React, { useState } from 'react';
import { Plus, Search, Calendar, Landmark, Trash2, X } from 'lucide-react';
import { Expense } from '../types';

interface ExpensesProps {
  expenses: Expense[];
  onAddExpense: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
}

export default function Expenses({
  expenses,
  onAddExpense,
  onDeleteExpense,
}: ExpensesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('အားလုံး');

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [formCategory, setFormCategory] = useState('လစာ');
  const [formAmount, setFormAmount] = useState('');
  const [formDescription, setFormDescription] = useState('');

  const filteredExpenses = expenses.filter((e) => {
    const matchSearch = e.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedCategory === 'အားလုံး' || e.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(formAmount);
    if (!amount || amount <= 0) return;

    const newExpense: Expense = {
      id: `exp-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      category: formCategory,
      amount,
      description: formDescription,
    };

    onAddExpense(newExpense);
    setShowForm(false);
    setFormAmount('');
    setFormDescription('');
  };

  const totalExpense = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">ဆိုင်တွင်း အထွေထွေအသုံးစရိတ်များ</h2>
          <p className="text-neutral-500 text-sm mt-0.5">လစာ၊ ဆိုင်လိပ်စာခွန်၊ သယ်ယူပို့ဆောင်ရေးနှင့် အခြားနေ့စဉ်အသုံးစရိတ်များကို စာရင်းသွင်းထိန်းသိမ်းခြင်း</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> အသုံးစရိတ်အသစ်မှတ်တမ်းတင်ရန်
        </button>
      </div>

      {/* Summary Stat Banner */}
      <div className="bg-neutral-900 text-white p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">ယခုလအတွင်း စုစုပေါင်း အသုံးစရိတ်</span>
          <h3 className="text-3xl font-black font-mono mt-1.5">{totalExpense.toLocaleString()} MMK</h3>
          <p className="text-xs text-neutral-300 mt-2">
            ဆိုင်အသားတင်အမြတ်တွက်ချက်ရာတွင် ဤအသုံးစရိတ်စုစုပေါင်းကို အလိုအလျောက် ခုနှိမ်တွက်ချက်ပေးပါသည်။
          </p>
        </div>
        <div className="flex gap-4 shrink-0 relative z-10">
          <div className="bg-neutral-800 p-4 rounded-xl border border-neutral-700/50">
            <span className="text-[10px] text-neutral-400 font-bold block uppercase tracking-wider">လစာပေးချေမှု</span>
            <span className="text-sm font-bold font-mono mt-1 block">
              {expenses.filter(e => e.category === 'လစာ').reduce((sum, e) => sum + e.amount, 0).toLocaleString()} MMK
            </span>
          </div>
          <div className="bg-neutral-800 p-4 rounded-xl border border-neutral-700/50">
            <span className="text-[10px] text-neutral-400 font-bold block uppercase tracking-wider">အခြားစရိတ်များ</span>
            <span className="text-sm font-bold font-mono mt-1 block">
              {expenses.filter(e => e.category !== 'လစာ').reduce((sum, e) => sum + e.amount, 0).toLocaleString()} MMK
            </span>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-neutral-800 rounded-full opacity-40"></div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="အသုံးစရိတ်အကြောင်းအရာ သို့မဟုတ် ဖော်ပြချက်ဖြင့် ရှာရန်..."
            className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-2 border border-neutral-200 bg-white rounded-lg text-xs font-semibold focus:outline-none text-neutral-700"
          >
            <option value="အားလုံး">အမျိုးအစား အားလုံး</option>
            <option value="လစာ">လစာ</option>
            <option value="အိမ်ငှားခ">အိမ်ငှားခ</option>
            <option value="မီးဖိုး">မီးဖိုး</option>
            <option value="သယ်ယူပို့ဆောင်ရေး">သယ်ယူပို့ဆောင်ရေး</option>
            <option value="အထွေထွေ">အထွေထွေ</option>
          </select>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold text-xs uppercase tracking-wider">
                <th className="p-4 w-36">ရက်စွဲ</th>
                <th className="p-4">အမျိုးအစား</th>
                <th className="p-4">အသုံးစရိတ် ဖော်ပြချက်</th>
                <th className="p-4 text-right">အသုံးစရိတ် တန်ဖိုး (MMK)</th>
                <th className="p-4 text-right">လုပ်ဆောင်ချက်</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm text-neutral-800">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-neutral-400 font-semibold">
                    သတ်မှတ်ချက်နှင့်ကိုက်ညီသော အသုံးစရိတ်စာရင်း မရှိပါ။
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="p-4 text-xs font-semibold font-mono text-neutral-500 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" /> {exp.date}
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold border border-red-100 flex items-center gap-1 w-max">
                        <Landmark className="w-3 h-3" /> {exp.category}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-neutral-800">{exp.description}</td>
                    <td className="p-4 text-right font-bold font-mono text-neutral-900 text-base">
                      {exp.amount.toLocaleString()}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => {
                          if (confirm('ဤအသုံးစရိတ်မှတ်တမ်းအား စာရင်းမှ ဖျက်ပစ်ရန် သေချာပါသလား?')) {
                            onDeleteExpense(exp.id);
                          }
                        }}
                        className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded transition-all"
                        title="ဖျက်ဆီးရန်"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* EXPENSE FORM MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-neutral-200 max-w-sm w-full overflow-hidden shadow-2xl animate-in fade-in-50"
          >
            <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h4 className="font-bold text-neutral-900">ဆိုင်တွင်းအသုံးစရိတ်အသစ်မှတ်တမ်းတင်ရန်</h4>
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
                <label className="text-xs font-bold text-neutral-500 block mb-1">အသုံးစရိတ် အမျိုးအစား <span className="text-red-500">*</span></label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full p-2.5 border border-neutral-200 bg-white rounded-lg text-sm"
                >
                  <option value="လစာ">လစာ</option>
                  <option value="အိမ်ငှားခ">အိမ်ငှားခ</option>
                  <option value="မီးဖိုး">မီးဖိုး</option>
                  <option value="သယ်ယူပို့ဆောင်ရေး">သယ်ယူပို့ဆောင်ရေး</option>
                  <option value="အထွေထွေ">အထွေထွေ</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">အသုံးပြုငွေပမာဏ (MMK) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  required
                  value={formAmount}
                  onChange={(e) => setFormAmount(e.target.value)}
                  placeholder="0"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">အသုံးစရိတ် အသေးစိတ်ဖော်ပြချက် <span className="text-red-500">*</span></label>
                <textarea
                  required
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="ဆိုင်မီးဖိုးပေးဆောင်ခြင်း၊ ဝန်ထမ်းလစာ၊ ကားခ..."
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm h-24 resize-none focus:outline-none"
                />
              </div>
            </div>
            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-2 border border-neutral-200 bg-white rounded-lg text-xs font-bold"
              >
                မလုပ်တော့ပါ
              </button>
              <button
                type="submit"
                className="flex-1 py-2 bg-neutral-900 text-white rounded-lg text-xs font-bold"
              >
                အသုံးစရိတ်စာရင်းသွင်းမည်
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
