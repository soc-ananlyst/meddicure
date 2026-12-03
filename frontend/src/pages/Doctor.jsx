import React, { useState, useMemo } from 'react';
import {
  Search,
  Stethoscope,
  Video,
  Building2,
  Star,
  Clock,
  MapPin,
  Calendar,
  CheckCircle2,
  HeartPulse,
  ShieldCheck,
  X,
  ArrowRight,
  Menu,
  Filter,
} from 'lucide-react';

const DOCTORS = [
  {
    id: 'doc-101',
    name: 'Dr. Wanjiku Njoroge',
    specialty: 'General Practice',
    roleTitle: 'Consultant Physician & Family Medicine',
    experience: 11,
    rating: 4.9,
    reviews: 184,
    fee: 2500,
    clinic: 'Westlands Flagship Clinic',
    location: 'Westlands, Nairobi',
    modes: ['in-clinic', 'video'],
    availableToday: true,
    languages: ['English', 'Swahili'],
    bio: 'Focuses on preventive care, chronic hypertension, acute infections, and holistic family health.',
    slots: ['10:00 AM', '02:30 PM', '04:15 PM', '06:00 PM'],
    initials: 'WN',
  },
  {
    id: 'doc-102',
    name: 'Dr. Brian Ochieng',
    specialty: 'Pediatrics',
    roleTitle: 'Senior Pediatrician',
    experience: 8,
    rating: 4.8,
    reviews: 142,
    fee: 2200,
    clinic: 'Kilimani Care Hub',
    location: 'Kilimani, Nairobi',
    modes: ['in-clinic', 'video'],
    availableToday: true,
    languages: ['English', 'Swahili', 'Luo'],
    bio: 'Experienced in newborn wellness, childhood immunizations, respiratory care, and nutrition guidance.',
    slots: ['11:30 AM', '04:00 PM', '05:30 PM'],
    initials: 'BO',
  },
  {
    id: 'doc-103',
    name: 'Dr. Amina Hassan',
    specialty: 'Dermatology',
    roleTitle: 'Consultant Dermatologist',
    experience: 9,
    rating: 5.0,
    reviews: 96,
    fee: 3000,
    clinic: 'Kilimani Specialist Centre',
    location: 'Kilimani, Nairobi',
    modes: ['video', 'in-clinic'],
    availableToday: false,
    languages: ['English', 'Swahili', 'Arabic'],
    bio: 'Specializes in eczema, acne management, hyperpigmentation, allergic skin conditions, and teledermatology.',
    slots: ['09:00 AM', '10:45 AM', '01:30 PM', '03:15 PM'],
    initials: 'AH',
  },
  {
    id: 'doc-104',
    name: 'Dr. David Kamau',
    specialty: 'Cardiology',
    roleTitle: 'Clinical Cardiologist',
    experience: 14,
    rating: 4.9,
    reviews: 215,
    fee: 4000,
    clinic: 'Westlands Flagship Clinic',
    location: 'Westlands, Nairobi',
    modes: ['in-clinic'],
    availableToday: true,
    languages: ['English', 'Swahili'],
    bio: 'Dedicated to cardiovascular risk assessment, blood pressure control, palpitations, and ECG diagnostics.',
    slots: ['01:00 PM', '03:30 PM', '05:00 PM'],
    initials: 'DK',
  },
  {
    id: 'doc-105',
    name: 'Dr. Faith Mutua',
    specialty: 'Mental Wellness',
    roleTitle: 'Clinical Psychologist & Psychotherapist',
    experience: 7,
    rating: 4.9,
    reviews: 118,
    fee: 2800,
    clinic: 'Tend Telehealth',
    location: 'Online Video Session',
    modes: ['video'],
    availableToday: true,
    languages: ['English', 'Swahili'],
    bio: 'Provides confidential cognitive-behavioral therapy for burnout, anxiety, stress, and life transitions.',
    slots: ['12:00 PM', '03:00 PM', '05:00 PM', '07:00 PM'],
    initials: 'FM',
  },
  {
    id: 'doc-106',
    name: 'Dr. Samuel Kiprop',
    specialty: 'Orthopedics',
    roleTitle: 'Orthopedic & Sports Medicine Specialist',
    experience: 10,
    rating: 4.7,
    reviews: 89,
    fee: 3500,
    clinic: 'Upper Hill Medical Suite',
    location: 'Upper Hill, Nairobi',
    modes: ['in-clinic', 'video'],
    availableToday: false,
    languages: ['English', 'Swahili'],
    bio: 'Treats joint pain, ligament sprains, back strain, tendonitis, and post-injury rehabilitation.',
    slots: ['09:30 AM', '11:00 AM', '02:00 PM'],
    initials: 'SK',
  },
];

const SPECIALTIES = [
  'All',
  'General Practice',
  'Pediatrics',
  'Dermatology',
  'Cardiology',
  'Mental Wellness',
  'Orthopedics',
];

