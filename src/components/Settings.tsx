import React, { useState } from 'react';
import { Store, Shield, Database, RefreshCw, Smartphone, Key, ToggleLeft, Save } from 'lucide-react';

interface SettingsProps {
  currentBranch: string;
  setCurrentBranch: (branch: string) => void;
}

export default function Settings({ currentBranch, setCurrentBranch }: SettingsProps) {
  const [storeName, setStoreName] = useState('မြန်မာ့စာရေးကိရိယာ လက်လီလက်ကားစတိုး');
  const [storePhone, setStorePhone] = useState('09450011223');
  const [storeAddress, setStoreAddress] = useState('အမှတ် ၂၅၊ လသာလမ်း၊ ရန်ကုန်မြို့။');
  
  const [primaryMode, setPrimaryMode] = useState<'hybrid' | 'retail' | 'wholesale'>('hybrid');
  const [autoSync, setAutoSync] = useState(true);
  
  // Backup simulator states
  const [backingUp, setBackingUp] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleBackup = () => {
    setBackingUp(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setBackingUp(false);
            alert('ဒေတာဘေ့စ်တစ်ခုလုံးအား Cloud Server ပေါ်သို့ အောင်မြင်စွာ အရန်သိမ်းဆည်းပြီးပါပြီ။');
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleRestore = () => {
    if (confirm('ဒေတာအချက်အလက်များအားလုံးကို နောက်ဆုံးသိမ်းထားသော Cloud Backup မှ ပြန်လည်ယူယူရန် သေချာပါသလား?')) {
      setRestoring(true);
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setRestoring(false);
              alert('ဒေတာအချက်အလက်များအား အောင်မြင်စွာ ပြန်လည်ရယူပြီးပါပြီ။');
            }, 300);
            return 100;
          }
          return prev + 20;
        });
      }, 100);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">အထွေထွေဆက်တင်များ</h2>
        <p className="text-neutral-500 text-sm mt-0.5">ဆိုင်အချက်အလက်သတ်မှတ်ခြင်း၊ ဝန်ထမ်းလုပ်ပိုင်ခွင့်နှင့် ဒေတာသိမ်းဆည်းစနစ်စီမံခြင်း</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Col 1 & 2: Store info settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Store Metadata */}
          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm space-y-4">
            <h4 className="font-bold text-neutral-950 flex items-center gap-2 text-sm border-b border-neutral-100 pb-3">
              <Store className="w-4 h-4 text-neutral-500" /> ဆိုင်အချက်အလက်များ သတ်မှတ်ချက်
            </h4>

            <div className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ဆိုင်အမည် (Burmese)</label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-neutral-500 block mb-1">ဆက်သွယ်ရန်ဖုန်း</label>
                  <input
                    type="tel"
                    value={storePhone}
                    onChange={(e) => setStorePhone(e.target.value)}
                    className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:bg-white focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-500 block mb-1">လက်ရှိရုံးခွဲ</label>
                  <select
                    value={currentBranch}
                    onChange={(e) => setCurrentBranch(e.target.value)}
                    className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:bg-white focus:outline-none font-semibold text-neutral-800"
                  >
                    <option value="ရန်ကုန်ရုံးချုပ် (ရန်ကုန်)">ရန်ကုန်ရုံးချုပ် (ရန်ကုန်)</option>
                    <option value="လက်ကားဆိုင် (ပန်းဘဲတန်း)">လက်ကားဆိုင် (ပန်းဘဲတန်း)</option>
                    <option value="လက်လီဆိုင် (ဗဟန်း)">လက်လီဆိုင် (ဗဟန်း)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">လိပ်စာ</label>
                <input
                  type="text"
                  value={storeAddress}
                  onChange={(e) => setStoreAddress(e.target.value)}
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:bg-white focus:outline-none transition-colors"
                />
              </div>
            </div>
            
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => alert('ပြင်ဆင်မှုများအားလုံးကို သိမ်းဆည်းပြီးပါပြီ။')}
                className="px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Save className="w-4 h-4" /> ပြင်ဆင်ချက်သိမ်းမည်
              </button>
            </div>
          </div>

          {/* Card 2: Sales Mode Settings */}
          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm space-y-4">
            <h4 className="font-bold text-neutral-950 flex items-center gap-2 text-sm border-b border-neutral-100 pb-3">
              <Smartphone className="w-4 h-4 text-neutral-500" /> ရောင်းချမှု ပုံစံရွေးချယ်ခြင်း
            </h4>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="text-xs font-bold text-neutral-800">အဓိကအသုံးပြုမည့် ရောင်းစျေးနှုန်းစနစ်</h5>
                  <p className="text-[11px] text-neutral-500 mt-0.5">ဆိုင်တွင် လက်လီနှင့်လက်ကားစျေးနှုန်းများကို မည်သို့ဦးစားပေးမည်နည်း။</p>
                </div>
                <div className="flex bg-neutral-100 rounded-lg p-0.5 border border-neutral-200 shrink-0">
                  <button
                    onClick={() => setPrimaryMode('hybrid')}
                    className={`px-3 py-1 rounded text-[11px] font-bold ${
                      primaryMode === 'hybrid' ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500'
                    }`}
                  >
                    နှစ်မျိုးလုံး
                  </button>
                  <button
                    onClick={() => setPrimaryMode('retail')}
                    className={`px-3 py-1 rounded text-[11px] font-bold ${
                      primaryMode === 'retail' ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500'
                    }`}
                  >
                    လက်လီသီးသန့်
                  </button>
                  <button
                    onClick={() => setPrimaryMode('wholesale')}
                    className={`px-3 py-1 rounded text-[11px] font-bold ${
                      primaryMode === 'wholesale' ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500'
                    }`}
                  >
                    လက်ကားသီးသန့်
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
                <div>
                  <h5 className="text-xs font-bold text-neutral-800">မိုဘိုင်းဘဏ်စနစ် အခွန်/ထပ်ဆောင်းကောက်ခံမှု (Tax/Surcharge)</h5>
                  <p className="text-[11px] text-neutral-500 mt-0.5">KPay/WaveMoney ဖြင့် ပေးချေပါက အခွန် ၅% ကောက်ခံခြင်းရှိမရှိ။</p>
                </div>
                <button className="text-xs font-bold bg-neutral-100 border text-neutral-600 px-3 py-1.5 rounded-lg">
                  ပုံသေ (0%)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Col 3: Cloud sync & permissions */}
        <div className="space-y-6">
          {/* Box 1: Database Backup & Restore */}
          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm space-y-4">
            <h4 className="font-bold text-neutral-950 flex items-center gap-2 text-sm border-b border-neutral-100 pb-3">
              <Database className="w-4 h-4 text-neutral-500" /> အရန်သိမ်းဆည်းမှု (Database Backup)
            </h4>

            <div className="space-y-3.5">
              {/* Auto Sync Toggle */}
              <div className="flex items-center justify-between bg-neutral-50 p-3 rounded-lg border border-neutral-150">
                <div>
                  <h5 className="text-xs font-bold text-neutral-800">အလိုအလျောက် သိမ်းခြင်း</h5>
                  <span className="text-[10px] text-green-600 font-bold font-mono">Auto Cloud Sync Active</span>
                </div>
                <button
                  onClick={() => setAutoSync(!autoSync)}
                  className={`w-10 h-6 rounded-full transition-colors flex items-center px-1 ${
                    autoSync ? 'bg-neutral-900 justify-end' : 'bg-neutral-200 justify-start'
                  }`}
                >
                  <span className="w-4 h-4 bg-white rounded-full shadow"></span>
                </button>
              </div>

              {/* Progress Bar for operations */}
              {(backingUp || restoring) && (
                <div className="space-y-1.5 p-3 bg-neutral-50 rounded-lg border border-neutral-100 animate-in slide-in-from-top-3">
                  <span className="text-[10px] text-neutral-500 font-bold flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin text-neutral-900" />
                    {backingUp ? 'Cloud Backup သိမ်းဆည်းနေပါသည်...' : 'Cloud Backup အချက်အလက်များပြန်ယူနေပါသည်...'}
                  </span>
                  <div className="w-full bg-neutral-200 rounded-full h-1.5 overflow-hidden">
                    <div style={{ width: `${progress}%` }} className="bg-neutral-950 h-full transition-all"></div>
                  </div>
                </div>
              )}

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  onClick={handleBackup}
                  disabled={backingUp || restoring}
                  className="py-2.5 px-3 border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-extrabold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  Backup လုပ်ရန်
                </button>
                <button
                  onClick={handleRestore}
                  disabled={backingUp || restoring}
                  className="py-2.5 px-3 bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-extrabold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  ဒေတာပြန်ယူရန်
                </button>
              </div>
            </div>
          </div>

          {/* Box 2: Staff Roles */}
          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm space-y-4">
            <h4 className="font-bold text-neutral-950 flex items-center gap-2 text-sm border-b border-neutral-100 pb-3">
              <Shield className="w-4 h-4 text-neutral-500" /> ဝန်ထမ်းလုပ်ပိုင်ခွင့် (User Permissions)
            </h4>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs p-2.5 bg-neutral-50 rounded-lg border border-neutral-150">
                <span className="font-bold text-neutral-800">၁။ ဆိုင်မှူး (Admin)</span>
                <span className="px-2 py-0.5 bg-neutral-900 text-white rounded text-[9px] font-bold">လုပ်ပိုင်ခွင့်အပြည့်</span>
              </div>

              <div className="flex items-center justify-between text-xs p-2.5 bg-neutral-50 rounded-lg border border-neutral-150">
                <span className="font-bold text-neutral-800">၂။ အရောင်းဝန်ထမ်း (Cashier)</span>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-[9px] font-bold">အရောင်းနှင့်ပြေစာသာ</span>
              </div>

              <div className="flex items-center justify-between text-xs p-2.5 bg-neutral-50 rounded-lg border border-neutral-150">
                <span className="font-bold text-neutral-800">၃။ စာရင်းကိုင် (Stock Manager)</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded text-[9px] font-bold">လက်ကျန်စာရင်းသာ</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
