import React, { useState, useMemo,useContext,useEffect } from 'react';
import axios from 'axios'
import {ShopContext} from "../context/ShopContext"
import {toast} from 'react-toastify'

import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  FileText,
  Pill,
  AlertCircle,
  CheckCircle2,
  X,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';

// Sample medicine catalog (replace with your API fetch)
const MEDICINES = [
  {
    id: 'med-101',
    name: 'Amoxicillin 500mg Capsules',
    genericName: 'Amoxicillin Trihydrate',
    category: 'Antibiotics',
    form: '20 Capsules',
    price: 450,
    requiresPrescription: true,
    inStock: true,
    manufacturer: 'Cosmos Ltd',
    description: 'Broad-spectrum penicillin antibiotic for bacterial infections.',
  },
  {
    id: 'med-102',
    name: 'Panadol Extra Advance',
    genericName: 'Paracetamol 500mg + Caffeine 65mg',
    category: 'Pain & Fever',
    form: '24 Tablets',
    price: 320,
    requiresPrescription: false,
    inStock: true,
    manufacturer: 'GSK',
    description: 'Fast-acting relief for headaches, toothaches, and mild fever.',
  },
  {
    id: 'med-103',
    name: 'Cetirizine 10mg',
    genericName: 'Cetirizine Hydrochloride',
    category: 'Allergy & Cold',
    form: '30 Tablets',
    price: 250,
    requiresPrescription: false,
    inStock: true,
    manufacturer: 'Dawa Life Sciences',
    description: '24-hour non-drowsy relief for hay fever, sneezing, and hives.',
  },
  {
    id: 'med-104',
    name: 'Metformin 850mg',
    genericName: 'Metformin Hydrochloride',
    category: 'Chronic Care',
    form: '30 Tablets',
    price: 680,
    requiresPrescription: true,
    inStock: true,
    manufacturer: 'Merck',
    description: 'First-line oral medication for Type 2 diabetes blood sugar control.',
  },
  {
    id: 'med-105',
    name: 'Vitamin D3 2000 IU + Zinc',
    genericName: 'Cholecalciferol & Zinc Gluconate',
    category: 'Vitamins & Supplements',
    form: '60 Softgels',
    price: 1150,
    requiresPrescription: false,
    inStock: true,
    manufacturer: 'HealthAid',
    description: 'Daily immune system and bone health support.',
  },
  {
    id: 'med-106',
    name: 'Ventolin Evohaler 100mcg',
    genericName: 'Salbutamol Sulfate',
    category: 'Respiratory',
    form: '200 Metered Doses',
    price: 890,
    requiresPrescription: true,
    inStock: false,
    manufacturer: 'GSK',
    description: 'Quick-relief bronchodilator inhaler for asthma and bronchospasm.',
  },
  {
    id: 'med-107',
    name: 'Omeprazole 20mg',
    genericName: 'Omeprazole Delayed-Release',
    category: 'Digestive Health',
    form: '14 Capsules',
    price: 380,
    requiresPrescription: false,
    inStock: true,
    manufacturer: 'Beta Healthcare',
    description: 'Proton pump inhibitor for acid reflux, heartburn, and ulcers.',
  },
  {
    id: 'med-108',
    name: 'Digital Infrared Thermometer',
    genericName: 'Non-Contact Clinical Thermometer',
    category: 'First Aid & Devices',
    form: '1 Unit',
    price: 2400,
    requiresPrescription: false,
    inStock: true,
    manufacturer: 'Omron',
    description: '1-second forehead temperature reading with fever alert.',
  },
];

const CATEGORIES = [
  'All',
  'Pain & Fever',
  'Antibiotics',
  'Allergy & Cold',
  'Chronic Care',
  'Digestive Health',
  'Respiratory',
  'Vitamins & Supplements',
  'First Aid & Devices',
  'Contraceptives',
  'Skin Care',
];

