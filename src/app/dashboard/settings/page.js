'use client';

import { useState } from 'react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    projectUpdates: true,
    taskReminders: true,
    teamMessages: true,
    marketing: false,
  });

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Page Header */}
      <div>
        <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-midnight-300 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="glass-card p-6">
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Profile</h2>
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-ember-400 to-midnight-500 flex items-center justify-center text-white text-2xl font-bold">
              JD
            </div>
            <button className="btn-secondary text-sm">Change Photo</button>
          </div>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="form-label">First Name</label>
              <input
                type="text"
                defaultValue="John"
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Last Name</label>
              <input
                type="text"
                defaultValue="Doe"
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                defaultValue="john@example.com"
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Phone</label>
              <input
                type="tel"
                defaultValue="(512) 555-0123"
                className="form-input"
              />
            </div>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-midnight-700 flex justify-end">
          <button className="btn-primary">Save Changes</button>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="glass-card p-6">
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Notifications</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-gray-700 dark:text-midnight-200 font-medium mb-4">Notification Channels</h3>
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
                { key: 'push', label: 'Push Notifications', desc: 'Receive push notifications in browser' },
                { key: 'sms', label: 'SMS Notifications', desc: 'Receive text message alerts' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl">
                  <div>
                    <p className="text-gray-900 dark:text-white font-medium">{item.label}</p>
                    <p className="text-gray-600 dark:text-midnight-400 text-sm">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                    className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ember-500 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-midnight-800 ${
                      notifications[item.key] ? 'bg-ember-500' : 'bg-gray-300 dark:bg-midnight-600'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications[item.key] ? 'translate-x-7' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-gray-700 dark:text-midnight-200 font-medium mb-4">Notification Types</h3>
            <div className="space-y-4">
              {[
                { key: 'projectUpdates', label: 'Project Updates', desc: 'Get notified when projects are updated' },
                { key: 'taskReminders', label: 'Task Reminders', desc: 'Receive reminders for upcoming tasks' },
                { key: 'teamMessages', label: 'Team Messages', desc: 'Get notified for new messages' },
                { key: 'marketing', label: 'Marketing & Tips', desc: 'Receive tips and product updates' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl">
                  <div>
                    <p className="text-gray-900 dark:text-white font-medium">{item.label}</p>
                    <p className="text-gray-600 dark:text-midnight-400 text-sm">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                    className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ember-500 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-midnight-800 ${
                      notifications[item.key] ? 'bg-ember-500' : 'bg-gray-300 dark:bg-midnight-600'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications[item.key] ? 'translate-x-7' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="glass-card p-6">
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Security</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl">
            <div>
              <p className="text-gray-900 dark:text-white font-medium">Password</p>
              <p className="text-gray-600 dark:text-midnight-400 text-sm">Last changed 30 days ago</p>
            </div>
            <button className="btn-secondary">Change Password</button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl">
            <div>
              <p className="text-gray-900 dark:text-white font-medium">Two-Factor Authentication</p>
              <p className="text-gray-600 dark:text-midnight-400 text-sm">Add an extra layer of security</p>
            </div>
            <button className="btn-secondary">Enable 2FA</button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl">
            <div>
              <p className="text-gray-900 dark:text-white font-medium">Active Sessions</p>
              <p className="text-gray-600 dark:text-midnight-400 text-sm">Manage your active sessions</p>
            </div>
            <button className="btn-secondary">View Sessions</button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="glass-card p-6 border-red-500/30">
        <h2 className="font-display font-semibold text-xl text-red-400 mb-6">Danger Zone</h2>
        <div className="flex items-center justify-between p-4 bg-red-500/10 rounded-xl border border-red-500/30">
          <div>
            <p className="text-gray-900 dark:text-white font-medium">Delete Account</p>
            <p className="text-gray-600 dark:text-midnight-400 text-sm">Permanently delete your account and all data</p>
          </div>
          <button className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/50 rounded-xl hover:bg-red-500/30 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

