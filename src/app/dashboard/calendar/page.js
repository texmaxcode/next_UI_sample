'use client';

import { useState } from 'react';
import Link from 'next/link';

// Sample appointments data (same as appointments page)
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

const otherEvents = [
  { id: 101, title: 'Team Standup', date: '2024-12-03', time: '9:00 AM', type: 'meeting', color: 'violet' },
  { id: 102, title: 'Design Review', date: '2024-12-06', time: '3:00 PM', type: 'meeting', color: 'violet' },
];

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Generate time slots from 8 AM to 6 PM
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 8; hour < 18; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      const hour12 = hour % 12 || 12;
      const ampm = hour >= 12 ? 'PM' : 'AM';
      slots.push({
        time24: timeString,
        display: `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`,
        hour,
        minute,
      });
    }
  }
  return slots;
};

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 11, 15)); // December 15, 2024
  const [view, setView] = useState('month'); // week or month
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    duration: '30',
    type: 'appointment',
    notes: '',
  });

  const timeSlots = generateTimeSlots();

  // Get the week dates
  const getWeekDates = (date) => {
    const week = [];
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    startOfWeek.setDate(startOfWeek.getDate() - day);
    
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      week.push(d);
    }
    return week;
  };

  const weekDates = getWeekDates(currentDate);

  const formatDateKey = (date) => {
    return date.toISOString().split('T')[0];
  };

  const formatTimeKey = (date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Get appointments for a specific date and time
  const getAppointmentsForSlot = (date, timeSlot) => {
    const dateKey = formatDateKey(date);
    return sampleAppointments.filter(apt => {
      const aptDate = new Date(apt.appointmentTime);
      const aptDateKey = formatDateKey(aptDate);
      const aptTime = formatTimeKey(aptDate);
      return aptDateKey === dateKey && aptTime === timeSlot.time24;
    });
  };

  // Get other events for a specific date
  const getEventsForDate = (date) => {
    const dateKey = formatDateKey(date);
    return otherEvents.filter(e => e.date === dateKey);
  };

  const handleSlotClick = (date, timeSlot) => {
    setSelectedSlot({ date, timeSlot });
    setFormData({
      title: '',
      date: formatDateKey(date),
      time: timeSlot.time24,
      duration: '30',
      type: 'appointment',
      notes: '',
    });
    setShowCreateForm(true);
  };

  const handleCreateSlot = (e) => {
    e.preventDefault();
    // Here you would save the slot to your backend
    console.log('Creating slot:', formData);
    alert('Slot created successfully!');
    setShowCreateForm(false);
    setSelectedSlot(null);
  };

  const navigateWeek = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + (direction * 7));
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Calendar</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Schedule and manage appointments</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => setView('week')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                view === 'week'
                  ? 'bg-ember-500 text-white'
                  : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setView('month')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                view === 'month'
                  ? 'bg-ember-500 text-white'
                  : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
              }`}
            >
              Month
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between glass-card p-3 sm:p-4">
        <button
          onClick={() => navigateWeek(-1)}
          className="p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-700 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="text-center flex-1 px-2">
          <h2 className="font-display font-semibold text-base sm:text-xl text-gray-900 dark:text-white truncate">
            {view === 'week' 
              ? `${weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
              : currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
            }
          </h2>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={goToToday}
            className="px-2 sm:px-3 py-1 text-xs sm:text-sm text-gray-600 dark:text-midnight-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Today
          </button>
          <button
            onClick={() => navigateWeek(1)}
            className="p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-700 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Week View with Time Slots */}
      {view === 'week' && (
        <div className="glass-card p-2 sm:p-6 overflow-x-auto -mx-2 sm:mx-0">
          <div className="min-w-[600px] sm:min-w-[1200px]">
            {/* Days Header */}
            <div className="grid grid-cols-8 gap-0.5 sm:gap-2 mb-1 sm:mb-4">
              <div className="w-12 sm:w-24"></div>
              {weekDates.map((date, index) => {
                const isToday = formatDateKey(date) === formatDateKey(new Date());
                return (
                  <div key={index} className="text-center">
                    <div className={`text-[10px] sm:text-sm font-medium mb-0.5 sm:mb-1 ${isToday ? 'text-ember-400' : 'text-gray-600 dark:text-midnight-300'}`}>
                      {daysOfWeek[date.getDay()].substring(0, 3)}
                    </div>
                    <div className={`text-sm sm:text-lg font-bold ${isToday ? 'text-ember-400' : 'text-gray-900 dark:text-white'}`}>
                      {date.getDate()}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Time Slots Grid */}
            <div className="space-y-0.5 sm:space-y-1">
              {timeSlots.map((timeSlot, slotIndex) => (
                <div key={slotIndex} className="grid grid-cols-8 gap-0.5 sm:gap-2">
                  {/* Time Label */}
                  <div className="w-12 sm:w-24 text-[10px] sm:text-sm text-gray-600 dark:text-midnight-400 py-0.5 sm:py-2 text-right pr-1 sm:pr-4">
                    {timeSlot.display}
                  </div>
                  
                  {/* Day Columns */}
                  {weekDates.map((date, dayIndex) => {
                    const appointments = getAppointmentsForSlot(date, timeSlot);
                    const isToday = formatDateKey(date) === formatDateKey(new Date());
                    
                    return (
                      <div
                        key={dayIndex}
                        onClick={() => handleSlotClick(date, timeSlot)}
                        className={`
                          min-h-[40px] sm:min-h-[60px] border rounded sm:rounded-lg p-0.5 sm:p-2 cursor-pointer transition-all touch-manipulation
                          ${isToday 
                            ? 'border-ember-500/50 bg-ember-500/5 hover:bg-ember-500/10 active:bg-ember-500/15' 
                            : 'border-gray-200 dark:border-midnight-700 bg-gray-50 dark:bg-midnight-800/30 hover:bg-gray-100 dark:hover:bg-midnight-800/50 hover:border-gray-300 dark:hover:border-midnight-600 active:bg-gray-200 dark:active:bg-midnight-800/60'
                          }
                        `}
                      >
                        {appointments.map((apt) => (
                          <Link
                            key={apt.id}
                            href={`/dashboard/appointments/${apt.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className={`
                              block mb-0.5 sm:mb-1 px-1 sm:px-2 py-0.5 sm:py-1 rounded text-[9px] sm:text-xs font-medium truncate
                              ${apt.status === 'confirmed' 
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                                : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                              }
                              hover:opacity-80 transition-opacity
                            `}
                          >
                            <span className="hidden sm:inline">{apt.firstName} {apt.lastName}</span>
                            <span className="sm:hidden">{apt.firstName.charAt(0)}. {apt.lastName.charAt(0)}</span>
                            <div className="text-[8px] sm:text-[10px] mt-0.5 opacity-75">
                              {apt.source === 'web' ? '🌐' : '🚪'} <span className="hidden sm:inline">{apt.services[0]}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Month View */}
      {view === 'month' && (
        <div className="glass-card p-3 sm:p-6">
          <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1 sm:mb-2">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-center text-gray-600 dark:text-midnight-400 text-xs sm:text-sm font-medium py-1 sm:py-2">
                {day.substring(0, 3)}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
            {Array.from({ length: 35 }).map((_, index) => {
              const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), index - 6);
              const dateKey = formatDateKey(date);
              const dayAppointments = sampleAppointments.filter(apt => 
                formatDateKey(new Date(apt.appointmentTime)) === dateKey
              );
              const isToday = formatDateKey(date) === formatDateKey(new Date());
              const isCurrentMonth = date.getMonth() === currentDate.getMonth();
              
              return (
                <div
                  key={index}
                  className={`
                    min-h-16 sm:min-h-24 p-1 sm:p-2 rounded-lg sm:rounded-xl border transition-colors
                    ${isCurrentMonth ? 'border-gray-200 dark:border-midnight-700' : 'border-transparent opacity-50'}
                    ${isToday ? 'bg-ember-500/10 border-ember-500/50' : ''}
                  `}
                >
                  {isCurrentMonth && (
                    <>
                      <span className={`text-xs sm:text-sm font-medium ${isToday ? 'text-ember-400' : 'text-gray-600 dark:text-midnight-300'}`}>
                        {date.getDate()}
                      </span>
                      <div className="mt-0.5 sm:mt-1 space-y-0.5 sm:space-y-1">
                        {dayAppointments.slice(0, 1).map((apt) => (
                          <Link
                            key={apt.id}
                            href={`/dashboard/appointments/${apt.id}`}
                            className={`
                              block text-[10px] sm:text-xs px-1 sm:px-2 py-0.5 sm:py-1 rounded truncate
                              ${apt.status === 'confirmed' 
                                ? 'bg-emerald-500/20 text-emerald-400' 
                                : 'bg-yellow-500/20 text-yellow-400'
                              }
                              hover:opacity-80 transition-opacity
                            `}
                          >
                            <span className="hidden sm:inline">{apt.firstName} {apt.lastName}</span>
                            <span className="sm:hidden">{apt.firstName.charAt(0)}. {apt.lastName.charAt(0)}</span>
                          </Link>
                        ))}
                        {dayAppointments.length > 1 && (
                          <span className="text-[10px] sm:text-xs text-gray-600 dark:text-midnight-400">+{dayAppointments.length - 1}</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Create Slot Modal */}
      {showCreateForm && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={() => {
              setShowCreateForm(false);
              setSelectedSlot(null);
            }}
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-3 sm:p-4">
            <div
              className="glass-card p-4 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-display font-semibold text-xl sm:text-2xl text-gray-900 dark:text-white mb-4 sm:mb-6">Create New Slot</h2>
              <form onSubmit={handleCreateSlot} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="form-label mb-2">
                    Title <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="form-input text-sm sm:text-base"
                    placeholder="Appointment title"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-sm font-medium text-midnight-200 mb-2">
                      Date <span className="text-ember-400">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20 text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-midnight-200 mb-2">
                      Time <span className="text-ember-400">*</span>
                    </label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20 text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    Duration (minutes)
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white focus:outline-none focus:border-ember-500"
                  >
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="90">1.5 hours</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white focus:outline-none focus:border-ember-500"
                  >
                    <option value="appointment">Appointment</option>
                    <option value="meeting">Meeting</option>
                    <option value="block">Block Time</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-midnight-200 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20 resize-none"
                    placeholder="Additional notes..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-3 sm:pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateForm(false);
                      setSelectedSlot(null);
                    }}
                    className="btn-secondary flex-1 text-sm sm:text-base py-2 sm:py-3"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1 text-sm sm:text-base py-2 sm:py-3"
                  >
                    Create Slot
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