export default function PharmacyPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [rxFilter, setRxFilter] = useState('all'); // 'all' | 'otc' | 'rx'
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [prescriptionFile, setPrescriptionFile] = useState(null);
  const [medicines,setMedicines] = useState([])

  const {backendUrl} = useContext(ShopContext)

  const fetchMedicines =async()=>{
    try{
      const response = await axios.get(backendUrl + '/api/meds/all')

      if(response.data.success)
      {
        setMedicines(response.data.medicines)
        console.log(medicines)
      }else
      {
        toast.error(response.data.message)
      }

    }catch(error)
    {
        console.log(error)
    }
  }

  useEffect(()=>{
    fetchMedicines();
  },[medicines])




  // Filtered medicine list
  const filteredMedicines = useMemo(() => {
    return MEDICINES.filter((med) => {
      const matchesCategory =
        selectedCategory === 'All' || med.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        med.name.toLowerCase().includes(query) ||
        med.genericName.toLowerCase().includes(query) ||
        med.category.toLowerCase().includes(query);

      const matchesRx =
        rxFilter === 'all' ||
        (rxFilter === 'otc' && !med.requiresPrescription) ||
        (rxFilter === 'rx' && med.requiresPrescription);

      return matchesCategory && matchesSearch && matchesRx;
    });
  }, [searchQuery, selectedCategory, rxFilter]);

  // Cart helpers
  const addToCart = (medicine) => {
    if (!medicine.inStock) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === medicine.id);
      if (existing) {
        return prev.map((item) =>
          item.id === medicine.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...medicine, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const getItemQty = (id) => cart.find((item) => item.id === id)?.qty || 0;

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 0 ? (subtotal >= 2500 ? 0 : 200) : 0;
  const cartHasRxItems = cart.some((item) => item.requiresPrescription);

  const handleCheckout = () => {
    if (cartHasRxItems && !prescriptionFile) {
      alert('Please attach a valid doctor prescription for Rx items in your cart.');
      return;
    }
    // Wire this payload to your Express / MongoDB orders endpoint
    const orderPayload = {
      items: cart.map(({ id, name, qty, price, requiresPrescription }) => ({
        medicineId: id,
        name,
        qty,
        price,
        requiresPrescription,
      })),
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      prescriptionAttached: Boolean(prescriptionFile),
    };
    console.log('Submitting pharmacy order:', orderPayload);
    alert(`Order placed! Total: KES ${(subtotal + deliveryFee).toLocaleString()}`);
    setCart([]);
    setPrescriptionFile(null);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Pharmacy Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <Pill className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Online Pharmacy
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                Licensed medications &bull; Same-day dispatch &bull; Pharmacist verified
              </p>
            </div>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden max-w-md flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by medicine, generic name, or condition..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
            </div>
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-teal-500 px-1.5 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-slate-100 px-4 py-3 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search medicines or generics..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-teal-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Trust & Prescription Banner */}
        <div className="mb-6 grid gap-4 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 via-white to-emerald-50 p-5 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">100% Genuine Stock</h2>
              <p className="text-xs text-slate-600">
                Sourced directly from licensed pharmaceutical distributors.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Easy Prescription Upload</h2>
              <p className="text-xs text-slate-600">
                Attach your doctor&apos;s Rx at checkout for restricted medicines.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Free Delivery Over KES 2,500</h2>
              <p className="text-xs text-slate-600">
                Discreet, temperature-safe doorstep delivery.
              </p>
            </div>
          </div>
        </div>

        {/* Category Pills + Rx Filter */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    active
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:text-teal-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* OTC vs Prescription Filter */}
          <div className="flex items-center gap-2 self-start lg:self-auto">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-medium">
              {[
                { key: 'all', label: 'All Items' },
                { key: 'otc', label: 'Over-the-Counter' },
                { key: 'rx', label: 'Prescription (Rx)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setRxFilter(tab.key)}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    rxFilter === tab.key
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            Showing <span className="font-semibold text-slate-900">{filteredMedicines.length}</span>{' '}
            {filteredMedicines.length === 1 ? 'product' : 'products'}
          </p>
          {(searchQuery || selectedCategory !== 'All' || rxFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setRxFilter('all');
              }}
              className="text-xs font-semibold text-teal-600 hover:text-teal-700"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Medicine Grid */}
        {filteredMedicines.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Pill className="mx-auto mb-3 h-10 w-10 text-slate-300" />
            <h3 className="text-base font-semibold text-slate-900">No matching medicines found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try searching by generic active ingredient or clearing your active filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMedicines.map((med) => {
              const qty = getItemQty(med.id);

              return (
                <div
                  key={med.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {med.category}
                      </span>

                      {med.requiresPrescription ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                          <FileText className="h-3 w-3" />
                          Rx Required
                        </span>
                      ) : (
                        <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                          OTC
                        </span>
                      )}
                    </div>

                    {/* Medicine Title & Generic */}
                    <h3 className="text-base font-bold text-slate-900">{med.name}</h3>
                    <p className="mt-0.5 text-xs font-medium text-teal-700">{med.genericName}</p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {med.description}
                    </p>
                  </div>

                  {/* Metadata + Price + Action */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
                      <span>Pack: {med.form}</span>
                      <span>{med.manufacturer}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs text-slate-400">KES </span>
                        <span className="text-lg font-extrabold text-slate-900">
                          {med.price.toLocaleString()}
                        </span>
                      </div>

                      {!med.inStock ? (
                        <span className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-400">
                          Out of Stock
                        </span>
                      ) : qty === 0 ? (
                        <button
                          onClick={() => addToCart(med)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-700 active:scale-[0.98]"
                        >
                          <Plus className="h-4 w-4" />
                          Add to Cart
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-2 py-1">
                          <button
                            onClick={() => updateQty(med.id, -1)}
                            aria-label="Decrease quantity"
                            className="rounded-lg p-1 text-teal-700 hover:bg-teal-100"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[20px] text-center text-xs font-bold text-teal-900">
                            {qty}
                          </span>
                          <button
                            onClick={() => updateQty(med.id, 1)}
                            aria-label="Increase quantity"
                            className="rounded-lg p-1 text-teal-700 hover:bg-teal-100"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Slide-Over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-teal-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Your Pharmacy Cart ({totalItems})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingCart className="mb-3 h-12 w-12 text-slate-200" />
                  <p className="text-sm font-semibold text-slate-900">Your cart is empty</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Add medicines or healthcare essentials to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-semibold text-slate-900">{item.name}</h4>
                          {item.requiresPrescription && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                              Rx
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          KES {item.price.toLocaleString()} &times; {item.qty}
                        </p>

                        <div className="mt-2.5 flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="rounded-md border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="rounded-md border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between gap-4">
                        <span className="text-sm font-bold text-slate-900">
                          KES {(item.price * item.qty).toLocaleString()}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Prescription Upload Box when Rx Items Exist */}
                  {cartHasRxItems && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <div className="flex-1">
                          <h4 className="text-xs font-bold text-amber-900">
                            Prescription Required
                          </h4>
                          <p className="mt-0.5 text-xs text-amber-800">
                            One or more items in your cart require a valid prescription (PDF, JPG, or PNG).
                          </p>
                          <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 shadow-xs ring-1 ring-amber-300 hover:bg-amber-100">
                            <FileText className="h-3.5 w-3.5" />
                            <span>
                              {prescriptionFile ? prescriptionFile.name : 'Upload Prescription'}
                            </span>
                            <input
                              type="file"
                              accept=".pdf,image/*"
                              className="hidden"
                              onChange={(e) => setPrescriptionFile(e.target.files?.[0] || null)}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Cart Footer / Checkout */}
            {cart.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 p-6">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>KES {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery</span>
                    <span>
                      {deliveryFee === 0 ? (
                        <span className="font-semibold text-teal-600">Free</span>
                      ) : (
                        `KES ${deliveryFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                    <span>Total</span>
                    <span>KES {(subtotal + deliveryFee).toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}