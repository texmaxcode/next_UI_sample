'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import ThemeSwitcher from './ThemeSwitcher';

// Sample notifications data
const sampleNotifications = [
  {
    id: 1,
    title: 'New Appointment Scheduled',
    message: 'John Doe scheduled an appointment for tomorrow at 2:00 PM',
    time: '5 minutes ago',
    type: 'appointment',
    read: false,
    link: '/dashboard/appointments/1',
  },
  {
    id: 2,
    title: 'Appointment Confirmed',
    message: 'Jane Smith confirmed her appointment for Dec 18',
    time: '1 hour ago',
    type: 'confirmation',
    read: false,
    link: '/dashboard/appointments/2',
  },
  {
    id: 3,
    title: 'Team Member Update',
    message: 'Mike Johnson completed 3 appointments today',
    time: '2 hours ago',
    type: 'team',
    read: true,
    link: '/dashboard/team/mike-johnson',
  },
  {
    id: 4,
    title: 'Quality Score Update',
    message: 'Your average quality score increased to 4.8',
    time: '3 hours ago',
    type: 'quality',
    read: true,
    link: '/dashboard/leaderboard',
  },
];

export default function DashboardHeader({ onMenuClick }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(sampleNotifications);
  const notificationsRef = useRef(null);

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };

    if (notificationsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [notificationsOpen]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-midnight-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-midnight-800 transition-colors duration-300">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 text-gray-600 dark:text-midnight-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

         
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Quick actions */}
          <Link 
            href="/dashboard/estimates/new"
            className="p-2 text-gray-600 dark:text-midnight-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </Link>

          {/* Theme Switcher */}
          <ThemeSwitcher />

          {/* Notifications */}
          <div className="relative" ref={notificationsRef}>
            <button 
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 text-gray-600 dark:text-midnight-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-ember-500 rounded-full" />
              )}
            </button>

            {/* Notifications Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-midnight-900 border border-gray-200 dark:border-midnight-700 rounded-xl shadow-xl overflow-hidden z-50 transition-colors duration-300">
                <div className="p-4 border-b border-gray-200 dark:border-midnight-700 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-xs text-ember-400 hover:text-ember-300 transition-colors"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center">
                      <p className="text-gray-500 dark:text-midnight-400 text-sm">No notifications</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-200 dark:divide-midnight-700">
                      {notifications.map((notification) => {
                        const NotificationContent = (
                          <div
                            onClick={() => markAsRead(notification.id)}
                            className={`p-4 hover:bg-gray-50 dark:hover:bg-midnight-800/50 transition-colors cursor-pointer ${
                              !notification.read ? 'bg-gray-50 dark:bg-midnight-800/30' : ''
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                                !notification.read ? 'bg-ember-500' : 'bg-transparent'
                              }`} />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                                  {notification.title}
                                </p>
                                <p className="text-xs text-gray-600 dark:text-midnight-400 mb-2 line-clamp-2">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-midnight-500">
                                  {notification.time}
                                </p>
                              </div>
                            </div>
                          </div>
                        );

                        return notification.link ? (
                          <Link key={notification.id} href={notification.link} onClick={() => setNotificationsOpen(false)}>
                            {NotificationContent}
                          </Link>
                        ) : (
                          <div key={notification.id}>
                            {NotificationContent}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                {notifications.length > 0 && (
                  <div className="p-3 border-t border-midnight-700 text-center">
                    <Link
                      href="/dashboard/notifications"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-sm text-ember-400 hover:text-ember-300 transition-colors inline-block"
                    >
                      View all notifications
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Profile dropdown */}
          <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-midnight-700">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-ember-400 to-midnight-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:ring-2 hover:ring-ember-500/50 transition-all">
              JD
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

