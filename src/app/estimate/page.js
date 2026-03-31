'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const services = [
  { id: 'roofing', name: 'Roofing', icon: '🏠' },
  { id: 'siding', name: 'Siding', icon: '🏢' },
  { id: 'windows', name: 'Windows & Doors', icon: '🪟' },
  { id: 'decks', name: 'Decks & Patios', icon: '🌳' },
  { id: 'gutters', name: 'Gutters', icon: '🌧️' },
  { id: 'fencing', name: 'Fencing', icon: '🚧' },
];

const projectTimelines = [
  { id: 'asap', label: 'As soon as possible' },
  { id: '1-3months', label: 'Within 1-3 months' },
  { id: '3-6months', label: 'Within 3-6 months' },
  { id: 'planning', label: 'Just planning / getting quotes' },
];

export default function EstimatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Contact Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Property Info
    address: '',
    city: '',
    state: 'TX',
    zip: '',
    propertyType: 'single-family',
    // Project Info
    services: [],
    timeline: '',
    description: '',
    // How they heard about us
    referralSource: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (serviceId) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter(s => s !== serviceId)
        : [...prev.services, serviceId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Store form data in sessionStorage for the confirmation page
    sessionStorage.setItem('estimateFormData', JSON.stringify(formData));
    router.push('/estimate/confirm');
  };

  const isStep1Valid = formData.firstName && formData.lastName && formData.email && formData.phone;
  const isStep2Valid = formData.address && formData.city && formData.zip;
  const isStep3Valid = formData.services.length > 0 && formData.timeline;

  return (
    <main className="min-h-screen bg-midnight-950 dark">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-ember-500/5 rounded-full blur-3xl -top-64 -right-64" />
        <div className="absolute w-[400px] h-[400px] bg-midnight-600/10 rounded-full blur-3xl bottom-0 left-1/4" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-midnight-950/80 backdrop-blur-xl border-b border-midnight-800">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 flex items-center justify-center shadow-lg shadow-ember-500/30">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-white">Remedy<span className="text-ember-400">Flow</span></span>
            </Link>
            <a href="tel:+15125550147" className="text-midnight-300 hover:text-white text-sm font-medium transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (512) 555-0147
            </a>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="font-display font-bold text-4xl text-white mb-3">Get Your Free Estimate</h1>
          <p className="text-midnight-300 text-lg">Fill out the form below and we&apos;ll get back to you within 24 hours</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all
                ${step >= s ? 'bg-ember-500 text-white' : 'bg-midnight-800 text-midnight-400'}
              `}>
                {step > s ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : s}
              </div>
              {s < 3 && (
                <div className={`w-20 h-1 mx-2 rounded ${step > s ? 'bg-ember-500' : 'bg-midnight-800'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-8 mb-10 text-sm">
          <span className={step >= 1 ? 'text-white' : 'text-midnight-400'}>Contact Info</span>
          <span className={step >= 2 ? 'text-white' : 'text-midnight-400'}>Property Details</span>
          <span className={step >= 3 ? 'text-white' : 'text-midnight-400'}>Project Info</span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-card p-8">
          {/* Step 1: Contact Information */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="font-display font-semibold text-2xl text-white mb-6">Contact Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    First Name <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    Last Name <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-2">
                  Email Address <span className="text-ember-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-2">
                  Phone Number <span className="text-ember-400">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                  placeholder="(512) 555-0123"
                />
              </div>

              <div className="pt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!isStep1Valid}
                  className="btn-primary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <svg className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Property Details */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="font-display font-semibold text-2xl text-white mb-6">Property Details</h2>
              
              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-2">
                  Street Address <span className="text-ember-400">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                  placeholder="1234 Oak Street"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    City <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                    placeholder="Austin"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    State
                  </label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white focus:outline-none focus:border-ember-500"
                  >
                    <option value="TX">TX</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    ZIP <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                    placeholder="78701"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-2">Property Type</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { id: 'single-family', label: 'Single Family' },
                    { id: 'commercial', label: 'Commercial' },
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, propertyType: type.id }))}
                      className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                        formData.propertyType === type.id
                          ? 'bg-ember-500/20 border-ember-500 text-ember-400'
                          : 'bg-midnight-800 border-midnight-700 text-midnight-300 hover:border-midnight-600'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base"
                >
                  <svg className="inline-block mr-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  disabled={!isStep2Valid}
                  className="btn-primary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <svg className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Project Information */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="font-display font-semibold text-2xl text-white mb-6">Project Information</h2>
              
              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-3">
                  Services Needed <span className="text-ember-400">*</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleServiceToggle(service.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        formData.services.includes(service.id)
                          ? 'bg-ember-500/20 border-ember-500'
                          : 'bg-midnight-800 border-midnight-700 hover:border-midnight-600'
                      }`}
                    >
                      <span className="text-2xl block mb-2">{service.icon}</span>
                      <span className={`font-medium ${formData.services.includes(service.id) ? 'text-ember-400' : 'text-white'}`}>
                        {service.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-3">
                  Project Timeline <span className="text-ember-400">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {projectTimelines.map((timeline) => (
                    <button
                      key={timeline.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, timeline: timeline.id }))}
                      className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                        formData.timeline === timeline.id
                          ? 'bg-ember-500/20 border-ember-500 text-ember-400'
                          : 'bg-midnight-800 border-midnight-700 text-midnight-300 hover:border-midnight-600'
                      }`}
                    >
                      {timeline.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-2">
                  Project Description <span className="text-midnight-400">(Optional)</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20 resize-none"
                  placeholder="Tell us more about your project... (roof age, any visible damage, specific concerns, etc.)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-200 mb-2">
                  How did you hear about us? <span className="text-midnight-400">(Optional)</span>
                </label>
                <select
                  name="referralSource"
                  value={formData.referralSource}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white focus:outline-none focus:border-ember-500"
                >
                  <option value="">Select an option</option>
                  <option value="google">Google Search</option>
                  <option value="facebook">Facebook</option>
                  <option value="referral">Friend/Family Referral</option>
                  <option value="nextdoor">Nextdoor</option>
                  <option value="yard-sign">Yard Sign</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="pt-6 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-secondary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base"
                >
                  <svg className="inline-block mr-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  Back
                </button>
                <button
                  type="submit"
                  disabled={!isStep3Valid}
                  className="btn-primary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Review & Submit
                  <svg className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Trust Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 text-midnight-400">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-sm">Licensed & Insured</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
            <span className="text-sm">4.9/5 Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm">Response within 24 hours</span>
          </div>
        </div>
      </div>
    </main>
  );
}

