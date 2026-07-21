import React, { useState, useMemo } from 'react';
import {
  Search,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  User,
  CreditCard,
  QrCode,
  CheckCircle,
  FileText,
  Percent,
  Calculator,
  X,
  Scan,
} from 'lucide-react';
import { Product, Customer, Sale, SaleItem, INITIAL_CUSTOMERS } from '../types';

interface POSSalesProps {
  products: Product[];
  customers: Customer[];
  onAddSale: (sale: Sale) => void;
  onAddCustomer: (customer: Customer) => void;
}

export default function POSSales({
  products,
  customers,
  onAddSale,
  onAddCustomer,
}: POSSalesProps) {
  // POS Cart State
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('အားလုံး');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(
    customers.find((c) => c.id === 'cust-default') || customers[0]
  );
  
  // Barcode input simulator
  const [barcodeInput, setBarcodeInput] = useState('');
  
  // Billing States
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [taxPercent, setTaxPercent] = useState<number>(0); // e.g. 5%
  
  // Checkout Modal State
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentType, setPaymentType] = useState<'cash' | 'mobile' | 'credit'>('cash');
  const [mobileProvider, setMobileProvider] = useState<string>('KBZPay');
  const [receivedAmount, setReceivedAmount] = useState<string>('');
  
  // Completed Receipt Modal State
  const [completedSale, setCompletedSale] = useState<Sale | null>(null);

  // Quick Customer Creation inline
  const [showNewCustModal, setShowNewCustModal] = useState(false);
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [newCustAddress, setNewCustAddress] = useState('');

  // Extract Categories
  const categories = useMemo(() => {
    const list = new Set(products.map((p) => p.category));
    return ['အားလုံး', ...Array.from(list)];
  }, [products]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.code.includes(searchTerm);
      const matchCat = selectedCategory === 'အားလုံး' || p.category === selectedCategory;
      return matchSearch && matchCat;
    }, [products, searchTerm, selectedCategory]);
  });

  // Cart Functions
  const addToCart = (product: Product, priceType: 'retail' | 'wholesale' = 'retail') => {
    if (product.stock <= 0) {
      alert('ဤပစ္စည်းမှာ လက်ကျန်မရှိတော့ပါ။');
      return;
    }
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.priceType === priceType
    );

    if (existingIndex > -1) {
      const newCart = [...cart];
      if (newCart[existingIndex].quantity >= product.stock) {
        alert('လက်ကျန်ပစ္စည်းအရေအတွက်ထက် ပိုမိုရောင်းချ၍မရပါ။');
        return;
      }
      newCart[existingIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, { product, quantity: 1, priceType }]);
    }
  };

  const updateQuantity = (index: number, delta: number) => {
    const newCart = [...cart];
    const item = newCart[index];
    const newQty = item.quantity + delta;

    if (newQty <= 0) {
      newCart.splice(index, 1);
    } else {
      if (newQty > item.product.stock) {
        alert('လက်ကျန်ပစ္စည်းအရေအတွက်ထက် ပိုမိုရောင်းချ၍မရပါ။');
        return;
      }
      item.quantity = newQty;
    }
    setCart(newCart);
  };

  const toggleItemPriceType = (index: number) => {
    const newCart = [...cart];
    newCart[index].priceType = newCart[index].priceType === 'retail' ? 'wholesale' : 'retail';
    setCart(newCart);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // Barcode quick addition
  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput) return;
    const prod = products.find((p) => p.code === barcodeInput || p.id === barcodeInput);
    if (prod) {
      addToCart(prod, 'retail');
      setBarcodeInput('');
    } else {
      alert('ဘာကုတ်နှင့်ကိုက်ညီသော ထုတ်ကုန် ရှာမတွေ့ပါ။');
    }
  };

  // Cart Calculations
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = item.priceType === 'retail' ? item.product.retailPrice : item.product.wholesalePrice;
      return sum + price * item.quantity;
    }, 0);
  }, [cart]);

  const taxAmount = useMemo(() => {
    return Math.round((subtotal - discountAmount) * (taxPercent / 100));
  }, [subtotal, discountAmount, taxPercent]);

  const total = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + taxAmount);
  }, [subtotal, discountAmount, taxAmount]);

  // Handle Pay submit
  const handleCheckoutSubmit = () => {
    if (cart.length === 0) return;

    const received = Number(receivedAmount) || total;
    if (paymentType === 'cash' && received < total) {
      alert('လက်ခံရရှိငွေသည် ကျသင့်ငွေထက် နည်းနေပါသည်။');
      return;
    }

    const change = paymentType === 'cash' ? Math.max(0, received - total) : 0;
    const timestamp = new Date().toISOString();
    const invoiceNo = `INV-${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}-${Math.floor(100 + Math.random() * 900)}`;

    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      invoiceNo,
      date: timestamp,
      items: [...cart],
      subtotal,
      discount: discountAmount,
      tax: taxAmount,
      total,
      paymentType,
      mobileProvider: paymentType === 'mobile' ? mobileProvider : undefined,
      customerId: selectedCustomer.id,
      receivedAmount: paymentType === 'cash' ? received : total,
      changeAmount: change,
    };

    onAddSale(newSale);
    setCompletedSale(newSale);
    setShowCheckout(false);
    setCart([]);
    setDiscountAmount(0);
    setReceivedAmount('');
  };

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName) return;

    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name: newCustName,
      phone: newCustPhone || 'N/A',
      address: newCustAddress || 'N/A',
      points: 0,
      creditBalance: 0,
    };

    onAddCustomer(newCust);
    setSelectedCustomer(newCust);
    setShowNewCustModal(false);
    setNewCustName('');
    setNewCustPhone('');
    setNewCustAddress('');
  };

  return (
    <div className="flex h-[calc(100vh-7rem)] gap-6 select-none">
      {/* LEFT PANEL: Product Catalog */}
      <div className="flex-1 flex flex-col h-full bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        {/* Catalog Header & Filters */}
        <div className="p-4 border-b border-neutral-200 bg-neutral-50 space-y-3">
          <div className="flex gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ပစ္စည်းအမည် သို့မဟုတ် ဘာကုတ်ဖြင့် ရှာပါ..."
                className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:border-neutral-900"
              />
            </div>

            {/* Barcode Simulator Form */}
            <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
              <div className="relative">
                <Scan className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  value={barcodeInput}
                  onChange={(e) => setBarcodeInput(e.target.value)}
                  placeholder="ဘာကုတ်စကန်ဖတ်ရန်..."
                  className="w-44 pl-9 pr-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
              </div>
              <button
                type="submit"
                className="px-3 bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
              >
                စကန်
              </button>
            </form>
          </div>

          {/* Categories Tab */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 p-5 overflow-y-auto bg-neutral-50/50">
          {filteredProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-neutral-400">
              <p className="font-semibold">ကိုက်ညီသော စာရေးကိရိယာ မရှိပါ</p>
              <p className="text-xs mt-1">အခြားစကားလုံးဖြင့် ထပ်မံရှာဖွေကြည့်ပါ</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((prod) => {
                const isLowStock = prod.stock <= prod.minStock;
                return (
                  <div
                    key={prod.id}
                    className={`bg-white rounded-xl border p-4 shadow-sm flex flex-col justify-between transition-all hover:shadow-md cursor-pointer ${
                      isLowStock ? 'border-amber-200/80 bg-amber-50/10' : 'border-neutral-200/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-neutral-400">
                        <span>{prod.code}</span>
                        <span className={`px-1.5 py-0.5 rounded font-bold ${
                          isLowStock ? 'bg-amber-100 text-amber-800' : 'bg-neutral-100 text-neutral-600'
                        }`}>
                          ကျန် {prod.stock} {prod.unit}
                        </span>
                      </div>
                      <h4 className="font-bold text-neutral-900 text-sm mt-2 line-clamp-2 min-h-[2.5rem]">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-neutral-400 font-medium mt-1">{prod.category}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-neutral-100 flex flex-col gap-1.5">
                      <button
                        onClick={() => addToCart(prod, 'retail')}
                        className="w-full flex items-center justify-between text-left px-2.5 py-1.5 bg-neutral-50 hover:bg-neutral-900 hover:text-white rounded-lg transition-all group"
                      >
                        <span className="text-[11px] font-bold text-neutral-500 group-hover:text-neutral-300">လက်လီရောင်းစျေး</span>
                        <span className="text-xs font-bold text-neutral-900 group-hover:text-white">
                          {prod.retailPrice.toLocaleString()} MMK
                        </span>
                      </button>

                      <button
                        onClick={() => addToCart(prod, 'wholesale')}
                        className="w-full flex items-center justify-between text-left px-2.5 py-1.5 bg-neutral-50 hover:bg-neutral-900 hover:text-white rounded-lg transition-all group"
                      >
                        <span className="text-[11px] font-bold text-neutral-500 group-hover:text-neutral-300">လက်ကားရောင်းစျေး</span>
                        <span className="text-xs font-bold text-neutral-900 group-hover:text-white">
                          {prod.wholesalePrice.toLocaleString()} MMK
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Current Cart */}
      <div className="w-96 bg-white rounded-xl border border-neutral-200 shadow-sm flex flex-col h-full overflow-hidden shrink-0">
        {/* Cart Header */}
        <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-neutral-900" />
            <h3 className="font-bold text-neutral-950">ရွေးချယ်ထားသောစာရင်း</h3>
            <span className="px-2 py-0.5 bg-neutral-900 text-white rounded-full text-xs font-bold font-mono">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          {cart.length > 0 && (
            <button
              onClick={() => setCart([])}
              className="text-xs text-red-600 font-bold hover:text-red-700 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> ပယ်ဖျက်
            </button>
          )}
        </div>

        {/* Customer Selector */}
        <div className="p-4 border-b border-neutral-200 bg-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-neutral-500 flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> ဝယ်သူရွေးချယ်ရန်
            </span>
            <button
              onClick={() => setShowNewCustModal(true)}
              className="text-xs text-neutral-900 font-bold hover:underline"
            >
              + ဝယ်သူအသစ်ထည့်ရန်
            </button>
          </div>
          <select
            value={selectedCustomer.id}
            onChange={(e) => {
              const cust = customers.find((c) => c.id === e.target.value);
              if (cust) setSelectedCustomer(cust);
            }}
            className="w-full p-2 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:outline-none"
          >
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} {c.phone !== 'N/A' ? `(${c.phone})` : ''}
              </option>
            ))}
          </select>
          {selectedCustomer.id !== 'cust-default' && (
            <div className="mt-2 flex justify-between text-[11px] text-neutral-500 font-medium bg-neutral-50 p-2 rounded border border-neutral-100">
              <span>စုဆောင်းရမှတ်: {selectedCustomer.points} မှတ်</span>
              {selectedCustomer.creditBalance > 0 && (
                <span className="text-red-600 font-bold">အကြွေးကျန်: {selectedCustomer.creditBalance.toLocaleString()} MMK</span>
              )}
            </div>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto divide-y divide-neutral-100 p-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-neutral-400 py-12">
              <ShoppingCart className="w-12 h-12 text-neutral-200 mb-2" />
              <p className="font-semibold text-sm">လှည်းထဲမှာ ပစ္စည်းမရှိသေးပါ</p>
              <p className="text-xs">ရောင်းချလိုသော ပစ္စည်းကို နှိပ်ပါ</p>
            </div>
          ) : (
            cart.map((item, index) => {
              const price = item.priceType === 'retail' ? item.product.retailPrice : item.product.wholesalePrice;
              return (
                <div key={index} className="py-3 px-2 flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h5 className="text-xs font-bold text-neutral-800 line-clamp-2">{item.product.name}</h5>
                      <span className="text-[10px] text-neutral-400 font-mono">
                        {item.product.code} | {item.product.unit}
                      </span>
                    </div>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-neutral-400 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Price Toggler badge */}
                    <button
                      onClick={() => toggleItemPriceType(index)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded transition-all ${
                        item.priceType === 'retail'
                          ? 'bg-blue-50 text-blue-600 border border-blue-200'
                          : 'bg-green-50 text-green-700 border border-green-200'
                      }`}
                    >
                      {item.priceType === 'retail' ? 'လက်လီ' : 'လက်ကား'}
                    </button>

                    <div className="flex items-center gap-1 bg-neutral-100 rounded-lg p-0.5 border border-neutral-200">
                      <button
                        onClick={() => updateQuantity(index, -1)}
                        className="p-1 hover:bg-white rounded transition-colors"
                      >
                        <Minus className="w-3 h-3 text-neutral-600" />
                      </button>
                      <span className="text-xs font-bold text-neutral-800 w-8 text-center font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(index, 1)}
                        className="p-1 hover:bg-white rounded transition-colors"
                      >
                        <Plus className="w-3 h-3 text-neutral-600" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-neutral-900 font-mono">
                      {(price * item.quantity).toLocaleString()} MMK
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pricing Calculation Form */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50/50 space-y-2 text-xs font-semibold text-neutral-600">
          <div className="flex justify-between">
            <span>စုစုပေါင်းကုန်ကျငွေ</span>
            <span className="text-neutral-900 font-bold font-mono">{subtotal.toLocaleString()} MMK</span>
          </div>

          {/* Quick Discount box */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Percent className="w-3.5 h-3.5 text-neutral-500" /> လျှော့စျေး (MMK)
            </span>
            <input
              type="number"
              value={discountAmount || ''}
              onChange={(e) => setDiscountAmount(Math.max(0, Number(e.target.value)))}
              placeholder="0"
              className="w-24 text-right p-1 border border-neutral-200 rounded text-xs bg-white font-mono"
            />
          </div>

          <div className="flex justify-between text-sm text-neutral-900 font-bold pt-2 border-t border-neutral-200">
            <span>ကျသင့်ငွေ စုစုပေါင်း</span>
            <span className="text-lg text-neutral-950 font-extrabold font-mono">{total.toLocaleString()} MMK</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            if (cart.length === 0) return;
            setShowCheckout(true);
          }}
          disabled={cart.length === 0}
          className={`w-full py-4 text-center font-bold text-sm tracking-wide transition-all ${
            cart.length === 0
              ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
              : 'bg-neutral-900 text-white hover:bg-neutral-800 active:scale-[0.99]'
          }`}
        >
          ငွေချေစနစ်သို့ သွားရန်
        </button>
      </div>

      {/* MODAL 1: CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl border border-neutral-200 max-w-md w-full overflow-hidden shadow-2xl animate-in fade-in-50 zoom-in-95 duration-150">
            <div className="p-5 border-b border-neutral-200 flex items-center justify-between">
              <h3 className="font-bold text-lg text-neutral-900 flex items-center gap-2">
                <Calculator className="w-5 h-5" /> ငွေချေယူခြင်း
              </h3>
              <button
                onClick={() => setShowCheckout(false)}
                className="text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Grand Total banner */}
              <div className="bg-neutral-900 text-white p-4 rounded-xl text-center">
                <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">ကျသင့်ငွေ စုစုပေါင်း</p>
                <h4 className="text-2xl font-black mt-1 font-mono">{total.toLocaleString()} MMK</h4>
              </div>

              {/* Payment Type Selection */}
              <div>
                <label className="text-xs font-bold text-neutral-500 uppercase block mb-2">ငွေချေမှုပုံစံ</label>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    onClick={() => setPaymentType('cash')}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      paymentType === 'cash'
                        ? 'border-neutral-900 bg-neutral-50 text-neutral-950 ring-1 ring-neutral-900'
                        : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                    }`}
                  >
                    <span className="text-lg">💵</span> ငွေသား
                  </button>

                  <button
                    onClick={() => setPaymentType('mobile')}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      paymentType === 'mobile'
                        ? 'border-neutral-900 bg-neutral-50 text-neutral-950 ring-1 ring-neutral-900'
                        : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                    }`}
                  >
                    <span className="text-lg">📱</span> မိုဘိုင်းပေးချေမှု
                  </button>

                  <button
                    onClick={() => {
                      if (selectedCustomer.id === 'cust-default') {
                        alert('အကြွေးရောင်းရန်အတွက် ဝယ်သူနာမည် သီးသန့်ရွေးချယ်ရပါမည်။');
                        return;
                      }
                      setPaymentType('credit');
                    }}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      selectedCustomer.id === 'cust-default' ? 'opacity-50 cursor-not-allowed' : ''
                    } ${
                      paymentType === 'credit'
                        ? 'border-neutral-900 bg-neutral-50 text-neutral-950 ring-1 ring-neutral-900'
                        : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                    }`}
                  >
                    <span className="text-lg">📝</span> အကြွေးမှတ်မည်
                  </button>
                </div>
              </div>

              {/* Details of Payment */}
              {paymentType === 'cash' && (
                <div className="space-y-3 bg-neutral-50 p-4 rounded-xl border border-neutral-150">
                  <div>
                    <label className="text-xs font-bold text-neutral-500 block mb-1">ဝယ်သူထံမှလက်ခံရရှိငွေ (MMK)</label>
                    <input
                      type="number"
                      value={receivedAmount}
                      onChange={(e) => setReceivedAmount(e.target.value)}
                      placeholder={total.toString()}
                      className="w-full p-2.5 border border-neutral-200 bg-white rounded-lg font-bold font-mono text-sm"
                    />
                  </div>

                  {/* Fast cash helper bills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[subtotal, 5000, 10000, 20000, 50000, 100000].map((bill) => {
                      if (bill < total) return null;
                      return (
                        <button
                          key={bill}
                          type="button"
                          onClick={() => setReceivedAmount(bill.toString())}
                          className="px-2.5 py-1 bg-white border border-neutral-200 rounded text-xs font-bold font-mono text-neutral-700 hover:bg-neutral-50"
                        >
                          {bill.toLocaleString()}
                        </button>
                      );
                    })}
                  </div>

                  {/* Change amount */}
                  {Number(receivedAmount) > total && (
                    <div className="flex justify-between items-center text-xs font-bold pt-2 border-t border-neutral-200 text-green-700">
                      <span>ပြန်အမ်းငွေ:</span>
                      <span className="text-lg font-extrabold font-mono">{(Number(receivedAmount) - total).toLocaleString()} MMK</span>
                    </div>
                  )}
                </div>
              )}

              {paymentType === 'mobile' && (
                <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-150">
                  <label className="text-xs font-bold text-neutral-500 block mb-1">မိုဘိုင်းဝန်ဆောင်မှုရွေးချယ်ပါ</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['KBZPay', 'WaveMoney', 'CBPay'].map((prov) => (
                      <button
                        key={prov}
                        onClick={() => setMobileProvider(prov)}
                        className={`py-2 border rounded-lg text-xs font-bold text-center ${
                          mobileProvider === prov
                            ? 'bg-neutral-900 text-white'
                            : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                        }`}
                      >
                        {prov}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 text-center py-2 border border-dashed border-neutral-300 rounded-lg bg-white flex flex-col items-center">
                    <QrCode className="w-16 h-16 text-neutral-700" />
                    <span className="text-[10px] text-neutral-400 font-bold mt-1">ဆိုင် Qrcode စကန်ဖတ်ပြီး ငွေလွှဲပါ</span>
                  </div>
                </div>
              )}

              {paymentType === 'credit' && (
                <div className="p-4 bg-red-50 text-red-800 rounded-xl border border-red-100 text-xs font-medium space-y-1">
                  <p className="font-bold">⚠️ သတိပြုရန်</p>
                  <p>ကျသင့်ငွေ {total.toLocaleString()} MMK ကို {selectedCustomer.name} ၏ အကြွေးစာရင်းထဲသို့ ပေါင်းထည့်မှတ်တမ်းတင်သွားမည်ဖြစ်ပါသည်။</p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-3">
              <button
                onClick={() => setShowCheckout(false)}
                className="flex-1 py-2.5 border border-neutral-200 bg-white text-neutral-700 text-xs font-bold rounded-lg hover:bg-neutral-100 transition-colors"
              >
                မလုပ်တော့ပါ
              </button>
              <button
                onClick={handleCheckoutSubmit}
                className="flex-1 py-2.5 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4" /> ရောင်းချမှုပြီးပြည့်စုံမည်
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: PRINT RECEIPT MODAL (INVOICE PREVIEW) */}
      {completedSale && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-neutral-200 flex flex-col max-h-[85vh]">
            <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
              <h3 className="font-bold text-sm text-neutral-900 flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> အရောင်းပြေစာ (Invoice)
              </h3>
              <button
                onClick={() => setCompletedSale(null)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Print ready receipt container */}
            <div className="flex-1 overflow-y-auto p-6 font-mono text-xs text-neutral-800 space-y-4">
              <div className="text-center">
                <h4 className="font-bold text-sm text-neutral-950 uppercase tracking-wider">Stationery POS</h4>
                <p className="text-[10px] text-neutral-500">အမှတ် ၂၅၊ လသာလမ်း၊ ရန်ကုန်မြို့။</p>
                <p className="text-[10px] text-neutral-500 font-mono">ဖုန်း: 09450011223</p>
                <div className="my-3 border-t border-dashed border-neutral-300"></div>
                <p className="text-left"><strong>ပြေစာနံပါတ်:</strong> {completedSale.invoiceNo}</p>
                <p className="text-left"><strong>နေ့စွဲ:</strong> {new Date(completedSale.date).toLocaleString()}</p>
                <p className="text-left"><strong>အရောင်းဝန်ထမ်း:</strong> ဆိုင်မှူး (ရုံးချုပ်)</p>
                <p className="text-left"><strong>ဝယ်ယူသူ:</strong> {customers.find(c => c.id === completedSale.customerId)?.name || 'ပြင်ပဝယ်သူ'}</p>
              </div>

              <div className="border-t border-dashed border-neutral-300 my-2"></div>

              {/* Items */}
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-dashed border-neutral-300 text-neutral-500 font-bold">
                    <th className="py-1">ပစ္စည်းအမည်</th>
                    <th className="text-center py-1">အရေအတွက်</th>
                    <th className="text-right py-1">စုစုပေါင်း</th>
                  </tr>
                </thead>
                <tbody>
                  {completedSale.items.map((item, idx) => {
                    const price = item.priceType === 'retail' ? item.product.retailPrice : item.product.wholesalePrice;
                    return (
                      <tr key={idx} className="border-b border-neutral-100">
                        <td className="py-2 pr-2">
                          <div className="font-bold text-neutral-900">{item.product.name}</div>
                          <div className="text-[9px] text-neutral-400">@ {price.toLocaleString()} ({item.priceType === 'retail' ? 'လက်လီ' : 'လက်ကား'})</div>
                        </td>
                        <td className="text-center py-2">{item.quantity} {item.product.unit}</td>
                        <td className="text-right py-2 font-bold font-mono">{ (price * item.quantity).toLocaleString() }</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="border-t border-dashed border-neutral-300 my-2"></div>

              {/* Breakdown */}
              <div className="space-y-1.5 text-right font-semibold">
                <div className="flex justify-between">
                  <span>ကုန်ပစ္စည်းတန်ဖိုး:</span>
                  <span className="font-mono">{completedSale.subtotal.toLocaleString()} MMK</span>
                </div>
                {completedSale.discount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>လျှော့စျေး:</span>
                    <span className="font-mono">-{completedSale.discount.toLocaleString()} MMK</span>
                  </div>
                )}
                {completedSale.tax > 0 && (
                  <div className="flex justify-between">
                    <span>အခွန် (5%):</span>
                    <span className="font-mono">+{completedSale.tax.toLocaleString()} MMK</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-950 font-bold text-sm border-t border-dashed border-neutral-300 pt-2">
                  <span>ကျသင့်ငွေ စုစုပေါင်း:</span>
                  <span className="font-mono">{completedSale.total.toLocaleString()} MMK</span>
                </div>
              </div>

              <div className="border-t border-dashed border-neutral-300 my-2"></div>

              <div className="text-center space-y-1">
                <p className="font-bold text-neutral-900">ပေးချေမှုပုံစံ: {
                  completedSale.paymentType === 'cash' ? 'ငွေသား (Cash)' :
                  completedSale.paymentType === 'mobile' ? `မိုဘိုင်းလ်ဝန်ဆောင်မှု (${completedSale.mobileProvider})` : 'အကြွေးစာရင်းသွင်းခြင်း (Credit)'
                }</p>
                {completedSale.paymentType === 'cash' && (
                  <>
                    <p className="text-[10px]">လက်ခံရရှိငွေ: {completedSale.receivedAmount.toLocaleString()} MMK</p>
                    <p className="text-[10px] text-green-700 font-bold">ပြန်အမ်းငွေ: {completedSale.changeAmount.toLocaleString()} MMK</p>
                  </>
                )}
                <p className="text-[11px] text-neutral-500 pt-3">ဝယ်ယူအားပေးမှုကို အထူးကျေးဇူးတင်ရှိပါသည်!</p>
                <p className="text-[9px] text-neutral-400">စနစ်သုံးဆော့ဖ်ဝဲ: Stationery POS</p>
              </div>
            </div>

            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-2">
              <button
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2 bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-bold rounded-lg transition-colors"
              >
                🖨️ ပြေစာပုံနှိပ်ထုတ်မည်
              </button>
              <button
                onClick={() => setCompletedSale(null)}
                className="flex-1 py-2 bg-neutral-100 text-neutral-700 hover:bg-neutral-200 text-xs font-bold rounded-lg transition-colors text-center"
              >
                ပိတ်မည်
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: ADD NEW CUSTOMER INLINE */}
      {showNewCustModal && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleCreateCustomer}
            className="bg-white rounded-xl border border-neutral-200 max-w-sm w-full overflow-hidden shadow-xl"
          >
            <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h4 className="font-bold text-sm text-neutral-900">ဝယ်သူအသစ်ထည့်ရန်</h4>
              <button
                type="button"
                onClick={() => setShowNewCustModal(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">အမည် <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={newCustName}
                  onChange={(e) => setNewCustName(e.target.value)}
                  placeholder="ဥပမာ - ဦးလှမင်း"
                  className="w-full p-2 border border-neutral-200 rounded text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ဖုန်းနံပါတ်</label>
                <input
                  type="tel"
                  value={newCustPhone}
                  onChange={(e) => setNewCustPhone(e.target.value)}
                  placeholder="ဥပမာ - 094500xxxxx"
                  className="w-full p-2 border border-neutral-200 rounded text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">လိပ်စာ</label>
                <textarea
                  value={newCustAddress}
                  onChange={(e) => setNewCustAddress(e.target.value)}
                  placeholder="လမ်း၊ ရပ်ကွက်၊ မြို့နယ်..."
                  className="w-full p-2 border border-neutral-200 rounded text-xs h-16 resize-none"
                />
              </div>
            </div>
            <div className="p-3 border-t border-neutral-200 bg-neutral-50 flex gap-2">
              <button
                type="button"
                onClick={() => setShowNewCustModal(false)}
                className="flex-1 py-1.5 border border-neutral-200 bg-white rounded text-xs font-bold"
              >
                မလုပ်တော့ပါ
              </button>
              <button
                type="submit"
                className="flex-1 py-1.5 bg-neutral-900 text-white rounded text-xs font-bold"
              >
                သိမ်းဆည်းမည်
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
