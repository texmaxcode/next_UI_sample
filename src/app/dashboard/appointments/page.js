'use client';

import { useState } from 'react';
import Link from 'next/link';

// Sample appointments data
const sampleAppointments = [
  {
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
    services: ['roofing', 'siding'],
    appointmentTime: new Date('2024-12-15T10:00:00'),
    status: 'pending',
    quality: 4.5,
    createdBy: 'Web Form',
    createdAt: new Date('2024-12-10T14:30:00'),
  },
  {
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
    services: ['windows', 'gutters'],
    appointmentTime: new Date('2024-12-16T14:00:00'),
    status: 'confirmed',
    quality: 4.8,
    createdBy: 'Mike Johnson',
    createdAt: new Date('2024-12-11T09:15:00'),
  },
  {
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
    services: ['roofing', 'decks'],
    appointmentTime: new Date('2024-12-17T09:00:00'),
    status: 'pending',
    quality: 4.2,
    createdBy: 'Web Form',
    createdAt: new Date('2024-12-11T16:45:00'),
  },
  {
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
    services: ['fencing'],
    appointmentTime: new Date('2024-12-18T11:00:00'),
    status: 'confirmed',
    quality: 5.0,
    createdBy: 'Emily Chen',
    createdAt: new Date('2024-12-12T10:20:00'),
  },
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState(sampleAppointments);
  const [filter, setFilter] = useState('all'); // all, web, door, pending, confirmed

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    if (filter === 'web' || filter === 'door') return apt.source === filter;
    return apt.status === filter;
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Appointments</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Manage appointments from web and door sales</p>
        </div>
        <Link href="/dashboard/estimates/new" className="btn-primary inline-flex items-center gap-2 self-start">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Appointment
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            filter === 'all'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('web')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            filter === 'web'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          Web
        </button>
        <button
          onClick={() => setFilter('door')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            filter === 'door'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          Door
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            filter === 'pending'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter('confirmed')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            filter === 'confirmed'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          Confirmed
        </button>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <Link
            key={appointment.id}
            href={`/dashboard/appointments/${appointment.id}`}
            className="group block glass-card p-6 hover:bg-gray-50 dark:hover:bg-white/5 transition-all cursor-pointer"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              {/* Left Side - Appointment Info */}
              <div className="flex-1 space-y-3">
                {/* Badges at top left */}
                <div className="flex items-center gap-2">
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

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg group-hover:text-ember-400 transition-colors">
                    {appointment.firstName} {appointment.lastName}
                  </h3>
                  <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">
                    {appointment.address}, {appointment.city}, {appointment.state} {appointment.zip}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-midnight-400 mb-1">Contact</p>
                    <p className="text-gray-900 dark:text-white">{appointment.email}</p>
                    <p className="text-gray-900 dark:text-white">{appointment.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-midnight-400 mb-1">Appointment</p>
                    <p className="text-gray-900 dark:text-white">{formatDate(appointment.appointmentTime)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-midnight-400 mb-1">Services</p>
                    <p className="text-gray-900 dark:text-white">{getServiceNames(appointment.services)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-midnight-400 mb-1">Property Type</p>
                    <p className="text-gray-900 dark:text-white">{getPropertyTypeLabel(appointment.propertyType)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-midnight-400 flex-wrap">
                  <span>
                    Created by:{' '}
                    <span
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.location.href = `/dashboard/team/${encodeURIComponent(appointment.createdBy)}`;
                      }}
                      className="text-ember-400 hover:text-ember-300 font-medium transition-colors cursor-pointer"
                    >
                      {appointment.createdBy}
                    </span>
                  </span>
                  <span>•</span>
                  <span>Quality: {appointment.quality.toFixed(1)}/5.0</span>
                  <span>•</span>
                  <span>Created: {formatDate(appointment.createdAt)}</span>
                </div>
              </div>

              {/* Right Side - Actions */}
              <div className="flex flex-col gap-2 lg:min-w-[200px]">
                <Link
                  href={`/dashboard/appointments/${appointment.id}/edit`}
                  onClick={(e) => e.stopPropagation()}
                  className="btn-primary text-center px-4 py-2 text-sm"
                >
                  Confirm & Edit
                </Link>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <div className="glass-card p-12 text-center">
          <p className="text-gray-600 dark:text-midnight-400">No appointments found with the selected filter.</p>
        </div>
      )}
    </div>
  );
}

