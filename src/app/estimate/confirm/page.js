'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const serviceNames = {
  roofing: 'Roofing',
  siding: 'Siding',
  windows: 'Windows & Doors',
  decks: 'Decks & Patios',
  gutters: 'Gutters',
  fencing: 'Fencing',
};

const timelineLabels = {
  'asap': 'As soon as possible',
  '1-3months': 'Within 1-3 months',
  '3-6months': 'Within 3-6 months',
  'planning': 'Just planning / getting quotes',
};

const propertyTypeLabels = {
  'single-family': 'Single Family Home',
  'commercial': 'Commercial Property',
};

export default function ConfirmPage() {
  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('estimateFormData');
    if (stored) {
      setFormData(JSON.parse(stored));
    } else {
      router.push('/estimate');
    }
  }, [router]);

  const handleConfirm = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    sessionStorage.removeItem('estimateFormData');
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleEdit = () => {
    router.push('/estimate');
  };

  if (!formData) {
    return (
      <main className="min-h-screen bg-midnight-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </main>
    );
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-midnight-950">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl -top-64 -right-64" />
          <div className="absolute w-[400px] h-[400px] bg-midnight-600/10 rounded-full blur-3xl bottom-0 left-1/4" />
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-12">
          <div className="text-center max-w-lg animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-display font-bold text-4xl text-white mb-4">Request Submitted!</h1>
            <p className="text-midnight-300 text-lg mb-8">
              Thank you for your interest in Remedy Flow Exteriors. We&apos;ve received your estimate request and will contact you within 24 hours.
            </p>
            <div className="backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 shadow-lg p-6 mb-8 text-left">
              <h3 className="font-medium text-white mb-3">What happens next?</h3>
              <ol className="space-y-3 text-midnight-300">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-ember-500/20 text-ember-400 flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                  <span>Our team will review your project details</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-ember-500/20 text-ember-400 flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                  <span>We&apos;ll call you to schedule a free on-site consultation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-ember-500/20 text-ember-400 flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                  <span>You&apos;ll receive a detailed estimate within 48 hours of the visit</span>
                </li>
              </ol>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="btn-primary px-8 py-3">
                Return Home
              </Link>
              <a href="tel:+15125550147" className="btn-secondary px-8 py-3">
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </main>
    );
  }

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
          <h1 className="font-display font-bold text-4xl text-white mb-3">Review Your Information</h1>
          <p className="text-midnight-300 text-lg">Please verify all details are correct before submitting</p>
        </div>

        <div className="space-y-6 animate-fade-in">
          {/* Contact Information */}
          <div className="backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-xl text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Contact Information
              </h2>
              <button onClick={handleEdit} className="text-ember-400 hover:text-ember-300 text-sm font-medium">
                Edit
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-midnight-400 text-sm">Name</p>
                <p className="text-white font-medium">{formData.firstName} {formData.lastName}</p>
              </div>
              <div>
                <p className="text-midnight-400 text-sm">Email</p>
                <p className="text-white font-medium">{formData.email}</p>
              </div>
              <div>
                <p className="text-midnight-400 text-sm">Phone</p>
                <p className="text-white font-medium">{formData.phone}</p>
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-xl text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Property Details
              </h2>
              <button onClick={handleEdit} className="text-ember-400 hover:text-ember-300 text-sm font-medium">
                Edit
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <p className="text-midnight-400 text-sm">Address</p>
                <p className="text-white font-medium">
                  {formData.address}<br />
                  {formData.city}, {formData.state} {formData.zip}
                </p>
              </div>
              <div>
                <p className="text-midnight-400 text-sm">Property Type</p>
                <p className="text-white font-medium">{propertyTypeLabels[formData.propertyType]}</p>
              </div>
            </div>
          </div>

          {/* Project Information */}
          <div className="backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-xl text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Project Information
              </h2>
              <button onClick={handleEdit} className="text-ember-400 hover:text-ember-300 text-sm font-medium">
                Edit
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-midnight-400 text-sm mb-2">Services Requested</p>
                <div className="flex flex-wrap gap-2">
                  {formData.services.map((serviceId) => (
                    <span 
                      key={serviceId}
                      className="px-3 py-1 bg-ember-500/20 text-ember-400 rounded-full text-sm font-medium"
                    >
                      {serviceNames[serviceId]}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-midnight-400 text-sm">Timeline</p>
                <p className="text-white font-medium">{timelineLabels[formData.timeline]}</p>
              </div>
              {formData.description && (
                <div>
                  <p className="text-midnight-400 text-sm">Project Description</p>
                  <p className="text-white">{formData.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="p-4 bg-midnight-800/50 rounded-xl border border-midnight-700">
            <p className="text-midnight-400 text-sm">
              <svg className="w-4 h-4 inline mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              By submitting this form, you agree to our{' '}
              <Link href="/privacy" className="text-ember-400 hover:text-ember-300">Privacy Policy</Link>
              {' '}and consent to be contacted regarding your estimate request.
            </p>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              onClick={handleEdit}
              className="btn-secondary px-8 py-4 text-lg"
            >
              <svg className="inline-block mr-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Information
            </button>
            <button
              onClick={handleConfirm}
              disabled={isSubmitting}
              className="btn-primary px-8 py-4 text-lg disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin inline-block mr-2 w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  <svg className="inline-block mr-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Confirm & Submit
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

