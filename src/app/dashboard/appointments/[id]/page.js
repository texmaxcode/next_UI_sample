'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// Sample appointment data - in real app, fetch from API
const sampleAppointments = {
  1: {
    id: 1,
    source: 'web',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '(512) 555-0123',
    address: '1234 Oak Street',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    propertyType: 'single-family',
    significantOtherName: 'Jane Doe',
    significantOtherPhone: '(512) 555-0124',
    otherDecisionMakers: '',
    otherDecisionMakersPhones: '',
    services: ['roofing', 'siding'],
    appointmentTime: new Date('2024-12-15T10:00:00'),
    status: 'pending',
    quality: 4.5,
    createdBy: 'Web Form',
    createdAt: new Date('2024-12-10T14:30:00'),
  },
  2: {
    id: 2,
    source: 'door',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '(512) 555-0456',
    address: '5678 Elm Avenue',
    city: 'Austin',
    state: 'TX',
    zip: '78702',
    propertyType: 'single-family',
    significantOtherName: '',
    significantOtherPhone: '',
    otherDecisionMakers: 'John Smith, Mary Johnson',
    otherDecisionMakersPhones: '(512) 555-0457, (512) 555-0458',
    services: ['windows', 'gutters'],
    appointmentTime: new Date('2024-12-16T14:00:00'),
    status: 'confirmed',
    quality: 4.8,
    createdBy: 'Mike Johnson',
    createdAt: new Date('2024-12-11T09:15:00'),
  },
  3: {
    id: 3,
    source: 'web',
    firstName: 'Robert',
    lastName: 'Williams',
    email: 'r.williams@example.com',
    phone: '(512) 555-0789',
    address: '9012 Pine Road',
    city: 'Austin',
    state: 'TX',
    zip: '78703',
    propertyType: 'single-family',
    significantOtherName: '',
    significantOtherPhone: '',
    otherDecisionMakers: '',
    otherDecisionMakersPhones: '',
    services: ['roofing', 'decks'],
    appointmentTime: new Date('2024-12-17T09:00:00'),
    status: 'pending',
    quality: 4.2,
    createdBy: 'Web Form',
    createdAt: new Date('2024-12-11T16:45:00'),
  },
  4: {
    id: 4,
    source: 'door',
    firstName: 'Sarah',
    lastName: 'Davis',
    email: 'sarah.davis@example.com',
    phone: '(512) 555-0321',
    address: '3456 Maple Drive',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
    propertyType: 'condo',
    significantOtherName: '',
    significantOtherPhone: '',
    otherDecisionMakers: '',
    otherDecisionMakersPhones: '',
    services: ['fencing'],
    appointmentTime: new Date('2024-12-18T11:00:00'),
    status: 'confirmed',
    quality: 5.0,
    createdBy: 'Emily Chen',
    createdAt: new Date('2024-12-12T10:20:00'),
  },
};

