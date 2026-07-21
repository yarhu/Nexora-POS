import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, Filter, X, Tag } from 'lucide-react';
import { Product, Category, INITIAL_CATEGORIES } from '../types';

interface ProductsProps {
  products: Product[];
  categories: Category[];
  suppliers: { id: string; name: string }[];
  onAddProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onAddCategory: (category: Category) => void;
}

export default function Products({
  products,
  categories,
  suppliers,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onAddCategory,
}: ProductsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('အားလုံး');

  // Form State for Add/Edit Product
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formCode, setFormCode] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formRetailPrice, setFormRetailPrice] = useState<number>(0);
  const [formWholesalePrice, setFormWholesalePrice] = useState<number>(0);
  const [formStock, setFormStock] = useState<number>(0);
  const [formMinStock, setFormMinStock] = useState<number>(5);
  const [formUnit, setFormUnit] = useState('ထုပ်');
  const [formSupplierId, setFormSupplierId] = useState('');

  // Category Manage Form
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.code.includes(searchTerm);
      const matchCat = selectedCategory === 'အားလုံး' || p.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [products, searchTerm, selectedCategory]);

  const openAddProduct = () => {
    setEditingProduct(null);
    setFormCode(`89352${Math.floor(100000 + Math.random() * 900000)}`);
    setFormName('');
    setFormCategory(categories[0]?.name || '');
    setFormRetailPrice(0);
    setFormWholesalePrice(0);
    setFormStock(0);
    setFormMinStock(5);
    setFormUnit('ခု');
    setFormSupplierId(suppliers[0]?.id || '');
    setShowProductForm(true);
  };

  const openEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setFormCode(prod.code);
    setFormName(prod.name);
    setFormCategory(prod.category);
    setFormRetailPrice(prod.retailPrice);
    setFormWholesalePrice(prod.wholesalePrice);
    setFormStock(prod.stock);
    setFormMinStock(prod.minStock);
    setFormUnit(prod.unit);
    setFormSupplierId(prod.supplierId);
    setShowProductForm(true);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formCategory) return;

    const productData: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      code: formCode || `89352${Math.floor(100000 + Math.random() * 900000)}`,
      name: formName,
      category: formCategory,
      retailPrice: Number(formRetailPrice),
      wholesalePrice: Number(formWholesalePrice),
      stock: Number(formStock),
      minStock: Number(formMinStock),
      unit: formUnit,
      supplierId: formSupplierId,
    };

    if (editingProduct) {
      onEditProduct(productData);
    } else {
      onAddProduct(productData);
    }
    setShowProductForm(false);
  };

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName) return;

    const newCat: Category = {
      id: `cat-${Date.now()}`,
      name: newCategoryName,
      itemCount: 0,
    };

    onAddCategory(newCat);
    setNewCategoryName('');
    setShowCategoryForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Upper header controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">ထုတ်ကုန်ပစ္စည်းများ စီမံခန့်ခွဲမှု</h2>
          <p className="text-neutral-500 text-sm mt-0.5">ထုတ်ကုန်ပစ္စည်းများ စာရင်းသွင်းခြင်း၊ ဈေးနှုန်းသတ်မှတ်ခြင်းနှင့် ပြင်ဆင်ခြင်း</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowCategoryForm(true)}
            className="px-4 py-2 border border-neutral-200 bg-white hover:bg-neutral-50 rounded-lg text-sm font-semibold text-neutral-700 transition-colors flex items-center gap-1.5"
          >
            <Tag className="w-4 h-4 text-neutral-400" /> အမျိုးအစားအသစ်
          </button>
          <button
            onClick={openAddProduct}
            className="px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> ထုတ်ကုန်ပစ္စည်းအသစ်ထည့်ရန်
          </button>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ပစ္စည်းအမည် သို့မဟုတ် ဘာကုတ်ဖြင့် ရှာပါ..."
            className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-neutral-900"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-neutral-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-2 border border-neutral-200 bg-white rounded-lg text-xs font-semibold focus:outline-none text-neutral-700"
          >
            <option value="အားလုံး">အမျိုးအစား အားလုံး</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table Card */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold text-xs uppercase tracking-wider">
                <th className="p-4 w-28">ဘာကုတ်/ကုတ်</th>
                <th className="p-4">ထုတ်ကုန်အမည်</th>
                <th className="p-4">အမျိုးအစား</th>
                <th className="p-4 text-right">လက်လီစျေး (MMK)</th>
                <th className="p-4 text-right">လက်ကားစျေး (MMK)</th>
                <th className="p-4 text-center">လက်ကျန်/ယူနစ်</th>
                <th className="p-4 text-right">လုပ်ဆောင်ချက်</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-neutral-400 font-semibold">
                    သတ်မှတ်ချက်နှင့်ကိုက်ညီသော ထုတ်ကုန်ပစ္စည်း မတွေ့ရှိပါ။
                  </td>
                </tr>
              ) : (
                filteredProducts.map((prod) => {
                  const isLowStock = prod.stock <= prod.minStock;
                  return (
                    <tr key={prod.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="p-4 font-mono font-bold text-xs text-neutral-500">{prod.code}</td>
                      <td className="p-4">
                        <div className="font-bold text-neutral-900">{prod.name}</div>
                      </td>
                      <td className="p-4 text-xs font-semibold text-neutral-600">
                        <span className="px-2.5 py-1 bg-neutral-100 rounded-full">{prod.category}</span>
                      </td>
                      <td className="p-4 text-right font-bold font-mono text-neutral-900">
                        {prod.retailPrice.toLocaleString()}
                      </td>
                      <td className="p-4 text-right font-bold font-mono text-neutral-900">
                        {prod.wholesalePrice.toLocaleString()}
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            isLowStock
                              ? 'bg-red-50 text-red-600 border border-red-150'
                              : 'bg-green-50 text-green-700 border border-green-150'
                          }`}
                        >
                          {prod.stock} {prod.unit}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => openEditProduct(prod)}
                            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded transition-all"
                            title="ပြင်ဆင်ရန်"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('ဤပစ္စည်းအား စာရင်းမှ ဖျက်ပစ်ရန် သေချာပါသလား?')) {
                                onDeleteProduct(prod.id);
                              }
                            }}
                            className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded transition-all"
                            title="ဖျက်ဆီးရန်"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PRODUCT FORM MODAL */}
      {showProductForm && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleProductSubmit}
            className="bg-white rounded-2xl border border-neutral-200 max-w-xl w-full overflow-hidden shadow-2xl animate-in fade-in-50 zoom-in-95"
          >
            <div className="p-5 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <h3 className="font-bold text-neutral-900">
                {editingProduct ? 'ထုတ်ကုန်ပစ္စည်း ပြင်ဆင်ခြင်း' : 'ထုတ်ကုန်ပစ္စည်း အသစ်ထည့်သွင်းခြင်း'}
              </h3>
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2">
                <label className="text-xs font-bold text-neutral-500 block mb-1">ကုန်ပစ္စည်းအမည် <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Double A A4 စက္ကူ (80gsm)"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ဘာကုတ် (Barcode) / ပစ္စည်းကုတ်</label>
                <input
                  type="text"
                  value={formCode}
                  onChange={(e) => setFormCode(e.target.value)}
                  placeholder="89352100101"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ကုန်ပစ္စည်းအမျိုးအစား <span className="text-red-500">*</span></label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full p-2.5 border border-neutral-200 bg-white rounded-lg text-sm focus:outline-none"
                >
                  {categories.filter(c => c.name !== 'အားလုံး').map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">လက်လီရောင်းစျေး (MMK) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  required
                  value={formRetailPrice || ''}
                  onChange={(e) => setFormRetailPrice(Math.max(0, Number(e.target.value)))}
                  placeholder="0"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">လက်ကားရောင်းစျေး (MMK) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  required
                  value={formWholesalePrice || ''}
                  onChange={(e) => setFormWholesalePrice(Math.max(0, Number(e.target.value)))}
                  placeholder="0"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ပစ္စည်းလက်ကျန်ပမာဏ <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  required
                  value={formStock || ''}
                  onChange={(e) => setFormStock(Math.max(0, Number(e.target.value)))}
                  placeholder="0"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">အနည်းဆုံးထားရှိရန် သတိပေးချက်ပမာဏ</label>
                <input
                  type="number"
                  required
                  value={formMinStock || ''}
                  onChange={(e) => setFormMinStock(Math.max(0, Number(e.target.value)))}
                  placeholder="5"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">ရေတွက်ပုံယူနစ် (Unit) <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={formUnit}
                  onChange={(e) => setFormUnit(e.target.value)}
                  placeholder="ထုပ်/ချောင်း/ဘူး/ဒါဇင်"
                  className="w-full p-2.5 border border-neutral-200 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">အဓိကကုန်သွင်းသူ (Supplier)</label>
                <select
                  value={formSupplierId}
                  onChange={(e) => setFormSupplierId(e.target.value)}
                  className="w-full p-2.5 border border-neutral-200 bg-white rounded-lg text-sm focus:outline-none"
                >
                  <option value="">ကုန်သွင်းသူမရှိပါ</option>
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-3">
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                className="flex-1 py-2.5 border border-neutral-200 bg-white text-neutral-700 text-xs font-bold rounded-lg hover:bg-neutral-100"
              >
                မလုပ်တော့ပါ
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-neutral-800"
              >
                {editingProduct ? 'ပြင်ဆင်ချက်သိမ်းမည်' : 'စာရင်းသွင်းသိမ်းမည်'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CATEGORY FORM MODAL */}
      {showCategoryForm && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleCategorySubmit}
            className="bg-white rounded-xl border border-neutral-200 max-w-sm w-full overflow-hidden shadow-xl"
          >
            <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h4 className="font-bold text-sm text-neutral-900">အမျိုးအစားအသစ် သတ်မှတ်ရန်</h4>
              <button
                type="button"
                onClick={() => setShowCategoryForm(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">
              <label className="text-xs font-bold text-neutral-500 block mb-1">အမျိုးအစားအမည် <span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="ဥပမာ - ကတ်ထူနှင့်ကတ်ပြားများ"
                className="w-full p-2 border border-neutral-200 rounded text-xs focus:outline-none"
              />
            </div>
            <div className="p-3 border-t border-neutral-200 bg-neutral-50 flex gap-2">
              <button
                type="button"
                onClick={() => setShowCategoryForm(false)}
                className="flex-1 py-1.5 border border-neutral-200 bg-white rounded text-xs font-bold"
              >
                ပယ်ဖျက်
              </button>
              <button
                type="submit"
                className="flex-1 py-1.5 bg-neutral-900 text-white rounded text-xs font-bold"
              >
                ထည့်သွင်းမည်
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
