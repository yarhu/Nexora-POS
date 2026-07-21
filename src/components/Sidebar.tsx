import React from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Truck,
  Receipt,
  BarChart3,
  Settings,
  Store,
  ChevronDown,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentBranch: string;
  setCurrentBranch: (branch: string) => void;
  lowStockCount: number;
}

const BRANCHES = [
  'ရန်ကုန်ရုံးချုပ် (ရန်ကုန်)',
  'လက်ကားဆိုင် (ပန်းဘဲတန်း)',
  'လက်လီဆိုင် (ဗဟန်း)',
];

export default function Sidebar({
  activeTab,
  setActiveTab,
  currentBranch,
  setCurrentBranch,
  lowStockCount,
}: SidebarProps) {
  const [showBranchMenu, setShowBranchMenu] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', name: 'ဒက်ရှ်ဘုတ်', icon: LayoutDashboard },
    { id: 'pos', name: 'အရောင်းကောင်တာ', icon: ShoppingCart },
    { id: 'products', name: 'ထုတ်ကုန်များ', icon: Package },
    { id: 'inventory', name: 'လက်ကျန်စာရင်း', icon: Boxes, badge: lowStockCount > 0 ? lowStockCount : undefined },
    { id: 'customers', name: 'ဝယ်သူများ', icon: Users },
    { id: 'suppliers', name: 'ကုန်သွင်းသူများ', icon: Truck },
    { id: 'expenses', name: 'အထွေထွေအသုံးစရိတ်', icon: Receipt },
    { id: 'reports', name: 'အစီရင်ခံစာများ', icon: BarChart3 },
    { id: 'settings', name: 'ဆက်တင်များ', icon: Settings },
  ];

  return (
    <aside className="w-72 bg-white border-r border-neutral-200 flex flex-col h-screen sticky top-0 shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-neutral-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center text-white font-bold text-lg">
            S
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-neutral-950">Stationery POS</h1>
            <p className="text-xs text-neutral-500 font-medium">မြန်မာ့စာရေးကိရိယာ</p>
          </div>
        </div>

        {/* Branch Selector */}
        <div className="relative mt-5">
          <button
            onClick={() => setShowBranchMenu(!showBranchMenu)}
            className="w-full flex items-center justify-between px-3 py-2 bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 rounded-lg text-xs font-semibold text-neutral-800 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Store className="w-3.5 h-3.5 text-neutral-500" />
              {currentBranch}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
          </button>
          
          {showBranchMenu && (
            <div className="absolute left-0 right-0 mt-1 bg-white border border-neutral-200 rounded-lg shadow-lg z-50 py-1">
              {BRANCHES.map((branch) => (
                <button
                  key={branch}
                  onClick={() => {
                    setCurrentBranch(branch);
                    setShowBranchMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs hover:bg-neutral-50 text-neutral-700 font-medium transition-colors block"
                >
                  {branch}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-500'}`} />
                <span>{item.name}</span>
              </div>
              {item.badge !== undefined && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${isActive ? 'bg-red-500 text-white' : 'bg-red-100 text-red-600'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-neutral-200 bg-neutral-50 text-center">
        <p className="text-[10px] text-neutral-400 font-mono">STATIONERY POS v1.0.0</p>
        <p className="text-[10px] text-neutral-400 mt-0.5">Unicode 100% Support</p>
      </div>
    </aside>
  );
}
