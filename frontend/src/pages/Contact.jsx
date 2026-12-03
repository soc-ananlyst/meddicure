import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  HeartPulse,
  MessageSquare,
  ShieldAlert,
  Building2,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';

const CLINIC_LOCATIONS = [
  {
    name: 'Tend Flagship Clinic & Pharmacy — Westlands',
    address: '3rd Floor, The Oval, Ring Road Parklands, Nairobi',
    hours: 'Mon – Sun: 7:00 AM – 10:00 PM',
    phone: '+254 700 111 222',
    services: ['Outpatient Care', '24/7 Pharmacy Dispatch', 'Lab & Diagnostics'],
  },
  {
    name: 'Tend Care Hub — Kilimani',
    address: 'Argwings Kodhek Road, Near Yaya Centre, Nairobi',
    hours: 'Mon – Sat: 8:00 AM – 8:00 PM',
    phone: '+254 700 333 444',
    services: ['Specialist Consultations', 'Pediatrics', 'Pharmacy Pickup'],
  },
];

const FAQS = [
  {
    question: 'How fast are pharmacy orders delivered within Nairobi?',
    answer:
      'Orders placed within Nairobi are dispatched immediately after pharmacist verification and typically arrive within 60 to 120 minutes.',
  },
  {
    question: 'How do I submit a prescription for restricted (Rx) medication?',
    answer:
      'You can upload a clear photo or PDF of your doctor’s prescription directly inside the pharmacy cart before checkout, or attach it using the contact form on this page for pharmacist review.',
  },
  {
    question: 'Can I reschedule or cancel a doctor consultation?',
    answer:
      'Yes. You can reschedule or cancel any clinic or video appointment up to 2 hours before your scheduled slot from your My Appointments dashboard at no extra fee.',
  },
  {
    question: 'Do you accept medical insurance covers?',
    answer:
      'Tend supports major Kenyan medical insurance providers for outpatient consultations and prescribed medication. Reach out to our billing desk with your member number to confirm pre-authorization.',
  },
];

