'use client';

import { useState, useEffect } from 'react';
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

// Inline DateTime Picker Component
function InlineDateTimePicker({ value, onChange }) {
  const [selectedDate, setSelectedDate] = useState(value ? new Date(value) : new Date());
  const [selectedTime, setSelectedTime] = useState(value ? new Date(value).toTimeString().slice(0, 5) : '09:00');
  const [currentMonth, setCurrentMonth] = useState(selectedDate);

  useEffect(() => {
    if (value) {
      const date = new Date(value);
      setSelectedDate(date);
      setSelectedTime(date.toTimeString().slice(0, 5));
      setCurrentMonth(date);
    }
  }, [value]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const handleDateSelect = (date) => {
    if (!date) return;
    const newDate = new Date(date);
    newDate.setHours(parseInt(selectedTime.split(':')[0]), parseInt(selectedTime.split(':')[1]), 0, 0);
    setSelectedDate(newDate);
    onChange(newDate);
  };

  const handleTimeChange = (time) => {
    setSelectedTime(time);
    const newDate = new Date(selectedDate);
    newDate.setHours(parseInt(time.split(':')[0]), parseInt(time.split(':')[1]), 0, 0);
    setSelectedDate(newDate);
    onChange(newDate);
  };

  const isDateDisabled = (date) => {
    if (!date) return true;
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < today;
  };

  const isDateSelected = (date) => {
    if (!date) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + direction, 1));
  };

  const timeSlots = [];
  for (let hour = 8; hour < 18; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      timeSlots.push(timeString);
    }
  }

  return (
    <div className="bg-white dark:bg-midnight-800 border border-gray-200 dark:border-midnight-700 rounded-xl overflow-hidden">
      {/* Calendar Header */}
      <div className="p-2 sm:p-3 bg-gray-50 dark:bg-midnight-900 border-b border-gray-200 dark:border-midnight-700">
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <button
            type="button"
            onClick={() => navigateMonth(-1)}
            className="p-1 sm:p-1.5 hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-lg transition-colors touch-manipulation"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-midnight-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h3 className="text-gray-900 dark:text-white font-semibold text-sm sm:text-base md:text-lg px-2 text-center">
            <span className="hidden sm:inline">{monthNames[currentMonth.getMonth()]} </span>
            <span className="sm:hidden">{monthNames[currentMonth.getMonth()].substring(0, 3)} </span>
            {currentMonth.getFullYear()}
          </h3>
          <button
            type="button"
            onClick={() => navigateMonth(1)}
            className="p-1 sm:p-1.5 hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-lg transition-colors touch-manipulation"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-midnight-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Day Names */}
        <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1 sm:mb-2">
          {dayNames.map((day) => (
            <div key={day} className="text-center text-[10px] sm:text-xs font-medium text-gray-600 dark:text-midnight-400 py-1">
              <span className="hidden sm:inline">{day}</span>
              <span className="sm:hidden">{day.substring(0, 1)}</span>
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {getDaysInMonth(currentMonth).map((date, index) => {
            if (!date) {
              return <div key={`empty-${index}`} className="aspect-square min-h-[40px] sm:min-h-[48px]" />;
            }
            const isDisabled = isDateDisabled(date);
            const isSelected = isDateSelected(date);
            const isToday = date.toDateString() === today.toDateString();

            return (
              <button
                key={date.toISOString()}
                type="button"
                onClick={() => !isDisabled && handleDateSelect(date)}
                disabled={isDisabled}
                className={`
                  aspect-square min-h-[40px] sm:min-h-[48px] rounded-lg text-base sm:text-lg font-semibold transition-all touch-manipulation
                  ${isSelected
                    ? 'bg-ember-500 text-white'
                    : isToday
                    ? 'bg-ember-500/20 text-ember-400 border-2 border-ember-500/50'
                    : isDisabled
                    ? 'text-gray-400 dark:text-midnight-600 cursor-not-allowed'
                    : 'text-gray-700 dark:text-midnight-300 hover:bg-gray-200 dark:hover:bg-midnight-700 hover:text-gray-900 dark:hover:text-white active:bg-gray-300 dark:active:bg-midnight-600'
                  }
                `}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Picker */}
      <div className="p-3 sm:p-4 bg-gray-100 dark:bg-midnight-800">
        <h4 className="text-gray-900 dark:text-white font-medium mb-3 sm:mb-4 text-sm sm:text-base">Select Time</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-2.5 max-h-64 sm:max-h-80 overflow-y-auto">
          {timeSlots.map((time) => {
            const [hours, minutes] = time.split(':');
            const hour12 = parseInt(hours) % 12 || 12;
            const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
            const displayTime = `${hour12}:${minutes} ${ampm}`;
            const isSelected = selectedTime === time;

            return (
              <button
                key={time}
                type="button"
                onClick={() => handleTimeChange(time)}
                className={`
                  px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg text-sm sm:text-base font-medium transition-all touch-manipulation
                  ${isSelected
                    ? 'bg-ember-500 text-white'
                    : 'bg-gray-200 dark:bg-midnight-700 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-600 hover:text-gray-900 dark:hover:text-white active:bg-gray-400 dark:active:bg-midnight-500'
                  }
                `}
              >
                {displayTime}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function NewEstimatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1 = form, 2 = confirmation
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
    // Additional Contacts
    significantOtherName: '',
    significantOtherPhone: '',
    otherDecisionMakers: '',
    otherDecisionMakersPhones: '',
    // Project Info
    services: [],
    timeline: '',
    description: '',
    // How they heard about us
    referralSource: '',
    // Appointment time
    appointmentTime: null,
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

  const handleDateTimeChange = (dateTime) => {
    setFormData(prev => ({ ...prev, appointmentTime: dateTime }));
  };

  // Load prefilled address data from Territory view
  useEffect(() => {
    const territoryAddressData = sessionStorage.getItem('territoryAddressData');
    if (territoryAddressData) {
      try {
        const addressData = JSON.parse(territoryAddressData);
        setFormData(prev => ({
          ...prev,
          address: addressData.address || prev.address,
          city: addressData.city || prev.city,
          state: addressData.state || prev.state,
          zip: addressData.zip || prev.zip,
        }));
        // Clear the sessionStorage after using it
        sessionStorage.removeItem('territoryAddressData');
      } catch (error) {
        console.error('Error parsing territory address data:', error);
      }
    }
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Validate required fields
    if (isFormValid()) {
      setStep(2); // Go to confirmation step
    }
  };

  const handleFinalSubmit = () => {
    // Here you would typically send the data to your backend API
    console.log('Form submitted:', formData);
    alert('Estimate request submitted successfully!');
    // Optionally redirect or reset form
    // router.push('/dashboard/estimates');
  };

  const isFormValid = () => {
    return formData.firstName && 
           formData.lastName && 
           formData.email && 
           formData.phone &&
           formData.address && 
           formData.city && 
           formData.zip &&
           formData.services.length > 0 && 
           formData.appointmentTime;
  };

  const formatDate = (date) => {
    if (!date) return 'Not selected';
    return new Date(date).toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getPropertyTypeLabel = (id) => {
    const types = {
      'single-family': 'Single Family',
      'commercial': 'Commercial'
    };
    return types[id] || id;
  };

  const getTimelineLabel = (id) => {
    const timeline = projectTimelines.find(t => t.id === id);
    return timeline ? timeline.label : id;
  };

  const getServiceNames = () => {
    return formData.services.map(id => {
      const service = services.find(s => s.id === id);
      return service ? service.name : id;
    }).join(', ');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-midnight-950">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-ember-500/10 dark:bg-ember-500/5 rounded-full blur-3xl -top-64 -right-64" />
        <div className="absolute w-[400px] h-[400px] bg-midnight-300/20 dark:bg-midnight-600/10 rounded-full blur-3xl bottom-0 left-1/4" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-2">Set appointment</h1>
          <p className="text-gray-600 dark:text-midnight-300">Fill out the form below to create an appointment</p>
        </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all
              ${step >= s ? 'bg-ember-500 text-white' : 'bg-gray-200 dark:bg-midnight-800 text-gray-600 dark:text-midnight-400'}
            `}>
              {step > s ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : s}
            </div>
            {s < 2 && (
              <div className={`w-40 h-1 mx-2 rounded ${step > s ? 'bg-ember-500' : 'bg-gray-200 dark:bg-midnight-800'}`} />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-8 mb-8 text-sm">
        <span className={step >= 1 ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-midnight-400'}>Fill Form</span>
        <span className={step >= 2 ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-midnight-400'}>Confirm</span>
      </div>

      {/* Form */}
      {step === 1 && (
        <form onSubmit={handleFormSubmit} className="glass-card p-8">
          <div className="space-y-6">
            {/* Contact Information Section */}
            <div>
              <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">
                    First Name <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="form-label">
                    Last Name <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="form-label">
                  Email Address <span className="text-ember-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>

              <div className="mt-4">
                <label className="form-label">
                  Phone Number <span className="text-ember-400">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="(512) 555-0123"
                />
              </div>
            </div>

            {/* Property Details Section */}
            <div className="pt-6 border-t border-gray-200 dark:border-midnight-700">
              <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-4">Property Details</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="form-label">
                    State
                  </label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    <option value="TX">TX</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">
                    ZIP <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="78701"
                  />
                </div>
                <div className="col-span-2">
                  <label className="form-label">
                    City <span className="text-ember-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Austin"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="form-label">
                  Street Address <span className="text-ember-400">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="1234 Oak Street"
                />
              </div>

              {/* Additional Contacts */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-midnight-700">
                <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white mb-4">Additional Contacts</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">
                      Significant Other Name
                    </label>
                    <input
                      type="text"
                      name="significantOtherName"
                      value={formData.significantOtherName}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="form-label">
                      Significant Other Phone
                    </label>
                    <input
                      type="tel"
                      name="significantOtherPhone"
                      value={formData.significantOtherPhone}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="(512) 555-0124"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="form-label">
                      Other Decision Makers
                    </label>
                    <input
                      type="text"
                      name="otherDecisionMakers"
                      value={formData.otherDecisionMakers}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="John Smith, Mary Johnson"
                    />
                  </div>
                  <div>
                    <label className="form-label">
                      Other Decision Makers Phones
                    </label>
                    <input
                      type="tel"
                      name="otherDecisionMakersPhones"
                      value={formData.otherDecisionMakersPhones}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="(512) 555-0125, (512) 555-0126"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="form-label">Property Type</label>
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
                          : 'bg-gray-100 dark:bg-midnight-800 border-gray-300 dark:border-midnight-700 text-gray-700 dark:text-midnight-300 hover:border-gray-400 dark:hover:border-midnight-600'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Information Section */}
            <div className="pt-6 border-t border-gray-200 dark:border-midnight-700">
              <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-4">Project Information</h2>
              
              <div>
                <label className="form-label mb-3">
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
                          : 'bg-gray-100 dark:bg-midnight-800 border-gray-300 dark:border-midnight-700 hover:border-gray-400 dark:hover:border-midnight-600'
                      }`}
                    >
                      <span className="text-2xl block mb-2">{service.icon}</span>
                      <span className={`font-medium ${formData.services.includes(service.id) ? 'text-ember-400' : 'text-gray-900 dark:text-white'}`}>
                        {service.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Inline Appointment Time Picker */}
              <div className="mt-4">
                <label className="form-label mb-4">
                  Preferred Appointment Date & Time <span className="text-ember-400">*</span>
                </label>
                <InlineDateTimePicker
                  value={formData.appointmentTime}
                  onChange={handleDateTimeChange}
                />
              </div>
            </div>

            <div className="pt-6 flex justify-end border-t border-gray-200 dark:border-midnight-700">
              <button
                type="submit"
                disabled={!isFormValid()}
                className="btn-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Review & Continue
                <svg className="inline-block ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Confirmation Step */}
      {step === 2 && (
        <div className="glass-card p-8">
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white mb-2">Review Your Estimate Request</h2>
              <p className="text-gray-600 dark:text-midnight-300">Please review all information before submitting</p>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 dark:bg-midnight-800/50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 dark:text-midnight-400 mb-1">Name</p>
                  <p className="text-gray-900 dark:text-white">{formData.firstName} {formData.lastName}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-midnight-400 mb-1">Email</p>
                  <p className="text-gray-900 dark:text-white">{formData.email}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-midnight-400 mb-1">Phone</p>
                  <p className="text-gray-900 dark:text-white">{formData.phone}</p>
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="bg-gray-50 dark:bg-midnight-800/50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Property Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 dark:text-midnight-400 mb-1">Address</p>
                  <p className="text-gray-900 dark:text-white">{formData.address}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-midnight-400 mb-1">City, State ZIP</p>
                  <p className="text-gray-900 dark:text-white">{formData.city}, {formData.state} {formData.zip}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-midnight-400 mb-1">Property Type</p>
                  <p className="text-gray-900 dark:text-white">{getPropertyTypeLabel(formData.propertyType)}</p>
                </div>
              </div>
              
              {/* Additional Contacts in Confirmation */}
              {(formData.significantOtherName || formData.significantOtherPhone || formData.otherDecisionMakers || formData.otherDecisionMakersPhones) && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-midnight-700">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-base">Additional Contacts</h4>
                  {formData.significantOtherName && (
                    <div className="mb-2">
                      <p className="text-gray-600 dark:text-midnight-400 mb-1">Significant Other</p>
                      <p className="text-gray-900 dark:text-white">{formData.significantOtherName}</p>
                      {formData.significantOtherPhone && (
                        <p className="text-gray-600 dark:text-midnight-400 text-xs mt-1">{formData.significantOtherPhone}</p>
                      )}
                    </div>
                  )}
                  {formData.otherDecisionMakers && (
                    <div>
                      <p className="text-gray-600 dark:text-midnight-400 mb-1">Other Decision Makers</p>
                      <p className="text-gray-900 dark:text-white">{formData.otherDecisionMakers}</p>
                      {formData.otherDecisionMakersPhones && (
                        <p className="text-gray-600 dark:text-midnight-400 text-xs mt-1">{formData.otherDecisionMakersPhones}</p>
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
                  <p className="text-gray-900 dark:text-white">{getServiceNames()}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-midnight-400 mb-1">Preferred Appointment</p>
                  <p className="text-gray-900 dark:text-white">{formatDate(formData.appointmentTime)}</p>
                </div>
              </div>
            </div>

            <div className="pt-6 flex justify-between border-t border-gray-200 dark:border-midnight-700">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-secondary px-8 py-3"
              >
                <svg className="inline-block mr-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                Back to Edit
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="btn-primary px-8 py-3"
              >
                Submit Estimate
                <svg className="inline-block ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

