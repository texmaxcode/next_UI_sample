'use client';

import { useState, useEffect } from 'react';

export default function DateTimePicker({ value, onChange, label, required = false }) {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(value ? new Date(value) : new Date());
  const [selectedTime, setSelectedTime] = useState(value ? new Date(value).toTimeString().slice(0, 5) : '09:00');
  const [currentMonth, setCurrentMonth] = useState(selectedDate);

  // Sync with value prop changes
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
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Add days of the month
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

  const formatDisplayDate = (date) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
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
    <div className="relative">
      <label className="block text-sm font-medium text-midnight-200 mb-2">
        {label} {required && <span className="text-ember-400">*</span>}
      </label>
      <button
        type="button"
        onClick={() => setShowCalendar(!showCalendar)}
        className="w-full px-4 py-3 bg-midnight-800 border border-midnight-700 rounded-xl text-white placeholder-midnight-400 focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20 text-left flex items-center justify-between"
      >
        <span className={value ? 'text-white' : 'text-midnight-400'}>
          {value ? formatDisplayDate(new Date(value)) : 'Select date and time'}
        </span>
        <svg className="w-5 h-5 text-midnight-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>

      {showCalendar && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowCalendar(false)}
          />
          <div className="absolute z-50 mt-2 w-full max-w-md bg-midnight-800 border border-midnight-700 rounded-xl shadow-2xl overflow-hidden">
            {/* Calendar Header */}
            <div className="p-4 bg-midnight-900 border-b border-midnight-700">
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => navigateMonth(-1)}
                  className="p-2 hover:bg-midnight-800 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-midnight-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h3 className="text-white font-semibold text-lg">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h3>
                <button
                  type="button"
                  onClick={() => navigateMonth(1)}
                  className="p-2 hover:bg-midnight-800 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-midnight-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Day Names */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-midnight-400 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {getDaysInMonth(currentMonth).map((date, index) => {
                  if (!date) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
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
                        aspect-square rounded-lg text-sm font-medium transition-all
                        ${isSelected
                          ? 'bg-ember-500 text-white'
                          : isToday
                          ? 'bg-ember-500/20 text-ember-400 border border-ember-500/50'
                          : isDisabled
                          ? 'text-midnight-600 cursor-not-allowed'
                          : 'text-midnight-300 hover:bg-midnight-700 hover:text-white'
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
            <div className="p-4 bg-midnight-800">
              <h4 className="text-white font-medium mb-3">Select Time</h4>
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto">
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
                        px-3 py-2 rounded-lg text-sm font-medium transition-all
                        ${isSelected
                          ? 'bg-ember-500 text-white'
                          : 'bg-midnight-700 text-midnight-300 hover:bg-midnight-600 hover:text-white'
                        }
                      `}
                    >
                      {displayTime}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-midnight-900 border-t border-midnight-700 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCalendar(false)}
                className="px-4 py-2 bg-midnight-700 text-midnight-300 rounded-lg hover:bg-midnight-600 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setShowCalendar(false)}
                className="px-4 py-2 bg-ember-500 text-white rounded-lg hover:bg-ember-400 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

