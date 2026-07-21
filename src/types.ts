export interface Product {
  id: string;
  code: string; // Barcode / Item Code
  name: string; // Product Name in Burmese
  category: string;
  retailPrice: number; // Retail price in MMK
  wholesalePrice: number; // Wholesale price in MMK
  stock: number;
  minStock: number; // Minimum stock alert level
  unit: string; // တန်ဆာ, ဘူး, ဒါဇင်, ချောင်း, ထုပ်
  supplierId: string;
}

export interface Category {
  id: string;
  name: string;
  itemCount: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  points: number;
  creditBalance: number; // အကြွေးကျန် MMK
}

export interface Supplier {
  id: string;
  name: string;
  contactName: string;
  phone: string;
  address: string;
  outstandingBalance: number; // ပေးရန်ကျန် MMK
}

export interface Expense {
  id: string;
  date: string;
  category: string; // လစာ, အိမ်ငှားခ, မီးဖိုး, သယ်ယူပို့ဆောင်ရေး, အထွေထွေ
  amount: number;
  description: string;
}

export interface SaleItem {
  product: Product;
  quantity: number;
  priceType: 'retail' | 'wholesale';
  customPrice?: number;
}

export interface Sale {
  id: string;
  invoiceNo: string;
  date: string;
  items: SaleItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentType: 'cash' | 'mobile' | 'credit';
  mobileProvider?: string; // KBZPay, CBPay, WavePay
  customerId?: string;
  receivedAmount: number;
  changeAmount: number;
}

// Initial Mock Data in Burmese
export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'ဗလာစာအုပ်နှင့် စာရေးစာအုပ်များ', itemCount: 12 },
  { id: 'cat-2', name: 'ဘောပင်နှင့် ခဲတံများ', itemCount: 18 },
  { id: 'cat-3', name: 'ပေတံနှင့် ခဲဖျက်များ', itemCount: 8 },
  { id: 'cat-4', name: 'ရုံးသုံးစာရေးကိရိယာများ', itemCount: 15 },
  { id: 'cat-5', name: 'ပန်းချီနှင့် ဒီဇိုင်းပစ္စည်းများ', itemCount: 10 },
  { id: 'cat-6', name: 'အထွေထွေအသုံးအဆောင်များ', itemCount: 6 },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    code: '89352100101',
    name: 'Double A A4 စက္ကူ (80gsm) - 500 ရွက်ထုပ်',
    category: 'ရုံးသုံးစာရေးကိရိယာများ',
    retailPrice: 12500,
    wholesalePrice: 11200,
    stock: 45,
    minStock: 10,
    unit: 'ထုပ်',
    supplierId: 'sup-1',
  },
  {
    id: 'prod-2',
    code: '89352100102',
    name: 'ကောလိပ် ဗလာစာအုပ် (၈၀ ရွက်) - ဒါဇင်',
    category: 'ဗလာစာအုပ်နှင့် စာရေးစာအုပ်များ',
    retailPrice: 8500,
    wholesalePrice: 7800,
    stock: 120,
    minStock: 20,
    unit: 'ဒါဇင်',
    supplierId: 'sup-2',
  },
  {
    id: 'prod-3',
    code: '89352100103',
    name: 'Pilot G2 ဂျယ်ဘောပင် 0.5mm (အပြာ)',
    category: 'ဘောပင်နှင့် ခဲတံများ',
    retailPrice: 2500,
    wholesalePrice: 2150,
    stock: 150,
    minStock: 30,
    unit: 'ချောင်း',
    supplierId: 'sup-1',
  },
  {
    id: 'prod-4',
    code: '89352100104',
    name: 'Stabilo Boss Textmarker Highlight (ဝါ)',
    category: 'ဘောပင်နှင့် ခဲတံများ',
    retailPrice: 3000,
    wholesalePrice: 2600,
    stock: 8,
    minStock: 15, // Low stock trigger
    unit: 'ချောင်း',
    supplierId: 'sup-3',
  },
  {
    id: 'prod-5',
    code: '89352100105',
    name: 'Deli ပေတံ စတီး (30cm / 12")',
    category: 'ပေတံနှင့် ခဲဖျက်များ',
    retailPrice: 1500,
    wholesalePrice: 1250,
    stock: 60,
    minStock: 12,
    unit: 'ချောင်း',
    supplierId: 'sup-2',
  },
  {
    id: 'prod-6',
    code: '89352100106',
    name: 'Faber-Castell 2B ခဲတံ (၁၂ ချောင်းဘူး)',
    category: 'ဘောပင်နှင့် ခဲတံများ',
    retailPrice: 4800,
    wholesalePrice: 4200,
    stock: 4,
    minStock: 10, // Low stock trigger
    unit: 'ဘူး',
    supplierId: 'sup-2',
  },
  {
    id: 'prod-7',
    code: '89352100107',
    name: 'Deli အပေါက်ဖောက်စက် ရုံးသုံး',
    category: 'ရုံးသုံးစာရေးကိရိယာများ',
    retailPrice: 7500,
    wholesalePrice: 6600,
    stock: 25,
    minStock: 5,
    unit: 'ခု',
    supplierId: 'sup-4',
  },
  {
    id: 'prod-8',
    code: '89352100108',
    name: 'Pentel ရေဆေးအစုံ ၁၂ ရောင်',
    category: 'ပန်းချီနှင့် ဒီဇိုင်းပစ္စည်းများ',
    retailPrice: 18500,
    wholesalePrice: 16800,
    stock: 15,
    minStock: 5,
    unit: 'ဘူး',
    supplierId: 'sup-3',
  },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'ဦးကျော်မင်း (သူရိယစာပေ)',
    phone: '09450011223',
    address: 'အမှတ် ၂၅၊ လသာလမ်း၊ ရန်ကုန်မြို့။',
    points: 350,
    creditBalance: 45000,
  },
  {
    id: 'cust-2',
    name: 'ဒေါ်လှလှဝင်း (ဉာဏ်လင်းကျောင်းသုံးပစ္စည်း)',
    phone: '09250112233',
    address: 'အမှတ် ၁၂၊ ဓမ္မစေတီလမ်း၊ ဗဟန်း၊ ရန်ကုန်မြို့။',
    points: 1200,
    creditBalance: 0,
  },
  {
    id: 'cust-3',
    name: 'မောင်ကောင်းခန့် (သုတစတိုး)',
    phone: '09798887766',
    address: 'အမှတ် ၅၄၊ လမ်း ၃၀၊ မန္တလေးမြို့။',
    points: 180,
    creditBalance: 120000,
  },
  {
    id: 'cust-default',
    name: 'ပြင်ပဝယ်သူ (Retail Customer)',
    phone: 'N/A',
    address: 'N/A',
    points: 0,
    creditBalance: 0,
  },
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    name: 'ကမ္ဘာဦးစာပေနှင့်စက္ကူ ဖြန့်ချိရေး',
    contactName: 'ဦးတင်မောင်',
    phone: '01224455',
    address: 'အမှတ် ၈၀၊ အနော်ရထာလမ်း၊ ရန်ကုန်မြို့။',
    outstandingBalance: 350000,
  },
  {
    id: 'sup-2',
    name: 'Deli Stationery Myanmar Official Dist.',
    contactName: 'မရွှေရည်ဦး',
    phone: '0942001122',
    address: 'စက်မှုဇုန် (၄)၊ လှိုင်သာယာ၊ ရန်ကုန်မြို့။',
    outstandingBalance: 0,
  },
  {
    id: 'sup-3',
    name: 'မိုးစက်ပွင့် စာရေးကိရိယာ လက်ကားဆိုင်',
    contactName: 'ဒေါ်ခင်မျိုးအေး',
    phone: '095111222',
    address: 'လမ်း ၃၁၊ ပန်းဘဲတန်း၊ ရန်ကုန်မြို့။',
    outstandingBalance: 180000,
  },
  {
    id: 'sup-4',
    name: 'Crown Import & Export Co., Ltd.',
    contactName: 'Mr. Tan',
    phone: '0996001122',
    address: 'ကမ်းနားလမ်း၊ လသာ၊ ရန်ကုန်မြို့။',
    outstandingBalance: 1200000,
  },
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    date: '2026-07-15',
    category: 'လစာ',
    amount: 350000,
    description: 'ဆိုင်ဝန်ထမ်း ကိုထွန်းထွန်း လစာပေးခြင်း',
  },
  {
    id: 'exp-2',
    date: '2026-07-16',
    category: 'မီးဖိုး',
    amount: 48000,
    description: 'ဆိုင်မီးခွန်ပေးဆောင်ခြင်း',
  },
  {
    id: 'exp-3',
    date: '2026-07-18',
    category: 'သယ်ယူပို့ဆောင်ရေး',
    amount: 25000,
    description: 'စက္ကူထုပ်များ သယ်ယူခ ကားခ',
  },
  {
    id: 'exp-4',
    date: '2026-07-19',
    category: 'အထွေထွေ',
    amount: 12000,
    description: 'ဆိုင်သုံး သန့်ရှင်းရေးပစ္စည်းဝယ်ယူခြင်း',
  },
];