export default function TendContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    department: 'General Support',
    referenceCode: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Wire to your Express /api/support/contact endpoint
    try {
      console.log('Contact inquiry payload:', formData);
      await new Promise((resolve) => setTimeout(resolve, 600));
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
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
            <a href="/doctors" className="transition hover:text-teal-600">
              Find a Doctor
            </a>
            <a href="/pharmacy" className="transition hover:text-teal-600">
              Pharmacy
            </a>
            <a href="/contact" className="font-semibold text-teal-600">
              Contact
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/doctors"
              className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
            >
              Book Consultation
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
              <a href="/doctors">Find a Doctor</a>
              <a href="/pharmacy">Pharmacy</a>
              <a href="/contact" className="font-semibold text-teal-600">
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-teal-50/80 via-white to-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
              <MessageSquare className="h-3.5 w-3.5 text-teal-600" />
              Patient & Pharmacy Support
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              We're here whenever you need care.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Have a question about an appointment, prescription verification, or medicine
              delivery? Reach our clinical and pharmacy support team directly.
            </p>
          </div>

          {/* Emergency Notice Bar */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-rose-950">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div className="text-xs sm:text-sm">
              <span className="font-bold">Medical Emergency Disclaimer:</span> Do not use this
              form for life-threatening emergencies. Call emergency services immediately (
              <span className="font-semibold">999</span> or{' '}
              <span className="font-semibold">112</span> in Kenya) or visit the nearest
              emergency room.
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Cards */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <PhoneCall className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-sm font-bold text-slate-900">24/7 Care Desk</h2>
            <p className="mt-1 text-xs text-slate-500">
              Speak with a patient coordinator anytime.
            </p>
            <a
              href="tel:+254700000000"
              className="mt-3 inline-block text-sm font-bold text-teal-700 hover:underline"
            >
              +254 700 000 000
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-sm font-bold text-slate-900">Pharmacy & Rx Desk</h2>
            <p className="mt-1 text-xs text-slate-500">
              Order tracking & pharmacist consultations.
            </p>
            <a
              href="tel:+254700111222"
              className="mt-3 inline-block text-sm font-bold text-teal-700 hover:underline"
            >
              +254 700 111 222
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-sm font-bold text-slate-900">Email Support</h2>
            <p className="mt-1 text-xs text-slate-500">
              Average response time under 2 hours.
            </p>
            <a
              href="mailto:care@tendhealth.co.ke"
              className="mt-3 inline-block text-sm font-bold text-teal-700 hover:underline"
            >
              care@tendhealth.co.ke
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-sm font-bold text-slate-900">Operating Hours</h2>
            <p className="mt-1 text-xs text-slate-500">
              Telemedicine & Dispatch: 24 Hours
            </p>
            <p className="mt-3 text-sm font-bold text-slate-900">
              Clinics: 7:00 AM – 10:00 PM
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Section: Contact Form + Clinic Locations */}
      <section className="mx-auto max-w-7xl px-4 py-6 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                    Message Received
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you, <span className="font-semibold">{formData.fullName}</span>. Our{' '}
                    <span className="font-semibold">{formData.department}</span> team has
                    logged your request and will reply to{' '}
                    <span className="font-semibold">{formData.email}</span> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        department: 'General Support',
                        referenceCode: '',
                        message: '',
                      });
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Fill out the details below and we'll route your inquiry to the
                    right specialist.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Jane Mwangi"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="jane@example.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Phone Number (M-Pesa / WhatsApp)
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+254 7XX XXX XXX"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Department *
                        </label>
                        <select
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                        >
                          <option value="General Support">General Patient Support</option>
                          <option value="Pharmacy & Orders">
                            Pharmacy & Medicine Delivery
                          </option>
                          <option value="Doctor Appointments">
                            Doctor Bookings & Rescheduling
                          </option>
                          <option value="Billing & Insurance">
                            Billing, M-Pesa & Insurance
                          </option>
                          <option value="Doctor Onboarding">
                            Partner With Tend (Doctors / Clinics)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Order or Booking Reference (Optional)
                      </label>
                      <input
                        type="text"
                        name="referenceCode"
                        value={formData.referenceCode}
                        onChange={handleChange}
                        placeholder="e.g. ORD-4821 or APT-1094"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        How can we help? *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your question, prescription inquiry, or feedback..."
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700 disabled:opacity-60 sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      <span>{isSubmitting ? 'Sending...' : 'Submit Inquiry'}</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Right: Clinic Hubs + Quick FAQs */}
          <div className="space-y-6 lg:col-span-5">
            {/* Locations Card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <Building2 className="h-5 w-5 text-teal-600" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Walk-In Clinics & Pickup Hubs
                </h2>
              </div>

              <div className="mt-5 space-y-5">
                {CLINIC_LOCATIONS.map((loc) => (
                  <div
                    key={loc.name}
                    className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <h3 className="text-sm font-bold text-slate-900">{loc.name}</h3>
                    <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span>{loc.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span>{loc.hours}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <PhoneCall className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span>{loc.phone}</span>
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {loc.services.map((srv) => (
                        <span
                          key={srv}
                          className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 divide-y divide-slate-100">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="py-3.5 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-3 text-left text-xs font-bold text-slate-900 sm:text-sm"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                            isOpen ? 'rotate-180 text-teal-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-600 text-white">
              <HeartPulse className="h-4 w-4" />
            </div>
            <span className="text-base font-extrabold text-white">
              Tend<span className="text-teal-500">.</span>
            </span>
          </div>
          <p>© {new Date().getFullYear()} Tend Healthcare. All rights reserved.</p>
          <a
            href="/pharmacy"
            className="inline-flex items-center gap-1 font-semibold text-teal-400 hover:text-teal-300"
          >
            Visit Pharmacy <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}