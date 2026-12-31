import React, { useState,useContext } from 'react';
import {NavLink} from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import {
  Search,
  Stethoscope,
  Pill,
  FlaskConical,
  Video,
  Calendar,
  ShieldCheck,
  Clock,
  Star,
  ArrowRight,
  HeartPulse,
  Baby,
  Brain,
  Eye,
  Bone,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  MapPin,
  Menu,
  X,
} from 'lucide-react';

const SPECIALTIES = [
  {
    name: 'General Practice',
    doctors: 42,
    icon: Stethoscope,
    description: 'Primary care, checkups & acute illnesses',
  },
  {
    name: 'Cardiology',
    doctors: 14,
    icon: HeartPulse,
    description: 'Heart health, hypertension & ECG reviews',
  },
  {
    name: 'Pediatrics',
    doctors: 23,
    icon: Baby,
    description: 'Infant, child & adolescent medical care',
  },
  {
    name: 'Mental Wellness',
    doctors: 19,
    icon: Brain,
    description: 'Confidential therapy & psychiatry sessions',
  },
  {
    name: 'Dermatology',
    doctors: 11,
    icon: Sparkles,
    description: 'Skin, hair & allergy consultations',
  },
  {
    name: 'Orthopedics',
    doctors: 9,
    icon: Bone,
    description: 'Joint pain, sports injuries & mobility',
  },
];

const FEATURED_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Wanjiku Njoroge',
    specialty: 'Consultant Physician',
    experience: '11 yrs exp',
    rating: 4.9,
    reviews: 184,
    fee: 2500,
    nextAvailable: 'Today, 2:30 PM',
    hospital: 'Nairobi Medical Plaza',
    initials: 'WN',
  },
  {
    id: 'doc-2',
    name: 'Dr. Brian Ochieng',
    specialty: 'Pediatrician',
    experience: '8 yrs exp',
    rating: 4.8,
    reviews: 142,
    fee: 2200,
    nextAvailable: 'Today, 4:00 PM',
    hospital: 'Westlands Care Clinic',
    initials: 'BO',
  },
  {
    id: 'doc-3',
    name: 'Dr. Amina Hassan',
    specialty: 'Dermatologist',
    experience: '9 yrs exp',
    rating: 5.0,
    reviews: 96,
    fee: 3000,
    nextAvailable: 'Tomorrow, 9:00 AM',
    hospital: 'Kilimani Specialist Centre',
    initials: 'AH',
  },
];

const POPULAR_MEDICINES = [
  {
    id: 'med-1',
    name: 'Panadol Extra Advance',
    pack: '24 Tablets',
    price: 320,
    tag: 'OTC',
  },
  {
    id: 'med-2',
    name: 'Vitamin D3 2000 IU + Zinc',
    pack: '60 Softgels',
    price: 1150,
    tag: 'Wellness',
  },
  {
    id: 'med-3',
    name: 'Cetirizine 10mg Relief',
    pack: '30 Tablets',
    price: 250,
    tag: 'OTC',
  },
  {
    id: 'med-4',
    name: 'Digital Infrared Thermometer',
    pack: '1 Unit',
    price: 2400,
    tag: 'Device',
  },
];

