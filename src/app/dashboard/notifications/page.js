'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Sample notifications data - in real app, fetch from API
const sampleNotifications = [
  {
    id: 1,
    title: 'New Appointment Scheduled',
    message: 'John Doe scheduled an appointment for tomorrow at 2:00 PM',
    time: '5 minutes ago',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    type: 'appointment',
    read: false,
    link: '/dashboard/appointments/1',
  },
  {
    id: 2,
    title: 'Appointment Confirmed',
    message: 'Jane Smith confirmed her appointment for Dec 18',
    time: '1 hour ago',
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    type: 'confirmation',
    read: false,
    link: '/dashboard/appointments/2',
  },
  {
    id: 3,
    title: 'Team Member Update',
    message: 'Mike Johnson completed 3 appointments today',
    time: '2 hours ago',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    type: 'team',
    read: true,
    link: '/dashboard/team/mike-johnson',
  },
  {
    id: 4,
    title: 'Quality Score Update',
    message: 'Your average quality score increased to 4.8',
    time: '3 hours ago',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    type: 'quality',
    read: true,
    link: '/dashboard/leaderboard',
  },
  {
    id: 5,
    title: 'Project Status Update',
    message: 'Complete Exterior Renovation project is 44% complete',
    time: '5 hours ago',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    type: 'project',
    read: true,
    link: '/dashboard/projects/siding-roof-replacement',
  },
  {
    id: 6,
    title: 'Payment Received',
    message: 'Payment of $16,698.75 received for Complete Exterior Renovation',
    time: '1 day ago',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    type: 'payment',
    read: true,
    link: '/dashboard/projects/siding-roof-replacement',
  },
  {
    id: 7,
    title: 'New Project Created',
    message: 'Privacy Fence & Automatic Gate project has been created',
    time: '2 days ago',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    type: 'project',
    read: true,
    link: '/dashboard/projects/fence-gates',
  },
  {
    id: 8,
    title: 'Appointment Reminder',
    message: 'You have an appointment with Robert Williams tomorrow at 9:00 AM',
    time: '2 days ago',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    type: 'reminder',
    read: true,
    link: '/dashboard/appointments/3',
  },
];

const notificationIcons = {
  appointment: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  confirmation: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  team: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  quality: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  project: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  payment: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  reminder: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

const notificationColors = {
  appointment: 'bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20 dark:border-transparent',
  confirmation: 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 dark:border-transparent',
  team: 'bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 border border-violet-500/20 dark:border-transparent',
  quality: 'bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 dark:border-transparent',
  project: 'bg-ember-500/10 dark:bg-ember-500/20 text-ember-600 dark:text-ember-400 border border-ember-500/20 dark:border-transparent',
  payment: 'bg-green-500/10 dark:bg-green-500/20 text-green-600 dark:text-green-400 border border-green-500/20 dark:border-transparent',
  reminder: 'bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 dark:border-transparent',
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(sampleNotifications);
  const [filter, setFilter] = useState('all'); // all, unread, read

  const unreadCount = notifications.filter(n => !n.read).length;
  const readCount = notifications.filter(n => n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  const groupedNotifications = filteredNotifications.reduce((groups, notification) => {
    const date = new Date(notification.timestamp);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    let groupKey;
    if (date >= today) {
      groupKey = 'Today';
    } else if (date >= yesterday) {
      groupKey = 'Yesterday';
    } else {
      groupKey = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }
    
    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(notification);
    return groups;
  }, {});

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Stay updated with all your activities</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="btn-secondary text-sm flex items-center gap-2 self-start"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Mark all as read
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Total</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{notifications.length}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Unread</p>
          <p className="text-2xl font-bold text-ember-400">{unreadCount}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Read</p>
          <p className="text-2xl font-bold text-emerald-400">{readCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            filter === 'all'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            filter === 'unread'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          Unread ({unreadCount})
        </button>
        <button
          onClick={() => setFilter('read')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            filter === 'read'
              ? 'bg-ember-500 text-white'
              : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
          }`}
        >
          Read ({readCount})
        </button>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <svg className="w-16 h-16 text-gray-400 dark:text-midnight-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <p className="text-gray-600 dark:text-midnight-400 text-lg">No {filter === 'all' ? '' : filter} notifications</p>
          <p className="text-gray-500 dark:text-midnight-500 text-sm mt-2">
            {filter === 'unread' ? 'All caught up! No unread notifications.' : 'You\'re all set!'}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedNotifications).map(([dateGroup, groupNotifications]) => (
            <div key={dateGroup}>
              <h2 className="text-gray-600 dark:text-midnight-400 text-sm font-medium mb-3 px-2">{dateGroup}</h2>
              <div className="glass-card overflow-hidden">
                <div className="divide-y divide-gray-200 dark:divide-midnight-800">
                  {groupNotifications.map((notification) => {
                    const NotificationContent = (
                      <div className={`p-4 hover:bg-gray-50 dark:hover:bg-midnight-800/30 transition-colors cursor-pointer ${
                        !notification.read ? 'bg-gray-50 dark:bg-midnight-800/20' : ''
                      }`}>
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${notificationColors[notification.type]} flex items-center justify-center`}>
                            {notificationIcons[notification.type]}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                  {notification.title}
                                </p>
                                {!notification.read && (
                                  <span className="w-2 h-2 bg-ember-500 rounded-full flex-shrink-0" />
                                )}
                              </div>
                              <p className="text-sm text-gray-600 dark:text-midnight-300 mb-2">
                                {notification.message}
                              </p>
                              <div className="flex items-center gap-4">
                                <p className="text-xs text-gray-500 dark:text-midnight-500">
                                  {notification.time}
                                </p>
                                {notification.link && (
                                  <span className="text-xs text-ember-400">
                                    View details →
                                  </span>
                                )}
                              </div>
                              </div>

                              {/* Actions */}
                              <div 
                                className="flex items-center gap-2 flex-shrink-0"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {!notification.read && (
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    markAsRead(notification.id);
                                  }}
                                  className="p-1.5 text-gray-500 dark:text-midnight-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-700 rounded-lg transition-colors"
                                  title="Mark as read"
                                >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </button>
                              )}
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  deleteNotification(notification.id);
                                }}
                                className="p-1.5 text-gray-500 dark:text-midnight-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-midnight-700 rounded-lg transition-colors"
                                title="Delete"
                              >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );

                    return notification.link ? (
                      <Link
                        key={notification.id}
                        href={notification.link}
                        onClick={() => markAsRead(notification.id)}
                      >
                        {NotificationContent}
                      </Link>
                    ) : (
                      <div key={notification.id}>
                        {NotificationContent}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