export default function AppointmentDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const appointmentId = params.id;
  const [appointment, setAppointment] = useState(null);

  useEffect(() => {
    // In real app, fetch appointment by ID from API
    const appointmentData = sampleAppointments[appointmentId];
    if (appointmentData) {
      setAppointment(appointmentData);
    }
  }, [appointmentId]);

  const formatDate = (date) => {
    if (!date) return 'Not set';
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getServiceNames = (serviceIds) => {
    const serviceMap = {
      roofing: 'Roofing',
      siding: 'Siding',
      windows: 'Windows & Doors',
      decks: 'Decks & Patios',
      gutters: 'Gutters',
      fencing: 'Fencing',
    };
    return serviceIds.map(id => serviceMap[id] || id).join(', ');
  };

  const getPropertyTypeLabel = (id) => {
    const types = {
      'single-family': 'Single Family',
      'commercial': 'Commercial',
    };
    return types[id] || id;
  };

  if (!appointment) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ember-500 mx-auto mb-4"></div>
          <p className="text-midnight-300">Loading appointment details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard/appointments"
          className="text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1">
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-2">Details</h1>
          <p className="text-gray-600 dark:text-midnight-300">View complete appointment information</p>
        </div>
      </div>

      {/* Details Card - Similar to Confirmation Page */}
      <div className="glass-card p-8">
        <div className="space-y-6">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                appointment.source === 'web'
                  ? 'bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20 dark:border-transparent'
                  : 'bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 dark:border-transparent'
              }`}
            >
              {appointment.source === 'web' ? '🌐 Web' : '🚪 Door'}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                appointment.status === 'confirmed'
                  ? 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 dark:border-transparent'
                  : 'bg-yellow-500/10 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20 dark:border-transparent'
              }`}
            >
              {appointment.status === 'confirmed' ? '✓ Confirmed' : '⏳ Pending'}
            </span>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 dark:bg-midnight-800/50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Name</p>
                <p className="text-gray-900 dark:text-white font-medium">{appointment.firstName} {appointment.lastName}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Email</p>
                <p className="text-gray-900 dark:text-white">{appointment.email}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Phone</p>
                <p className="text-gray-900 dark:text-white">{appointment.phone}</p>
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="bg-gray-50 dark:bg-midnight-800/50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Property Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Address</p>
                <p className="text-gray-900 dark:text-white">{appointment.address}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">City, State ZIP</p>
                <p className="text-gray-900 dark:text-white">{appointment.city}, {appointment.state} {appointment.zip}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Property Type</p>
                <p className="text-gray-900 dark:text-white">{getPropertyTypeLabel(appointment.propertyType)}</p>
              </div>
            </div>
            
            {/* Additional Contacts */}
            {(appointment.significantOtherName || appointment.significantOtherPhone || appointment.otherDecisionMakers || appointment.otherDecisionMakersPhones) && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-midnight-700">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-base">Additional Contacts</h4>
                {appointment.significantOtherName && (
                  <div className="mb-3">
                    <p className="text-gray-600 dark:text-midnight-400 mb-1">Significant Other</p>
                    <p className="text-gray-900 dark:text-white">{appointment.significantOtherName}</p>
                    {appointment.significantOtherPhone && (
                      <p className="text-gray-600 dark:text-midnight-400 text-xs mt-1">{appointment.significantOtherPhone}</p>
                    )}
                  </div>
                )}
                {appointment.otherDecisionMakers && (
                  <div>
                    <p className="text-gray-600 dark:text-midnight-400 mb-1">Other Decision Makers</p>
                    <p className="text-gray-900 dark:text-white">{appointment.otherDecisionMakers}</p>
                    {appointment.otherDecisionMakersPhones && (
                      <p className="text-gray-600 dark:text-midnight-400 text-xs mt-1">{appointment.otherDecisionMakersPhones}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Project Information */}
          <div className="bg-gray-50 dark:bg-midnight-800/50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Project Information</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Services Needed</p>
                <p className="text-gray-900 dark:text-white">{getServiceNames(appointment.services)}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Preferred Appointment</p>
                <p className="text-gray-900 dark:text-white">{formatDate(appointment.appointmentTime)}</p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-gray-50 dark:bg-midnight-800/50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Created By</p>
                <Link
                  href={`/dashboard/team/${encodeURIComponent(appointment.createdBy)}`}
                  className="text-ember-400 hover:text-ember-300 font-medium transition-colors inline-flex items-center gap-1"
                >
                  {appointment.createdBy}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Created Date</p>
                <p className="text-gray-900 dark:text-white">{formatDate(appointment.createdAt)}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 mb-1">Quality Score</p>
                <p className="text-gray-900 dark:text-white">{appointment.quality.toFixed(1)}/5.0</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-6 flex flex-col sm:flex-row justify-between gap-3 border-t border-gray-200 dark:border-midnight-700">
            <Link
              href="/dashboard/appointments"
              className="btn-secondary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base flex-1 sm:flex-initial text-center"
            >
              <svg className="inline-block mr-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Appointments
            </Link>
            <Link
              href={`/dashboard/appointments/${appointment.id}/edit`}
              className="btn-primary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base flex-1 sm:flex-initial text-center"
            >
              Edit Appointment
              <svg className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