export default function TendHomePage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('doctors'); // 'doctors' | 'pharmacy'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {token} = useContext(ShopContext);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(searchType === 'doctors' ? '/doctors' : '/pharmacy', {
        query: searchQuery,
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <HeartPulse className="h-5 w-5" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Tend<span className="text-teal-600">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="/doctors" className="transition hover:text-teal-600">
              Find a Doctor
            </a>
            <a href="/pharmacy" className="transition hover:text-teal-600">
              Pharmacy
            </a>
            <a href="#specialties" className="transition hover:text-teal-600">
              Specialties
            </a>
            <a href="/contact" className="transition hover:text-teal-600">
              Contact Us
            </a>
            <a href="#how-it-works" className="transition hover:text-teal-600">
              Find your way
            </a>
          </nav>

          {/* Desktop Auth / CTA */}
          <div className="hidden items-center gap-3 md:flex">
            
            {
              token ? <NavLink to="/account" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 shadow-sm hover:bg-teal-700">
              profile
            </NavLink> :  <NavLink to="/auth0" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100">
              Sign In
            </NavLink>
            }
            
           
        
            <a
              href="/doctors"
              className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col space-y-3 text-sm font-medium text-slate-700">
              <a href="#doctors" onClick={() => setMobileMenuOpen(false)}>
                Find a Doctor
              </a>
              <a href="#pharmacy" onClick={() => setMobileMenuOpen(false)}>
                Pharmacy
              </a>
              <a href="#specialties" onClick={() => setMobileMenuOpen(false)}>
                Specialties
              </a>
              <a href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>
                How It Works
              </a>
              <div className="flex gap-3 pt-3">

                {
                  token ? <NavLink
                  to="/auth0"
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-center font-semibold text-slate-700"
                >
                <i className = "fa fa-user-circle"></i>
                </NavLink>
                :
                <NavLink
                  to="/auth0"
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-center font-semibold text-slate-700"
                >
                  Sign In
                </NavLink>
                }
                
                <NavLink
                  to="/doctors"
                  className="flex-1 rounded-xl bg-teal-600 py-2.5 text-center font-semibold text-white"
                >
                  Book Now
                </NavLink>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-teal-50/70 via-white to-slate-50 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Copy + Search */}
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                <span>Licensed Doctors &amp; Verified Pharmacy in One Place</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Healthcare that revolves around{' '}
                <span className="text-teal-600">you.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Book instant clinic or video appointments with verified specialists and get
                prescriptions or everyday medicines delivered straight to your doorstep.
              </p>

              {/* Unified Search Widget */}
              <form
                onSubmit={handleSearchSubmit}
                className="mt-8 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/50"
              >
                <div className="mb-2 flex gap-1 px-1 pt-1">
                  <button
                    type="button"
                    onClick={() => setSearchType('doctors')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      searchType === 'doctors'
                        ? 'bg-teal-600 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Stethoscope className="h-3.5 w-3.5" />
                    Doctors &amp; Clinics
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchType('pharmacy')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      searchType === 'pharmacy'
                        ? 'bg-teal-600 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Pill className="h-3.5 w-3.5" />
                    Medicines &amp; Pharmacy
                  </button>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        searchType === 'doctors'
                          ? 'Search doctor name, specialty, or symptom...'
                          : 'Search Panadol, Amoxicillin, vitamins...'
                      }
                      className="w-full rounded-xl bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <span>Search</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Trust Metrics */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 sm:max-w-lg">
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">150+</p>
                  <p className="text-xs text-slate-500">Verified Specialists</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">&lt; 2 hrs</p>
                  <p className="text-xs text-slate-500">Nairobi Med Delivery</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">4.9/5</p>
                  <p className="text-xs text-slate-500">Patient Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Right Column: Quick-Action Care Cards */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                    <Video className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Available Now
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  Instant Video or Clinic Consultation
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Speak with a licensed doctor in minutes, get digital prescriptions, and
                  book follow-ups effortlessly.
                </p>
                <a
                  href="/doctors"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Book a Doctor <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <Pill className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    Free Delivery &gt; KES 2,500
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  Tend Online Pharmacy
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Order over-the-counter essentials or upload your prescription for fast,
                  pharmacist-verified dispatch.
                </p>
                <a
                  href="/pharmacy"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Browse Medicines <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section id="specialties" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Departments
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Consult by Medical Specialty
            </h2>
          </div>
          <a
            href="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
          >
            View all specialties <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={`/doctors?specialty=${encodeURIComponent(item.name)}`}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                      {item.doctors} doctors
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Top Doctors Section */}
      <section id="doctors" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-600">
                Top Rated Care
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Book an Appointment Today
              </h2>
            </div>
            <a
              href="/doctors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              See all doctors <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FEATURED_DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:border-teal-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-base font-bold text-white">
                      {doc.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{doc.name}</h3>
                      <p className="text-xs font-semibold text-teal-700">{doc.specialty}</p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <span>{doc.experience}</span>
                        <span>&bull;</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {doc.rating} ({doc.reviews})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      <span>{doc.hospital}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-teal-600" />
                      <span className="font-medium text-slate-800">
                        Next slot: {doc.nextAvailable}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <div>
                    <span className="text-xs text-slate-400">Consultation</span>
                    <p className="text-base font-extrabold text-slate-900">
                      KES {doc.fee.toLocaleString()}
                    </p>
                  </div>
                  <a
                    href={`/book/${doc.id}`}
                    className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-600"
                  >
                    Book Visit
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pharmacy Preview Section */}
      <section id="pharmacy" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-8 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-200">
                <Pill className="h-3.5 w-3.5" />
                Tend Pharmacy
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Refill prescriptions or shop everyday health essentials
              </h2>
              <p className="mt-2 text-sm text-teal-100/90">
                Genuine medications dispensed by licensed pharmacists with fast M-Pesa
                checkout and same-day delivery.
              </p>
            </div>
            <a
              href="/pharmacy"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition hover:bg-teal-50"
            >
              <span>Open Full Pharmacy</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {POPULAR_MEDICINES.map((med) => (
              <div
                key={med.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xs"
              >
                <div>
                  <span className="rounded bg-teal-400/20 px-2 py-0.5 text-[11px] font-semibold text-teal-200">
                    {med.tag}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-white">{med.name}</h3>
                  <p className="text-xs text-teal-100/75">{med.pack}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-sm font-extrabold text-white">
                    KES {med.price.toLocaleString()}
                  </span>
                  <a
                    href="/pharmacy"
                    className="rounded-lg bg-teal-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-400"
                  >
                    Buy
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Simple Process
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Care in Three Easy Steps
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Choose a Doctor or Medicine',
                desc: 'Filter specialists by availability and fee, or search our verified pharmacy catalog.',
                icon: Search,
              },
              {
                step: '02',
                title: 'Book Slot or Upload Rx',
                desc: 'Confirm an in-person or video visit, or attach your prescription at pharmacy checkout.',
                icon: Calendar,
              },
              {
                step: '03',
                title: 'Get Treated & Delivered',
                desc: 'Receive digital consultation notes and doorstep delivery of your medication.',
                icon: CheckCircle2,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-200">{item.step}</span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
                  <HeartPulse className="h-4 w-4" />
                </div>
                <span className="text-xl font-extrabold text-white">
                  Tend<span className="text-teal-500">.</span>
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Modern outpatient consultations, verified prescriptions, and fast pharmacy
                delivery.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Patients
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="/doctors" className="hover:text-white">
                    Find a Doctor
                  </a>
                </li>
                <li>
                  <a href="/pharmacy" className="hover:text-white">
                    Order Medicine
                  </a>
                </li>
                <li>
                  <a href="/appointments" className="hover:text-white">
                    My Appointments
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                For Providers
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="/doctor/login" className="hover:text-white">
                    Doctor Portal
                  </a>
                </li>
                <li>
                  <a href="/admin" className="hover:text-white">
                    Admin Dashboard
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                24/7 Care Desk
              </h4>
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                <PhoneCall className="h-4 w-4 text-teal-500" />
                <span>+254 700 000 000</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                For medical emergencies, call your local emergency service immediately.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Tend Healthcare. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}