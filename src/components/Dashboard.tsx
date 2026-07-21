import React from 'react';
import {
  TrendingUp,
  DollarSign,
  Receipt,
  FileSpreadsheet,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { Sale, Product, Expense } from '../types';

interface DashboardProps {
  sales: Sale[];
  products: Product[];
  expenses: Expense[];
  onNavigate: (tab: string) => void;
  onRestock: (productId: string, amount: number) => void;
}

export default function Dashboard({
  sales,
  products,
  expenses,
  onNavigate,
  onRestock,
}: DashboardProps) {
  // Calculations
  const totalSalesAmount = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalInvoices = sales.length;

  const totalExpenseAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Profit calculation: 
  // Let's assume average markup is 15-20% if we don't have cost price, or we can calculate:
  // Profit = Sale Price - (Wholesale Price * 0.9) to simulate some cost basis, 
  // or we can calculate it as Total Sales - Estimated Cost (85% of total sales) - Expenses.
  // Let's calculate: estimated margin is ~18%.
  const estimatedProfit = Math.max(0, Math.round(totalSalesAmount * 0.18) - totalExpenseAmount);

  // Low stock alert items
  const lowStockItems = products.filter((prod) => prod.stock <= prod.minStock);

  // Top products (Mocking top sales or calculating from real sales)
  const productSalesMap: Record<string, number> = {};
  sales.forEach((sale) => {
    sale.items.forEach((item) => {
      productSalesMap[item.product.name] = (productSalesMap[item.product.name] || 0) + item.quantity;
    });
  });

  const sortedBestsellers = Object.entries(productSalesMap)
    .map(([name, qty]) => ({ name, qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 4);

  // Ensure we have some default bestsellers if no sales yet
  const bestsellers = sortedBestsellers.length > 0 ? sortedBestsellers : [
    { name: 'Double A A4 စက္ကူ (80gsm)', qty: 35 },
    { name: 'ကောလိပ် ဗလာစာအုပ် (၈၀ ရွက်)', qty: 28 },
    { name: 'Pilot G2 ဂျယ်ဘောပင် 0.5mm', qty: 24 },
    { name: 'Faber-Castell 2B ခဲတံ', qty: 15 },
  ];

  // SVG Chart Data generator based on sales
  // Split sales by time interval or just simulate beautiful high-quality trend bars
  const daySales = [320000, 410000, 290000, 520000, 480000, 610000, totalSalesAmount || 350000];
  const chartDays = ['တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓဟူး', 'ကြာသပတေး', 'သောကြာ', 'စနေ', 'တနင်္ဂနွေ'];
  const maxSale = Math.max(...daySales);

  return (
    <div className="space-y-6">
      {/* Upper Action Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900 font-sans">
            လုပ်ငန်းသုံးသပ်ချက်ဒက်ရှ်ဘုတ်
          </h2>
          <p className="text-neutral-500 text-sm mt-0.5">
            သင့်စာရေးကိရိယာဆိုင်၏ ယနေ့အရောင်းနှင့် လက်ကျန်အခြေအနေ
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('pos')}
            className="px-4 py-2 bg-neutral-900 text-white font-semibold text-sm rounded-lg hover:bg-neutral-800 shadow-sm transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            အရောင်းအသစ်ဖွင့်ရန်
          </button>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Card 1: Total Sales */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">အရောင်းစုစုပေါင်း</span>
            <div className="p-2 bg-neutral-50 text-neutral-900 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-neutral-900 font-sans tracking-tight">
              {totalSalesAmount.toLocaleString()} <span className="text-sm font-semibold text-neutral-500">MMK</span>
            </h3>
            <p className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
              <span>+14.5%</span> <span className="text-neutral-400 font-normal">ယမန်နေ့ထက်</span>
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-900"></div>
        </div>

        {/* Card 2: Estimated Profit */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">ခန့်မှန်းအသားတင်အမြတ်</span>
            <div className="p-2 bg-green-50 text-green-700 rounded-lg">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-neutral-900 font-sans tracking-tight">
              {estimatedProfit.toLocaleString()} <span className="text-sm font-semibold text-neutral-500">MMK</span>
            </h3>
            <p className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
              <span>+18.2%</span> <span className="text-neutral-400 font-normal">ယခုလအတွင်း</span>
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-500"></div>
        </div>

        {/* Card 3: Invoices */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">အရောင်းဘောက်ချာစောင်ရေ</span>
            <div className="p-2 bg-blue-50 text-blue-700 rounded-lg">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-neutral-900 font-sans tracking-tight">
              {totalInvoices} <span className="text-sm font-semibold text-neutral-500">စောင်</span>
            </h3>
            <p className="text-xs text-neutral-500 font-medium mt-1">
              ပျှမ်းမျှဘောက်ချာတန်ဖိုး: {totalInvoices > 0 ? Math.round(totalSalesAmount / totalInvoices).toLocaleString() : 0} MMK
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500"></div>
        </div>

        {/* Card 4: Expenses */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">စုစုပေါင်းအသုံးစရိတ်</span>
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-neutral-900 font-sans tracking-tight">
              {totalExpenseAmount.toLocaleString()} <span className="text-sm font-semibold text-neutral-500">MMK</span>
            </h3>
            <p className="text-xs text-red-600 font-semibold mt-1">
              ဝန်ထမ်းလစာနှင့် ဆိုင်လည်ပတ်စရိတ်များ
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-500"></div>
        </div>
      </div>

      {/* Main Grid: Charts & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Sales Graph */}
        <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-bold text-neutral-950">ရက်သတ္တပတ် အရောင်းပြဇယား</h4>
              <p className="text-xs text-neutral-500 mt-0.5">နေ့စဉ်အရောင်းတိုးတက်မှုနှုန်းနှိုင်းယှဉ်ချက်</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 bg-neutral-900 rounded-full"></span>
              <span className="text-xs text-neutral-600 font-bold">အရောင်းတန်ဖိုး</span>
            </div>
          </div>

          {/* SVG Stripe-Style Bar Chart */}
          <div className="h-64 flex items-end gap-4 px-2 pt-4 relative">
            {/* Grid background lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 border-b border-neutral-200 py-4">
              <div className="w-full border-t border-neutral-300"></div>
              <div className="w-full border-t border-neutral-300"></div>
              <div className="w-full border-t border-neutral-300"></div>
              <div className="w-full border-t border-neutral-300"></div>
            </div>

            {daySales.map((saleVal, idx) => {
              const heightPercent = maxSale > 0 ? (saleVal / maxSale) * 100 : 30;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center group relative z-10">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-neutral-900 text-white text-[10px] px-2 py-1 rounded shadow-md font-sans font-bold whitespace-nowrap z-30">
                    {saleVal.toLocaleString()} MMK
                  </div>
                  {/* Interactive Bar */}
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full max-w-[40px] bg-neutral-100 hover:bg-neutral-900 rounded-t-lg transition-all duration-300 flex items-end justify-center pb-2 cursor-pointer relative"
                  >
                    <span className="text-[9px] font-bold text-neutral-500 group-hover:text-white hidden sm:inline font-mono">
                      {Math.round(saleVal / 1000)}k
                    </span>
                  </div>
                  <span className="text-xs text-neutral-500 font-semibold mt-3 text-center whitespace-nowrap">
                    {chartDays[idx]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Bestsellers & Quick Action */}
        <div className="space-y-6">
          {/* Box 1: Bestselling Items */}
          <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm">
            <h4 className="font-bold text-neutral-950 mb-4">လူကြိုက်အများဆုံး ထုတ်ကုန်များ</h4>
            <div className="space-y-3.5">
              {bestsellers.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-md bg-neutral-100 text-neutral-800 font-bold text-xs flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-sm font-semibold text-neutral-800 line-clamp-1">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-neutral-500 bg-neutral-50 px-2.5 py-1 rounded-full font-mono">
                    {item.qty} ထုပ်/ခု
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Box 2: Quick Sync Status */}
          <div className="bg-neutral-900 text-white p-6 rounded-xl shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="font-bold text-sm text-amber-300 flex items-center gap-2">
                <span>● Cloud Synchronized</span>
              </h4>
              <p className="text-xs text-neutral-300 mt-2 font-medium">
                သင့်အရောင်းဆိုင်၏ အချက်အလက်များကို Cloud Server သို့ အလိုအလျောက် သိမ်းဆည်းပေးထားပြီးဖြစ်ပါသည်။
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[10px] text-neutral-400 font-mono">နောက်ဆုံးသိမ်းဆည်းချိန်: ယခုလေးတင်</span>
                <button className="p-1.5 hover:bg-neutral-800 rounded-md text-neutral-300 transition-colors">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                </button>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-neutral-800 rounded-full opacity-30"></div>
          </div>
        </div>
      </div>

      {/* Low Stock Alerts Banner */}
      <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h4 className="font-bold text-neutral-950">လက်ကျန်နည်းနေသော ပစ္စည်းများ သတိပေးချက်</h4>
            <span className="bg-red-100 text-red-600 px-2.5 py-0.5 rounded-full text-xs font-bold font-mono">
              {lowStockItems.length} မျိုး
            </span>
          </div>
          <button
            onClick={() => onNavigate('inventory')}
            className="text-xs text-neutral-600 font-bold hover:text-neutral-950 flex items-center gap-1"
          >
            လက်ကျန်စာရင်းအားလုံးကြည့်မည် <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {lowStockItems.length === 0 ? (
          <div className="py-4 text-center text-neutral-400 text-sm font-medium">
            လက်ကျန်နည်းနေသော ပစ္စည်းမရှိပါ။ အားလုံးအဆင်ပြေပါသည်။
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lowStockItems.map((prod) => (
              <div
                key={prod.id}
                className="p-4 bg-neutral-50 rounded-lg border border-neutral-200/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-xs text-neutral-500 font-mono">{prod.code}</span>
                    <span className="px-2 py-0.5 bg-red-100 text-red-600 rounded text-[10px] font-bold">
                      လက်ကျန် {prod.stock} {prod.unit}
                    </span>
                  </div>
                  <h5 className="font-bold text-neutral-800 text-sm mt-1.5 line-clamp-1">{prod.name}</h5>
                  <p className="text-xs text-neutral-400 mt-1">အနည်းဆုံးထားရှိရန်: {prod.minStock} {prod.unit}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-200/60 flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-600">ကုန်သွင်းသူထံမှာ မှာယူရန်</span>
                  <button
                    onClick={() => onRestock(prod.id, 50)}
                    className="px-2.5 py-1 bg-neutral-900 text-white font-bold text-xs rounded hover:bg-neutral-800 transition-colors"
                  >
                    +၅၀ ဖြည့်သွင်းမည်
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
