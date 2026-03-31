'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Sample leaderboard data
const leaderboardData = [
  {
    rank: 1,
    name: 'Mike Johnson',
    totalAppointments: 24,
    avgQuality: 4.8,
    confirmed: 22,
    pending: 2,
    source: { web: 8, door: 16 },
    badge: '🥇',
  },
  {
    rank: 2,
    name: 'Emily Chen',
    totalAppointments: 21,
    avgQuality: 4.7,
    confirmed: 19,
    pending: 2,
    source: { web: 6, door: 15 },
    badge: '🥈',
  },
  {
    rank: 3,
    name: 'Sarah Davis',
    totalAppointments: 18,
    avgQuality: 4.6,
    confirmed: 17,
    pending: 1,
    source: { web: 10, door: 8 },
    badge: '🥉',
  },
  {
    rank: 4,
    name: 'John Doe', // Current user
    totalAppointments: 16,
    avgQuality: 4.5,
    confirmed: 14,
    pending: 2,
    source: { web: 5, door: 11 },
    badge: '4',
    isCurrentUser: true,
  },
  {
    rank: 5,
    name: 'Jessica Wilson',
    totalAppointments: 14,
    avgQuality: 4.4,
    confirmed: 13,
    pending: 1,
    source: { web: 7, door: 7 },
    badge: '5',
  },
  {
    rank: 6,
    name: 'Robert Brown',
    totalAppointments: 12,
    avgQuality: 4.3,
    confirmed: 11,
    pending: 1,
    source: { web: 4, door: 8 },
    badge: '6',
  },
];

// Current user data for CDR view
const currentUser = leaderboardData.find(p => p.isCurrentUser);

