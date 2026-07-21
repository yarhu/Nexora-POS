import React, { useState, useMemo } from 'react';
import { Search, AlertTriangle, Plus, Minus, CheckCircle } from 'lucide-react';
import { Product, Supplier } from '../types';

interface InventoryProps {
  products: Product[];
  suppliers: Supplier[];
  onRestock: (productId: string, amount: number) => void;
  onSetStock: (productId: string, amount: number) => void;
}

export default function Inventory({
  products,
  suppliers,
  onRestock,
  onSetStock,
}: InventoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'low'>('all');
  
  // Custom stock adjustment states
  const [adjustingProductId, setAdjustingProductId] = useState<string | null>(null);
  const [adjustmentValue, setAdjustmentValue] = useState<string>('');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.code.includes(searchTerm);
      
      if (filterType === 'low') {
        return matchesSearch && p.stock <= p.minStock;
      }
      return matchesSearch;
    });
  }, [products, searchTerm, filterType]);

  const handleAdjustStock = (prodId: string, isAdd: boolean) => {
    const val = Number(adjustmentValue);
    if (!val || val <= 0) {
      alert('ပမာဏအမှန် ထည့်သွင်းပေးပါ။');
      return;
    }
    const product = products.find(p => p.id === prodId);
    if (!product) return;

    if (!isAdd && product.stock - val < 0) {
      alert('လက်ကျန်ထက် ပိုမိုနုတ်၍မရပါ။');
      return;
    }

    const newStock = isAdd ? product.stock + val : product.stock - val;
    onSetStock(prodId, newStock);
    setAdjustingProductId(null);
    setAdjustmentValue('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">လက်ကျန်စာရင်း စောင့်ကြည့်ခြင်း</h2>
        <p className="text-neutral-500 text-sm mt-0.5">ပစ္စည်းလက်ကျန်ပမာဏ စာရင်းသွင်းစိစစ်ခြင်းနှင့် အမြန်ဖြည့်တင်းခြင်း</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 block uppercase tracking-wider">စုစုပေါင်း ထုတ်ကုန်အမျိုးအစား</span>
            <span className="text-2xl font-black text-neutral-900 font-sans mt-1 block">{products.length} မျိုး</span>
          </div>
          <span className="text-3xl">📦</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 block uppercase tracking-wider">လက်ကျန်နည်းသောပစ္စည်း</span>
            <span className="text-2xl font-black text-red-600 font-sans mt-1 block">
              {products.filter(p => p.stock <= p.minStock).length} မျိုး
            </span>
          </div>
          <span className="text-3xl text-red-500">⚠️</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 block uppercase tracking-wider">စုစုပေါင်းပစ္စည်းအရေအတွက်</span>
            <span className="text-2xl font-black text-neutral-900 font-sans mt-1 block">
              {products.reduce((sum, p) => sum + p.stock, 0).toLocaleString()} ခု/ထုပ်
            </span>
          </div>
          <span className="text-3xl">🧮</span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ပစ္စည်းအမည် သို့မဟုတ် ဘာကုတ်ဖြင့် လက်ကျန်ပစ္စည်းရှာပါ..."
            className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-neutral-900"
          />
        </div>

        <div className="flex bg-neutral-100 rounded-lg p-0.5 border border-neutral-200 shrink-0">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
              filterType === 'all'
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            ပစ္စည်းအားလုံး
          </button>
          <button
            onClick={() => setFilterType('low')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterType === 'low'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-red-600 hover:bg-red-50'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" /> လက်ကျန်နည်းပစ္စည်းများ
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold text-xs uppercase tracking-wider">
                <th className="p-4">ထုတ်ကုန်အမည်</th>
                <th className="p-4 text-center">အနည်းဆုံးသတ်မှတ်ချက်</th>
                <th className="p-4 text-center">လက်ရှိလက်ကျန်ပမာဏ</th>
                <th className="p-4">ကုန်သွင်းသူ (Supplier)</th>
                <th className="p-4 text-center">ကုန်သိုလှောင်မှု အဆင့်</th>
                <th className="p-4 text-right">အမြန်ချိန်ညှိမှု</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-neutral-400 font-semibold">
                    သတ်မှတ်ချက်နှင့်ကိုက်ညီသော လက်ကျန်စာရင်း မရှိပါ။
                  </td>
                </tr>
              ) : (
                filteredProducts.map((prod) => {
                  const isLow = prod.stock <= prod.minStock;
                  const supplier = suppliers.find((s) => s.id === prod.supplierId);
                  
                  return (
                    <tr key={prod.id} className={`hover:bg-neutral-50 transition-colors ${isLow ? 'bg-amber-50/10' : ''}`}>
                      <td className="p-4">
                        <div className="font-bold text-neutral-900">{prod.name}</div>
                        <span className="text-xs text-neutral-400 font-mono">{prod.code}</span>
                      </td>
                      <td className="p-4 text-center font-bold font-mono text-neutral-600">
                        {prod.minStock} {prod.unit}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-black ${
                          isLow ? 'bg-red-100 text-red-600 font-bold' : 'bg-green-100 text-green-700 font-bold'
                        }`}>
                          {prod.stock} {prod.unit}
                        </span>
                      </td>
                      <td className="p-4 font-semibold text-neutral-700 text-xs">
                        {supplier ? supplier.name : 'ပြင်ပကုန်သည်'}
                      </td>
                      <td className="p-4">
                        {/* Custom progress level */}
                        <div className="w-28 bg-neutral-100 rounded-full h-2 overflow-hidden mx-auto">
                          <div
                            style={{ width: `${Math.min(100, (prod.stock / (prod.minStock * 4)) * 100)}%` }}
                            className={`h-full ${isLow ? 'bg-red-500' : 'bg-green-500'}`}
                          ></div>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        {adjustingProductId === prod.id ? (
                          <div className="flex items-center justify-end gap-1.5 animate-in fade-in-50">
                            <input
                              type="number"
                              value={adjustmentValue}
                              onChange={(e) => setAdjustmentValue(e.target.value)}
                              placeholder="ပမာဏ"
                              className="w-16 p-1 border border-neutral-300 rounded text-xs text-center font-mono focus:outline-none focus:ring-1 focus:ring-neutral-900"
                            />
                            <button
                              onClick={() => handleAdjustStock(prod.id, true)}
                              className="p-1 bg-green-500 text-white rounded hover:bg-green-600"
                              title="ပေါင်းထည့်ရန်"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleAdjustStock(prod.id, false)}
                              className="p-1 bg-red-500 text-white rounded hover:bg-red-600"
                              title="နုတ်ပယ်ရန်"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                setAdjustingProductId(null);
                                setAdjustmentValue('');
                              }}
                              className="text-xs text-neutral-400 hover:text-neutral-700 font-bold ml-1"
                            >
                              ပိတ်
                            </button>
                          </div>
                        ) : (
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => onRestock(prod.id, 50)}
                              className="px-2.5 py-1 border border-neutral-200 bg-white hover:bg-neutral-50 text-[11px] font-bold text-neutral-700 rounded transition-all"
                            >
                              +၅၀ အမြန်ဖြည့်တင်း
                            </button>
                            <button
                              onClick={() => {
                                setAdjustingProductId(prod.id);
                                setAdjustmentValue('');
                              }}
                              className="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-800 text-[11px] font-bold text-white rounded transition-all"
                            >
                              စာရင်းချိန်ညှိရန်
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