export const INITIAL_SALES: Sale[] = [
  {
    id: 'sale-1',
    invoiceNo: 'INV-20260719-001',
    date: '2026-07-19T09:30:00-07:00',
    items: [
      {
        product: INITIAL_PRODUCTS[0], // Double A
        quantity: 5,
        priceType: 'wholesale',
      },
      {
        product: INITIAL_PRODUCTS[2], // Pilot Blue
        quantity: 12,
        priceType: 'wholesale',
      },
    ],
    subtotal: 81800,
    discount: 1800,
    tax: 0,
    total: 80000,
    paymentType: 'cash',
    customerId: 'cust-1',
    receivedAmount: 80000,
    changeAmount: 0,
  },
  {
    id: 'sale-2',
    invoiceNo: 'INV-20260719-002',
    date: '2026-07-19T10:45:00-07:00',
    items: [
      {
        product: INITIAL_PRODUCTS[1], // ဗလာစာအုပ်
        quantity: 2,
        priceType: 'retail',
      },
      {
        product: INITIAL_PRODUCTS[4], // Deli ပေတံ
        quantity: 3,
        priceType: 'retail',
      },
    ],
    subtotal: 21500,
    discount: 500,
    tax: 0,
    total: 21000,
    paymentType: 'mobile',
    mobileProvider: 'KBZPay',
    customerId: 'cust-2',
    receivedAmount: 21000,
    changeAmount: 0,
  },
  {
    id: 'sale-3',
    invoiceNo: 'INV-20260719-003',
    date: '2026-07-19T11:15:00-07:00',
    items: [
      {
        product: INITIAL_PRODUCTS[5], // Faber-Castell Pencil
        quantity: 1,
        priceType: 'retail',
      },
    ],
    subtotal: 4800,
    discount: 0,
    tax: 0,
    total: 4800,
    paymentType: 'cash',
    customerId: 'cust-default',
    receivedAmount: 5000,
    changeAmount: 200,
  },
];