export default function LeaderboardPage() {
  const [sortBy, setSortBy] = useState('total'); // total, quality, confirmed
  const [userRole, setUserRole] = useState('admin');

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'admin';
    setUserRole(storedRole);
  }, []);

  const isCDR = userRole === 'cdr';

  const sortedData = [...leaderboardData].sort((a, b) => {
    if (sortBy === 'total') return b.totalAppointments - a.totalAppointments;
    if (sortBy === 'quality') return b.avgQuality - a.avgQuality;
    if (sortBy === 'confirmed') return b.confirmed - a.confirmed;
    return 0;
  });

  const getQualityColor = (quality) => {
    if (quality >= 4.7) return 'text-emerald-600 dark:text-emerald-400';
    if (quality >= 4.4) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-orange-600 dark:text-orange-400';
  };

  const getQualityBg = (quality) => {
    if (quality >= 4.7) return 'bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/20 dark:border-transparent';
    if (quality >= 4.4) return 'bg-yellow-500/10 dark:bg-yellow-500/20 border border-yellow-500/20 dark:border-transparent';
    return 'bg-orange-500/10 dark:bg-orange-500/20 border border-orange-500/20 dark:border-transparent';
  };

  // CDR View - Personal Stats Dashboard
  if (isCDR) {
    return (
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">My Performance</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Track your personal appointment statistics and rankings</p>
        </div>

        {/* Personal Stats Hero */}
        <div className="glass-card p-8 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-4xl shadow-lg shadow-cyan-500/30">
                {currentUser.badge}
              </div>
              <div>
                <p className="text-sm text-cyan-400 font-medium mb-1">Current Rank</p>
                <h2 className="text-4xl font-bold text-white">#{currentUser.rank}</h2>
                <p className="text-midnight-300 text-sm">out of {leaderboardData.length} team members</p>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <div className="text-center md:text-left">
                <p className="text-midnight-400 text-sm mb-1">Total Appointments</p>
                <p className="text-3xl font-bold text-white">{currentUser.totalAppointments}</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-midnight-400 text-sm mb-1">Quality Score</p>
                <p className={`text-3xl font-bold ${getQualityColor(currentUser.avgQuality)}`}>{currentUser.avgQuality}</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-midnight-400 text-sm mb-1">Confirmed</p>
                <p className="text-3xl font-bold text-emerald-400">{currentUser.confirmed}</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-midnight-400 text-sm mb-1">Pending</p>
                <p className="text-3xl font-bold text-yellow-400">{currentUser.pending}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Personal Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Confirmation Rate */}
          <div className="glass-card p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Confirmation Rate</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl font-bold text-white">
                {((currentUser.confirmed / currentUser.totalAppointments) * 100).toFixed(0)}%
              </div>
              <div className="flex-1">
                <div className="h-4 bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                    style={{ width: `${(currentUser.confirmed / currentUser.totalAppointments) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-midnight-400">Confirmed: <span className="text-emerald-400 font-medium">{currentUser.confirmed}</span></span>
              <span className="text-midnight-400">Pending: <span className="text-yellow-400 font-medium">{currentUser.pending}</span></span>
            </div>
          </div>

          {/* Source Breakdown */}
          <div className="glass-card p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Appointment Sources</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-midnight-400 text-sm flex items-center gap-2">
                    <span className="text-lg">🌐</span> Web Appointments
                  </span>
                  <span className="text-white font-medium">{currentUser.source.web}</span>
                </div>
                <div className="h-2 bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-400"
                    style={{ width: `${(currentUser.source.web / currentUser.totalAppointments) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-midnight-400 text-sm flex items-center gap-2">
                    <span className="text-lg">🚪</span> Door Appointments
                  </span>
                  <span className="text-white font-medium">{currentUser.source.door}</span>
                </div>
                <div className="h-2 bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500"
                    style={{ width: `${(currentUser.source.door / currentUser.totalAppointments) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Rankings (Simplified) */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-2">Team Rankings</h2>
          <p className="text-midnight-400 text-sm mb-6">See where you stand compared to the team</p>
          
          <div className="space-y-3">
            {sortedData.map((person, index) => (
              <div
                key={person.rank}
                className={`p-4 rounded-xl border transition-all ${
                  person.isCurrentUser
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 border-cyan-500/40 ring-2 ring-cyan-500/20'
                    : 'bg-midnight-800/30 border-midnight-700/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl ${
                    person.isCurrentUser ? 'bg-cyan-500/30' : 'bg-midnight-700'
                  }`}>
                    {person.badge}
                  </div>

                  {/* Name */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${person.isCurrentUser ? 'text-cyan-400' : 'text-white'}`}>
                        {person.name}
                      </span>
                      {person.isCurrentUser && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                          You
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Stats - Only show totals for others, detailed for self */}
                  {person.isCurrentUser ? (
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="text-white font-semibold">{person.totalAppointments}</p>
                        <p className="text-midnight-400 text-xs">Total</p>
                      </div>
                      <div className="text-center">
                        <p className={`font-semibold ${getQualityColor(person.avgQuality)}`}>{person.avgQuality}</p>
                        <p className="text-midnight-400 text-xs">Quality</p>
                      </div>
                      <div className="text-center">
                        <p className="text-emerald-400 font-semibold">{person.confirmed}</p>
                        <p className="text-midnight-400 text-xs">Confirmed</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-right">
                      <p className="text-white font-semibold">{person.totalAppointments}</p>
                      <p className="text-midnight-400 text-xs">appointments</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals Section */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Goals to Reach Next Rank</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-midnight-800/50 border border-midnight-700">
              <p className="text-midnight-400 text-sm mb-2">Appointments Needed</p>
              <p className="text-2xl font-bold text-white">+{leaderboardData.find(p => p.rank === currentUser.rank - 1)?.totalAppointments - currentUser.totalAppointments || 0}</p>
              <p className="text-midnight-400 text-xs mt-1">to reach rank #{currentUser.rank - 1}</p>
            </div>
            <div className="p-4 rounded-xl bg-midnight-800/50 border border-midnight-700">
              <p className="text-midnight-400 text-sm mb-2">Quality Target</p>
              <p className="text-2xl font-bold text-white">{(leaderboardData.find(p => p.rank === currentUser.rank - 1)?.avgQuality || 0).toFixed(1)}</p>
              <p className="text-midnight-400 text-xs mt-1">average quality score</p>
            </div>
            <div className="p-4 rounded-xl bg-midnight-800/50 border border-midnight-700">
              <p className="text-midnight-400 text-sm mb-2">Team Average</p>
              <p className="text-2xl font-bold text-white">
                {(leaderboardData.reduce((sum, p) => sum + p.totalAppointments, 0) / leaderboardData.length).toFixed(0)}
              </p>
              <p className="text-midnight-400 text-xs mt-1">appointments per person</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Admin View - Full Leaderboard
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Appointment Leaderboard</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Track performance by number and quality of appointments set</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('total')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              sortBy === 'total'
                ? 'bg-ember-500 text-white'
                : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
            }`}
          >
            By Total
          </button>
          <button
            onClick={() => setSortBy('quality')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              sortBy === 'quality'
                ? 'bg-ember-500 text-white'
                : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
            }`}
          >
            By Quality
          </button>
          <button
            onClick={() => setSortBy('confirmed')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              sortBy === 'confirmed'
                ? 'bg-ember-500 text-white'
                : 'bg-gray-200 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-300 dark:hover:bg-midnight-700'
            }`}
          >
            By Confirmed
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Total Appointments</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {leaderboardData.reduce((sum, person) => sum + person.totalAppointments, 0)}
          </p>
        </div>
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Average Quality</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {(leaderboardData.reduce((sum, person) => sum + person.avgQuality, 0) / leaderboardData.length).toFixed(1)}
          </p>
        </div>
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Confirmed</p>
          <p className="text-3xl font-bold text-emerald-400">
            {leaderboardData.reduce((sum, person) => sum + person.confirmed, 0)}
          </p>
        </div>
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Pending</p>
          <p className="text-3xl font-bold text-yellow-400">
            {leaderboardData.reduce((sum, person) => sum + person.pending, 0)}
          </p>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="glass-card p-6">
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Top Performers</h2>
        <div className="space-y-4">
          {sortedData.map((person, index) => (
            <Link
              key={person.rank}
              href={`/dashboard/team/${encodeURIComponent(person.name)}`}
              className={`group block p-4 rounded-xl border transition-all cursor-pointer ${
                index === 0
                  ? 'bg-gradient-to-r from-ember-500/10 to-transparent border-ember-500/30 hover:from-ember-500/15 hover:border-ember-500/50'
                  : 'bg-gray-50 dark:bg-midnight-800/50 border-gray-200 dark:border-midnight-700 hover:border-gray-300 dark:hover:border-midnight-600 hover:bg-gray-100 dark:hover:bg-midnight-800/70'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-200 dark:bg-midnight-700 flex items-center justify-center text-2xl">
                  {person.badge}
                </div>

                {/* Name and Stats */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold text-gray-900 dark:text-white text-lg group-hover:text-ember-400 transition-colors inline-flex items-center gap-2">
                      {person.name}
                      <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getQualityBg(person.avgQuality)} ${getQualityColor(person.avgQuality)}`}>
                      {person.avgQuality.toFixed(1)}/5.0 Quality
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600 dark:text-midnight-400 mb-1">Total</p>
                      <p className="text-gray-900 dark:text-white font-medium">{person.totalAppointments}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-midnight-400 mb-1">Confirmed</p>
                      <p className="text-emerald-400 font-medium">{person.confirmed}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-midnight-400 mb-1">Pending</p>
                      <p className="text-yellow-400 font-medium">{person.pending}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-midnight-400 mb-1">Source</p>
                      <div className="flex gap-2">
                        <span className="text-blue-400 text-xs">🌐 {person.source.web}</span>
                        <span className="text-amber-400 text-xs">🚪 {person.source.door}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-600 dark:text-midnight-400">Confirmation Rate</span>
                  <span className="text-xs text-gray-600 dark:text-midnight-400">
                    {((person.confirmed / person.totalAppointments) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-ember-500 to-ember-600 transition-all duration-500"
                    style={{ width: `${(person.confirmed / person.totalAppointments) * 100}%` }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Source Breakdown</h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 dark:text-midnight-400 text-sm">Web Appointments</span>
                <span className="text-gray-900 dark:text-white font-medium">
                  {leaderboardData.reduce((sum, person) => sum + person.source.web, 0)}
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-400 dark:bg-blue-500"
                  style={{
                    width: `${
                      (leaderboardData.reduce((sum, person) => sum + person.source.web, 0) /
                        leaderboardData.reduce((sum, person) => sum + person.totalAppointments, 0)) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 dark:text-midnight-400 text-sm">Door Appointments</span>
                <span className="text-gray-900 dark:text-white font-medium">
                  {leaderboardData.reduce((sum, person) => sum + person.source.door, 0)}
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500"
                  style={{
                    width: `${
                      (leaderboardData.reduce((sum, person) => sum + person.source.door, 0) /
                        leaderboardData.reduce((sum, person) => sum + person.totalAppointments, 0)) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quality Distribution</h3>
          <div className="space-y-2.5">
            {[
              { label: 'Excellent (4.7+)', count: leaderboardData.filter(p => p.avgQuality >= 4.7).length, color: 'emerald', bgColor: 'bg-emerald-500' },
              { label: 'Good (4.4-4.6)', count: leaderboardData.filter(p => p.avgQuality >= 4.4 && p.avgQuality < 4.7).length, color: 'yellow', bgColor: 'bg-yellow-500' },
              { label: 'Fair (4.0-4.3)', count: leaderboardData.filter(p => p.avgQuality >= 4.0 && p.avgQuality < 4.4).length, color: 'orange', bgColor: 'bg-orange-500' },
            ].map((category) => {
              const percentage = (category.count / leaderboardData.length) * 100;
              return (
                <div key={category.label} className="flex items-center gap-3">
                  <span className="text-midnight-400 text-xs w-24 flex-shrink-0">{category.label}</span>
                  <div className="flex-1 h-1.5 bg-midnight-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${category.bgColor} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5 w-12 justify-end">
                    <span className="text-gray-900 dark:text-white font-semibold text-sm">{category.count}</span>
                    <span className="text-gray-600 dark:text-midnight-400 text-xs">({percentage.toFixed(0)}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
