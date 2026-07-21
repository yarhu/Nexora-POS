import { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import POSSales from './components/POSSales';
import Products from './components/Products';
import Inventory from './components/Inventory';
import Customers from './components/Customers';
import Suppliers from './components/Suppliers';
import Expenses from './components/Expenses';
import Reports from './components/Reports';
import Settings from './components/Settings';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_CUSTOMERS,
  INITIAL_SUPPLIERS,
  INITIAL_EXPENSES,
  INITIAL_SALES,
  Product,
  Category,
  Customer,
  Supplier,
  Expense,
  Sale,
} from './types';
import { Sparkles, Calendar, User, ShoppingBag } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [currentBranch, setCurrentBranch] = useState<string>('ရန်ကုန်ရုံးချုပ် (ရန်ကုန်)');

  // Centralized State Engines
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [sales, setSales] = useState<Sale[]>(INITIAL_SALES);

  // App notifications state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // State mutators passed down to interactive elements
  const handleAddSale = (newSale: Sale) => {
    setSales([newSale, ...sales]);

    // Deduct stock of sold items
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const soldItem = newSale.items.find((item) => item.product.id === p.id);
        if (soldItem) {
          return {
            ...p,
            stock: Math.max(0, p.stock - soldItem.quantity),
          };
        }
        return p;
      })
    );

    // Update customer points and credits
    setCustomers((prevCustomers) =>
      prevCustomers.map((c) => {
        if (c.id === newSale.customerId) {
          // Points: 1 point for every 5,000 MMK
          const pointsEarned = Math.floor(newSale.total / 5000);
          const pointsUpdated = c.points + pointsEarned;
          
          // Credit: if paymentType is credit, add to credit balance
          const additionalCredit = newSale.paymentType === 'credit' ? newSale.total : 0;

          return {
            ...c,
            points: pointsUpdated,
            creditBalance: c.creditBalance + additionalCredit,
          };
        }
        return c;
      })
    );

    showToast(`ဘောက်ချာ ${newSale.invoiceNo} ဖြင့် အရောင်းမှတ်တမ်း အောင်မြင်စွာ စာရင်းသွင်းပြီးပါပြီ။`);
  };

  const handleRestockProduct = (productId: string, amount: number) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === productId) {
          return {
            ...p,
            stock: p.stock + amount,
          };
        }
        return p;
      })
    );
    const prodName = products.find(p => p.id === productId)?.name || 'ထုတ်ကုန်';
    showToast(`ပစ္စည်း ${prodName} သို့ ${amount} ယူနစ် လက်ကျန် ဖြည့်တင်းလိုက်ပါသည်။`);
  };

  const handleSetProductStock = (productId: string, amount: number) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === productId) {
          return {
            ...p,
            stock: amount,
          };
        }
        return p;
      })
    );
    showToast(`ပစ္စည်းလက်ကျန် စာရင်းချိန်ညှိမှု အောင်မြင်ပါသည်။`);
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts([newProd, ...products]);
    showToast(`ထုတ်ကုန်အသစ် "${newProd.name}" အား အောင်မြင်စွာ စာရင်းသွင်းပြီးပါပြီ။`);
  };

  const handleEditProduct = (updatedProd: Product) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => (p.id === updatedProd.id ? updatedProd : p))
    );
    showToast(`ထုတ်ကုန် "${updatedProd.name}" အား ပြင်ဆင်ပြီးပါပြီ။`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prevProducts) => prevProducts.filter((p) => p.id !== productId));
    showToast('ထုတ်ကုန်ပစ္စည်းအား စာရင်းမှ ပယ်ဖျက်လိုက်ပါသည်။');
  };

  const handleAddCategory = (newCat: Category) => {
    setCategories([...categories, newCat]);
    showToast(`အမျိုးအစားအသစ် "${newCat.name}" အား ထည့်သွင်းပြီးပါပြီ။`);
  };

  const handleAddCustomer = (newCust: Customer) => {
    setCustomers([newCust, ...customers]);
    showToast(`ဝယ်သူအသစ် "${newCust.name}" အား စာရင်းသွင်းပြီးပါပြီ။`);
  };

  const handleUpdateCustomer = (updatedCust: Customer) => {
    setCustomers((prevCustomers) =>
      prevCustomers.map((c) => (c.id === updatedCust.id ? updatedCust : c))
    );
    showToast(`ဝယ်သူ "${updatedCust.name}" ၏ အချက်အလက်များအား ပြင်ဆင်ပြီးပါပြီ။`);
  };

  const handleDeleteCustomer = (id: string) => {
    setCustomers((prevCustomers) => prevCustomers.filter((c) => c.id !== id));
    showToast('ဝယ်သူအား စာရင်းမှ ပယ်ဖျက်လိုက်ပါသည်။');
  };

  const handleAddSupplier = (newSup: Supplier) => {
    setSuppliers([newSup, ...suppliers]);
    showToast(`ကုန်သွင်းသူ "${newSup.name}" အား စာရင်းသွင်းပြီးပါပြီ။`);
  };

  const handleUpdateSupplier = (updatedSup: Supplier) => {
    setSuppliers((prevSuppliers) =>
      prevSuppliers.map((s) => (s.id === updatedSup.id ? updatedSup : s))
    );
    showToast(`ကုန်သွင်းသူ "${updatedSup.name}" ၏ အချက်အလက်များအား ပြင်ဆင်ပြီးပါပြီ။`);
  };

  const handleDeleteSupplier = (id: string) => {
    setSuppliers((prevSuppliers) => prevSuppliers.filter((s) => s.id !== id));
    showToast('ကုန်သွင်းသူအား စာရင်းမှ ပယ်ဖျက်လိုက်ပါသည်။');
  };

  const handleAddExpense = (newExp: Expense) => {
    setExpenses([newExp, ...expenses]);
    showToast(`အသုံးစရိတ် "${newExp.description}" အား စာရင်းသွင်းပြီးပါပြီ။`);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prevExpenses) => prevExpenses.filter((e) => e.id !== id));
    showToast('အသုံးစရိတ်မှတ်တမ်းအား ပယ်ဖျက်လိုက်ပါသည်။');
  };

  const lowStockCount = useMemo(() => {
    return products.filter((p) => p.stock <= p.minStock).length;
  }, [products]);

  // Date/Time indicator helper
  const formattedTime = new Date().toLocaleDateString('my-MM', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="flex bg-[#F9FAFB] min-h-screen font-sans text-neutral-800 antialiased overflow-hidden">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentBranch={currentBranch}
        setCurrentBranch={setCurrentBranch}
        lowStockCount={lowStockCount}
      />

      {/* 2. Main Content Right Side */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-20 border-b border-neutral-200 bg-white px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-neutral-500 font-semibold text-xs">
            <Calendar className="w-4 h-4 text-neutral-400" />
            <span>ယနေ့ရက်စွဲ : {formattedTime}</span>
          </div>

          <div className="flex items-center gap-5">
            {/* Quick alert badge for low stock */}
            {lowStockCount > 0 && (
              <button
                onClick={() => setActiveTab('inventory')}
                className="flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 border border-red-150 rounded-full text-xs font-bold animate-pulse"
              >
                <span>လက်ကျန်နည်းပစ္စည်း {lowStockCount} မျိုးရှိပါသည်!</span>
              </button>
            )}

            {/* User Profile Badge */}
            <div className="flex items-center gap-2.5 pl-4 border-l border-neutral-200">
              <div className="w-8 h-8 rounded-full bg-neutral-900 text-white font-extrabold flex items-center justify-center text-xs">
                U
              </div>
              <div>
                <p className="text-xs font-bold text-neutral-950">ဦးကျော်မင်း</p>
                <p className="text-[10px] text-neutral-400 font-medium font-mono">ROLE: ADMIN</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Screen Area */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          {activeTab === 'dashboard' && (
            <Dashboard
              sales={sales}
              products={products}
              expenses={expenses}
              onNavigate={setActiveTab}
              onRestock={handleRestockProduct}
            />
          )}

          {activeTab === 'pos' && (
            <POSSales
              products={products}
              customers={customers}
              onAddSale={handleAddSale}
              onAddCustomer={handleAddCustomer}
            />
          )}

          {activeTab === 'products' && (
            <Products
              products={products}
              categories={categories}
              suppliers={suppliers}
              onAddProduct={handleAddProduct}
              onEditProduct={handleEditProduct}
              onDeleteProduct={handleDeleteProduct}
              onAddCategory={handleAddCategory}
            />
          )}

          {activeTab === 'inventory' && (
            <Inventory
              products={products}
              suppliers={suppliers}
              onRestock={handleRestockProduct}
              onSetStock={handleSetProductStock}
            />
          )}

          {activeTab === 'customers' && (
            <Customers
              customers={customers}
              onAddCustomer={handleAddCustomer}
              onUpdateCustomer={handleUpdateCustomer}
              onDeleteCustomer={handleDeleteCustomer}
            />
          )}

          {activeTab === 'suppliers' && (
            <Suppliers
              suppliers={suppliers}
              onAddSupplier={handleAddSupplier}
              onUpdateSupplier={handleUpdateSupplier}
              onDeleteSupplier={handleDeleteSupplier}
            />
          )}

          {activeTab === 'expenses' && (
            <Expenses
              expenses={expenses}
              onAddExpense={handleAddExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}

          {activeTab === 'reports' && (
            <Reports
              sales={sales}
              expenses={expenses}
            />
          )}

          {activeTab === 'settings' && (
            <Settings
              currentBranch={currentBranch}
              setCurrentBranch={setCurrentBranch}
            />
          )}
        </main>
      </div>

      {/* Floating Interactive Toast Message */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-neutral-950 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-neutral-800 flex items-center gap-2 z-50 animate-in slide-in-from-bottom-5 duration-200">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