export default function TendDoctorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [visitModeFilter, setVisitModeFilter] = useState('all'); // 'all' | 'in-clinic' | 'video'
  const [todayOnly, setTodayOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating'); // 'rating' | 'fee-low' | 'experience'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Booking Modal State
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [bookingMode, setBookingMode] = useState('in-clinic');
  const [bookingDate, setBookingDate] = useState('2026-12-04');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [patientForm, setPatientForm] = useState({
    fullName: '',
    phone: '',
    reason: '',
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  const filteredDoctors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = DOCTORS.filter((doc) => {
      const matchesSpec =
        selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;

      const matchesSearch =
        !query ||
        doc.name.toLowerCase().includes(query) ||
        doc.specialty.toLowerCase().includes(query) ||
        doc.clinic.toLowerCase().includes(query) ||
        doc.bio.toLowerCase().includes(query);

      const matchesMode =
        visitModeFilter === 'all' || doc.modes.includes(visitModeFilter);

      const matchesToday = !todayOnly || doc.availableToday;

      return matchesSpec && matchesSearch && matchesMode && matchesToday;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'fee-low') return a.fee - b.fee;
      if (sortBy === 'experience') return b.experience - a.experience;
      return b.rating - a.rating || b.reviews - a.reviews;
    });
  }, [searchQuery, selectedSpecialty, visitModeFilter, todayOnly, sortBy]);

  const openBookingModal = (doc, preselectedSlot = '') => {
    setBookingDoctor(doc);
    setBookingMode(doc.modes.includes('in-clinic') ? 'in-clinic' : 'video');
    setSelectedSlot(preselectedSlot || doc.slots[0] || '');
    setBookingConfirmed(null);
  };

  const closeBookingModal = () => {
    setBookingDoctor(null);
    setBookingConfirmed(null);
    setPatientForm({ fullName: '', phone: '', reason: '' });
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!bookingDoctor || !selectedSlot) return;

    const reference = `APT-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      reference,
      doctorId: bookingDoctor.id,
      doctorName: bookingDoctor.name,
      mode: bookingMode,
      date: bookingDate,
      slot: selectedSlot,
      fee: bookingDoctor.fee,
      patient: patientForm,
    };

    console.log('Submitting doctor appointment:', payload);
    setBookingConfirmed(payload);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <HeartPulse className="h-5 w-5" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Tend<span className="text-teal-600">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="/" className="transition hover:text-teal-600">
              Home
            </a>
            <a href="/doctors" className="font-semibold text-teal-600">
              Find a Doctor
            </a>
            <a href="/pharmacy" className="transition hover:text-teal-600">
              Pharmacy
            </a>
            <a href="/contact" className="transition hover:text-teal-600">
              Contact
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/pharmacy"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Order Medicine
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col space-y-3 text-sm font-medium text-slate-700">
              <a href="/">Home</a>
              <a href="/doctors" className="font-semibold text-teal-600">
                Find a Doctor
              </a>
              <a href="/pharmacy">Pharmacy</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Search Header */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-teal-50/75 via-white to-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                Verified Specialists &bull; In-Clinic &amp; Video Visits
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Find &amp; Book a Doctor
              </h1>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Browse licensed physicians and specialists, pick an open time slot, and
                book an in-person or video consultation in seconds.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full max-w-md">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search doctor, specialty, symptom, or clinic..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>
            </div>
          </div>

          {/* Specialty Filter Pills */}
          <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
            {SPECIALTIES.map((spec) => {
              const active = selectedSpecialty === spec;
              return (
                <button
                  key={spec}
                  onClick={() => setSelectedSpecialty(spec)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    active
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:text-teal-700'
                  }`}
                >
                  {spec}
                </button>
              );
            })}
          </div>

          {/* Secondary Filter & Sort Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-4 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
                <Filter className="h-3.5 w-3.5 text-teal-600" />
                Visit Type:
              </span>
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 font-medium">
                {[
                  { id: 'all', label: 'All Visits' },
                  { id: 'in-clinic', label: 'In-Clinic' },
                  { id: 'video', label: 'Video Call' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setVisitModeFilter(opt.id)}
                    className={`rounded-lg px-3 py-1 transition ${
                      visitModeFilter === opt.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={todayOnly}
                  onChange={(e) => setTodayOnly(e.target.checked)}
                  className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span>Available Today</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 focus:border-teal-600 focus:outline-none"
              >
                <option value="rating">Highest Rated</option>
                <option value="fee-low">Lowest Fee</option>
                <option value="experience">Most Experienced</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors List */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            Showing{' '}
            <span className="font-bold text-slate-900">{filteredDoctors.length}</span>{' '}
            {filteredDoctors.length === 1 ? 'doctor' : 'doctors'}
          </p>
          {(searchQuery ||
            selectedSpecialty !== 'All' ||
            visitModeFilter !== 'all' ||
            todayOnly) && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSpecialty('All');
                setVisitModeFilter('all');
                setTodayOnly(false);
              }}
              className="text-xs font-semibold text-teal-600 hover:text-teal-700"
            >
              Clear all filters
            </button>
          )}
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Stethoscope className="mx-auto mb-3 h-10 w-10 text-slate-300" />
            <h2 className="text-base font-bold text-slate-900">No doctors match your filters</h2>
            <p className="mt-1 text-sm text-slate-500">
              Try broadening your specialty or clearing the visit-type filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-teal-300 hover:shadow-md"
              >
                <div>
                  {/* Top Row: Avatar + Name + Fee */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-base font-extrabold text-white">
                        {doc.initials}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-lg font-bold text-slate-900">{doc.name}</h2>
                          {doc.availableToday && (
                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                              Available Today
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold text-teal-700">
                          {doc.specialty} &bull; {doc.roleTitle}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span>{doc.experience} yrs exp</span>
                          <span>&bull;</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            {doc.rating.toFixed(1)} ({doc.reviews} reviews)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                        Consultation
                      </span>
                      <p className="text-lg font-extrabold text-slate-900">
                        KES {doc.fee.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {doc.bio}
                  </p>

                  {/* Clinic & Modes */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {doc.clinic} ({doc.location})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      {doc.modes.includes('in-clinic') && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                          <Building2 className="h-3 w-3 text-teal-600" /> In-Clinic
                        </span>
                      )}
                      {doc.modes.includes('video') && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 font-medium text-teal-700">
                          <Video className="h-3 w-3 text-teal-600" /> Video
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                {/* Quick Time Slots + Book CTA */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                      <Clock className="h-3.5 w-3.5 text-teal-600" />
                      Select a Time Slot:
                    </span>
                    <span className="text-slate-400">
                      Speaks: {doc.languages.join(', ')}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {doc.slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => openBookingModal(doc, slot)}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-teal-600 hover:bg-teal-50 hover:text-teal-700"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openBookingModal(doc)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-600"
                    >
                      <span>Book Visit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Booking Modal */}
      {bookingDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                  Appointment Booking
                </span>
                <h2 className="mt-0.5 text-xl font-extrabold text-slate-900">
                  {bookingDoctor.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {bookingDoctor.specialty} &bull; KES {bookingDoctor.fee.toLocaleString()}{' '}
                  consultation fee
                </p>
              </div>
              <button
                onClick={closeBookingModal}
                aria-label="Close booking modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {bookingConfirmed ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                  Appointment Requested
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Reference ID:{' '}
                  <span className="font-mono font-bold text-slate-800">
                    {bookingConfirmed.reference}
                  </span>
                </p>

                <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700 space-y-1.5">
                  <p>
                    <span className="font-semibold">Doctor:</span>{' '}
                    {bookingConfirmed.doctorName}
                  </p>
                  <p>
                    <span className="font-semibold">Visit Type:</span>{' '}
                    {bookingConfirmed.mode === 'video' ? 'Video Consultation' : 'In-Clinic Visit'}
                  </p>
                  <p>
                    <span className="font-semibold">Date &amp; Time:</span>{' '}
                    {bookingConfirmed.date} at {bookingConfirmed.slot}
                  </p>
                  <p>
                    <span className="font-semibold">Fee:</span> KES{' '}
                    {bookingConfirmed.fee.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={closeBookingModal}
                  className="mt-6 w-full rounded-xl bg-teal-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="mt-5 space-y-4">
                {/* Visit Mode Toggle */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Consultation Mode
                  </label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                    {bookingDoctor.modes.includes('in-clinic') && (
                      <button
                        type="button"
                        onClick={() => setBookingMode('in-clinic')}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          bookingMode === 'in-clinic'
                            ? 'border-teal-600 bg-teal-50 text-teal-800'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        <Building2 className="h-4 w-4" />
                        In-Clinic
                      </button>
                    )}
                    {bookingDoctor.modes.includes('video') && (
                      <button
                        type="button"
                        onClick={() => setBookingMode('video')}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          bookingMode === 'video'
                            ? 'border-teal-600 bg-teal-50 text-teal-800'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        <Video className="h-4 w-4" />
                        Video Call
                      </button>
                    )}
                  </div>
                </div>

                {/* Date & Slot */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Preferred Date *
                    </label>
                    <div className="relative mt-1.5">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-medium text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Time Slot *
                    </label>
                    <select
                      required
                      value={selectedSlot}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none"
                    >
                      {bookingDoctor.slots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Patient Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Patient Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={patientForm.fullName}
                      onChange={(e) =>
                        setPatientForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={patientForm.phone}
                      onChange={(e) =>
                        setPatientForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+254 7XX XXX XXX"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Reason for Visit / Symptoms
                  </label>
                  <textarea
                    rows={2}
                    value={patientForm.reason}
                    onChange={(e) =>
                      setPatientForm((prev) => ({ ...prev, reason: e.target.value }))
                    }
                    placeholder="Briefly describe symptoms or what you'd like to discuss..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-teal-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700"
                >
                  Confirm Booking &bull; KES {bookingDoctor.fee.toLocaleString()}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}