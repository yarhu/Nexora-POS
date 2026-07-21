import React, { useState, useMemo } from 'react';
import { FileText, Download, BarChart3, TrendingUp, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { Sale, Expense } from '../types';

interface ReportsProps {
  sales: Sale[];
  expenses: Expense[];
}

export default function Reports({ sales, expenses }: ReportsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'weekly' | 'monthly'>('today');
  const [exporting, setExporting] = useState(false);
  const [exportType, setExportType] = useState<string | null>(null);
  
  // Selected sale for receipt view
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  // Profit/Loss Calculations
  const revenue = useMemo(() => {
    return sales.reduce((sum, s) => sum + s.total, 0);
  }, [sales]);

  const totalDiscount = useMemo(() => {
    return sales.reduce((sum, s) => sum + s.discount, 0);
  }, [sales]);

  // Assume COGS is roughly 82% of the subtotal (Simulated product cost)
  const cogs = useMemo(() => {
    const subtotal = sales.reduce((sum, s) => sum + s.subtotal, 0);
    return Math.round(subtotal * 0.82);
  }, [sales]);

  const grossProfit = Math.max(0, revenue - cogs);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = Math.max(0, grossProfit - totalExpenses);

  // Payment Breakdown
  const paymentTypeStats = useMemo(() => {
    const stats = { cash: 0, mobile: 0, credit: 0 };
    sales.forEach((s) => {
      if (s.paymentType === 'cash') stats.cash += s.total;
      else if (s.paymentType === 'mobile') stats.mobile += s.total;
      else if (s.paymentType === 'credit') stats.credit += s.total;
    });
    return stats;
  }, [sales]);

  // Handle export simulator
  const handleExport = (type: string) => {
    setExportType(type);
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      setExportType(null);
      alert(`အောင်မြင်စွာ ${type} ထုတ်ယူပြီးပါပြီ။`);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">အစီရင်ခံစာနှင့် အမြတ်ဆန်းစစ်ချက်</h2>
          <p className="text-neutral-500 text-sm mt-0.5 font-semibold">အရောင်းဘောက်ချာမှတ်တမ်းများ၊ အမြတ်/ရှုံးစာရင်းနှင့် ပို့ကုန်များထုတ်ယူခြင်း</p>
        </div>
        
        {/* Export Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => handleExport('အရောင်းစာရင်း Excel ဖိုင်')}
            disabled={exporting}
            className="px-3.5 py-2 border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            {exporting && exportType?.includes('Excel') ? 'ထုတ်ယူနေပါသည်...' : 'Excel ထုတ်ယူရန်'}
          </button>
          <button
            onClick={() => handleExport('နေ့စဉ်စာရင်းအရောင်းပိတ်စလစ်')}
            disabled={exporting}
            className="px-3.5 py-2 bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            {exporting && exportType?.includes('ပိတ်စလစ်') ? 'ပုံနှိပ်နေပါသည်...' : 'နေ့စဉ်အရောင်းပိတ်သိမ်းရန်'}
          </button>
        </div>
      </div>

      {/* Profit Loss Statement Card */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-neutral-200 bg-neutral-50/50">
          <h4 className="font-bold text-neutral-950 flex items-center gap-1.5 text-sm">
            <BarChart3 className="w-4 h-4" /> ဘဏ္ဍာရေးဆိုင်ရာ ရှင်းတမ်း (Profit & Loss Statement)
          </h4>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-neutral-100 text-center gap-y-4 md:gap-y-0">
          <div>
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">စုစုပေါင်းဝင်ငွေ (Revenue)</span>
            <span className="text-xl font-black text-neutral-900 font-sans block mt-1.5">{revenue.toLocaleString()} MMK</span>
            <span className="text-[10px] text-green-600 font-bold block mt-1">မြှင့်တင်ပြီးရောင်းစျေးနှုန်း</span>
          </div>

          <div className="pt-4 md:pt-0">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">ပစ္စည်းအရင်းစရိတ် (Est. COGS)</span>
            <span className="text-xl font-black text-red-600 font-sans block mt-1.5">-{cogs.toLocaleString()} MMK</span>
            <span className="text-[10px] text-neutral-400 block mt-1">ပျှမ်းမျှရင်းနှီးငွေ (82%)</span>
          </div>

          <div className="pt-4 md:pt-0">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">အမြတ်ကြမ်း (Gross Profit)</span>
            <span className="text-xl font-black text-green-700 font-sans block mt-1.5">{grossProfit.toLocaleString()} MMK</span>
            <span className="text-[10px] text-neutral-400 block mt-1">အထွေထွေမနုတ်မီအမြတ်</span>
          </div>

          <div className="pt-4 md:pt-0">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">အထွေထွေအသုံးစရိတ် (Expenses)</span>
            <span className="text-xl font-black text-red-500 font-sans block mt-1.5">-{totalExpenses.toLocaleString()} MMK</span>
            <span className="text-[10px] text-neutral-400 block mt-1">လစာ၊ မီးခွန်နှင့် ကားခများ</span>
          </div>

          <div className="pt-4 md:pt-0 bg-neutral-900 text-white rounded-lg p-3 md:-m-2 relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">အသားတင်အမြတ်စစ် (Net Profit)</span>
              <span className="text-xl font-black text-amber-300 font-sans block mt-1.5">{netProfit.toLocaleString()} MMK</span>
              <span className="text-[9px] text-neutral-300 block mt-1">လုပ်ငန်းအမြတ်ငွေ အစစ်အမှန်</span>
            </div>
            <div className="absolute -right-5 -bottom-5 w-12 h-12 bg-neutral-800 rounded-full opacity-35"></div>
          </div>
        </div>
      </div>

      {/* Two columns grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Payment Methods statistics */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-neutral-950 text-sm">ပေးချေမှုပုံစံ စာရင်းဇယား</h4>
            <p className="text-xs text-neutral-500 mt-0.5">ဝင်ငွေလမ်းကြောင်း ခွဲခြားစိစစ်ချက်</p>
          </div>

          <div className="space-y-4 my-6">
            {/* Cash bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-neutral-700 mb-1.5">
                <span>💵 ငွေသား (Cash)</span>
                <span className="font-mono">{paymentTypeStats.cash.toLocaleString()} MMK</span>
              </div>
              <div className="w-full bg-neutral-100 rounded-full h-2">
                <div
                  style={{ width: `${revenue > 0 ? (paymentTypeStats.cash / revenue) * 100 : 30}%` }}
                  className="bg-green-500 h-full rounded-full"
                ></div>
              </div>
            </div>

            {/* Mobile Banking bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-neutral-700 mb-1.5">
                <span>📱 မိုဘိုင်းဘဏ်စနစ် (Kpay/Wave)</span>
                <span className="font-mono">{paymentTypeStats.mobile.toLocaleString()} MMK</span>
              </div>
              <div className="w-full bg-neutral-100 rounded-full h-2">
                <div
                  style={{ width: `${revenue > 0 ? (paymentTypeStats.mobile / revenue) * 100 : 50}%` }}
                  className="bg-blue-500 h-full rounded-full"
                ></div>
              </div>
            </div>

            {/* Credit bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-neutral-700 mb-1.5">
                <span>📝 အကြွေးကျန်စနစ် (On Credit)</span>
                <span className="font-mono">{paymentTypeStats.credit.toLocaleString()} MMK</span>
              </div>
              <div className="w-full bg-neutral-100 rounded-full h-2">
                <div
                  style={{ width: `${revenue > 0 ? (paymentTypeStats.credit / revenue) * 100 : 20}%` }}
                  className="bg-red-500 h-full rounded-full"
                ></div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-neutral-100 text-center text-xs font-bold text-neutral-500">
            စုစုပေါင်း လွှဲပြောင်းရောင်းချမှုနှုန်း
          </div>
        </div>

        {/* Right Col: Recent Sales & Invoices Logs */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm lg:col-span-2">
          <h4 className="font-bold text-neutral-950 text-sm mb-4">အရောင်းပြေစာ မှတ်တမ်းအပြည့်အစုံ</h4>
          
          <div className="overflow-y-auto max-h-72 divide-y divide-neutral-100">
            {sales.length === 0 ? (
              <div className="py-12 text-center text-neutral-400 font-semibold text-xs">
                အရောင်းမှတ်တမ်း မရှိသေးပါ။
              </div>
            ) : (
              sales.map((sale) => (
                <div
                  key={sale.id}
                  onClick={() => setSelectedSale(sale)}
                  className="py-3 flex items-center justify-between hover:bg-neutral-50 p-2.5 rounded-lg cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 text-neutral-800 flex items-center justify-center font-bold text-xs">
                      {sale.paymentType === 'cash' ? '💵' : sale.paymentType === 'mobile' ? '📱' : '📝'}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-neutral-900">{sale.invoiceNo}</h5>
                      <p className="text-[10px] text-neutral-400 font-mono mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {new Date(sale.date).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-extrabold text-neutral-950 font-mono block">
                      {sale.total.toLocaleString()} MMK
                    </span>
                    <span className="text-[10px] text-neutral-400 font-medium">
                      ပစ္စည်း {sale.items.reduce((sum, i) => sum + i.quantity, 0)} ခု
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* SELECTED RECEIPT DRAWER / LIGHTBOX PREVIEW */}
      {selectedSale && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-neutral-200 flex flex-col max-h-[85vh] animate-in zoom-in-95">
            <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
              <h3 className="font-bold text-sm text-neutral-900 flex items-center gap-1.5">
                ပြေစာကြည့်ရှုခြင်း
              </h3>
              <button
                onClick={() => setSelectedSale(null)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                ပိတ်မည်
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 font-mono text-xs text-neutral-800 space-y-4">
              <div className="text-center">
                <h4 className="font-bold text-sm text-neutral-950">Stationery POS</h4>
                <p className="text-[10px] text-neutral-500">ရန်ကုန်ရုံးချုပ်</p>
                <div className="my-3 border-t border-dashed border-neutral-300"></div>
                <p className="text-left"><strong>ပြေစာနံပါတ်:</strong> {selectedSale.invoiceNo}</p>
                <p className="text-left"><strong>နေ့စွဲ:</strong> {new Date(selectedSale.date).toLocaleString()}</p>
                <p className="text-left"><strong>ပေးချေပုံစံ:</strong> {selectedSale.paymentType}</p>
              </div>

              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-dashed border-neutral-300 font-bold">
                    <th className="py-1">ပစ္စည်း</th>
                    <th className="text-center py-1">အရေအတွက်</th>
                    <th className="text-right py-1">စုစုပေါင်း</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedSale.items.map((item, idx) => {
                    const price = item.priceType === 'retail' ? item.product.retailPrice : item.product.wholesalePrice;
                    return (
                      <tr key={idx} className="border-b border-neutral-100">
                        <td className="py-2">
                          <div className="font-bold">{item.product.name}</div>
                        </td>
                        <td className="text-center py-2">{item.quantity}</td>
                        <td className="text-right py-2 font-mono">{(price * item.quantity).toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="border-t border-dashed border-neutral-300 my-2"></div>

              <div className="text-right space-y-1.5 font-bold">
                <div className="flex justify-between">
                  <span>ကုန်ပစ္စည်းတန်ဖိုး:</span>
                  <span className="font-mono">{selectedSale.subtotal.toLocaleString()} MMK</span>
                </div>
                {selectedSale.discount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>လျှော့စျေး:</span>
                    <span className="font-mono">-{selectedSale.discount.toLocaleString()} MMK</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-neutral-950 pt-2 border-t border-dashed border-neutral-300">
                  <span>စုစုပေါင်းကျသင့်ငွေ:</span>
                  <span className="font-mono">{selectedSale.total.toLocaleString()} MMK</span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-neutral-200 bg-neutral-50">
              <button
                onClick={() => setSelectedSale(null)}
                className="w-full py-2 bg-neutral-900 text-white rounded-lg text-xs font-bold"
              >
                အတည်ပြုပိတ်မည်
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
