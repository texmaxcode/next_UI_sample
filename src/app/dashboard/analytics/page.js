'use client';

import { useState } from 'react';
import Link from 'next/link';

// Sample team performance data
const teamData = {
  totalAppointments: 105,
  totalConfirmed: 96,
  totalPending: 9,
  avgQuality: 4.6,
  totalRevenue: 187000,
  monthlyTrend: [
    { month: 'Aug', appointments: 85, confirmed: 78, quality: 4.5 },
    { month: 'Sep', appointments: 92, confirmed: 85, quality: 4.5 },
    { month: 'Oct', appointments: 98, confirmed: 90, quality: 4.6 },
    { month: 'Nov', appointments: 102, confirmed: 94, quality: 4.6 },
    { month: 'Dec', appointments: 105, confirmed: 96, quality: 4.6 },
  ],
  sourceBreakdown: [
    { source: 'Web', count: 38, percentage: 36 },
    { source: 'Door', count: 67, percentage: 64 },
  ],
  qualityDistribution: [
    { range: '5.0', count: 28, percentage: 27 },
    { range: '4.5-4.9', count: 52, percentage: 50 },
    { range: '4.0-4.4', count: 20, percentage: 19 },
    { range: '<4.0', count: 5, percentage: 4 },
  ],
  teamMembers: [
    {
      name: 'Mike Johnson',
      totalAppointments: 24,
      confirmed: 22,
      pending: 2,
      avgQuality: 4.8,
      source: { web: 8, door: 16 },
      monthlyGrowth: 8.3,
      confirmationRate: 91.7,
    },
    {
      name: 'Emily Chen',
      totalAppointments: 21,
      confirmed: 19,
      pending: 2,
      avgQuality: 4.7,
      source: { web: 6, door: 15 },
      monthlyGrowth: 5.0,
      confirmationRate: 90.5,
    },
    {
      name: 'Sarah Davis',
      totalAppointments: 18,
      confirmed: 17,
      pending: 1,
      avgQuality: 4.6,
      source: { web: 10, door: 8 },
      monthlyGrowth: 5.9,
      confirmationRate: 94.4,
    },
    {
      name: 'David Martinez',
      totalAppointments: 16,
      confirmed: 14,
      pending: 2,
      avgQuality: 4.5,
      source: { web: 5, door: 11 },
      monthlyGrowth: 6.7,
      confirmationRate: 87.5,
    },
    {
      name: 'Jessica Wilson',
      totalAppointments: 14,
      confirmed: 13,
      pending: 1,
      avgQuality: 4.4,
      source: { web: 7, door: 7 },
      monthlyGrowth: 7.7,
      confirmationRate: 92.9,
    },
    {
      name: 'Robert Brown',
      totalAppointments: 12,
      confirmed: 11,
      pending: 1,
      avgQuality: 4.3,
      source: { web: 4, door: 8 },
      monthlyGrowth: 9.1,
      confirmationRate: 91.7,
    },
  ],
};

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('6months'); // 6months, 12months, alltime

  const maxAppointments = Math.max(...teamData.monthlyTrend.map(d => d.appointments));
  const maxQuality = 5.0;

  const getQualityColor = (quality) => {
    if (quality >= 4.7) return 'text-emerald-400';
    if (quality >= 4.4) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getQualityBg = (quality) => {
    if (quality >= 4.7) return 'bg-emerald-500/20';
    if (quality >= 4.4) return 'bg-yellow-500/20';
    return 'bg-orange-500/20';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Team Analytics</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Appointment setting performance across the entire team</p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-gray-100 dark:bg-midnight-800 border border-gray-300 dark:border-midnight-700 text-gray-900 dark:text-white rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-ember-500"
          >
            <option value="6months">Last 6 months</option>
            <option value="12months">Last 12 months</option>
            <option value="alltime">All time</option>
          </select>
          <button className="btn-secondary flex items-center gap-2 text-sm">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Total Appointments</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{teamData.totalAppointments}</p>
          <p className="text-emerald-400 text-sm mt-2">+{teamData.monthlyTrend[teamData.monthlyTrend.length - 1].appointments - teamData.monthlyTrend[0].appointments} this period</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Confirmed</p>
          <p className="text-3xl font-bold text-emerald-400">{teamData.totalConfirmed}</p>
          <p className="text-gray-600 dark:text-midnight-400 text-sm mt-2">{((teamData.totalConfirmed / teamData.totalAppointments) * 100).toFixed(1)}% confirmation rate</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Average Quality</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{teamData.avgQuality.toFixed(1)}</p>
          <p className="text-emerald-400 text-sm mt-2">+0.1 vs last period</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Pending</p>
          <p className="text-3xl font-bold text-yellow-400">{teamData.totalPending}</p>
          <p className="text-gray-600 dark:text-midnight-400 text-sm mt-2">{((teamData.totalPending / teamData.totalAppointments) * 100).toFixed(1)}% pending</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trend Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="mb-6">
            <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-3 sm:mb-0">Monthly Performance Trend</h2>
            <div className="flex items-center gap-4 text-sm flex-wrap sm:justify-end">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-ember-500" />
                Appointments
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                Confirmed
              </span>
            </div>
          </div>
          
          {/* Combined Bar Chart */}
          <div className="flex items-end justify-between gap-3 h-64">
            {teamData.monthlyTrend.map((data) => {
              const appointmentsHeight = (data.appointments / maxAppointments) * 100;
              const confirmedHeight = (data.confirmed / maxAppointments) * 100;
              return (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col items-center justify-end" style={{ height: '192px' }}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-900 dark:text-white text-xs font-medium">{data.appointments}</span>
                      <span className="text-emerald-400 text-xs font-medium">({data.confirmed})</span>
                    </div>
                    <div className="w-full flex items-end justify-center gap-1" style={{ height: '180px' }}>
                      <div 
                        className="flex-1 bg-gradient-to-t from-ember-600 to-ember-400 rounded-t transition-all hover:from-ember-500 hover:to-ember-300"
                        style={{ height: `${appointmentsHeight}%`, minHeight: '8px' }}
                        title={`${data.appointments} appointments`}
                      />
                      <div 
                        className="flex-1 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t transition-all hover:from-emerald-500 hover:to-emerald-300"
                        style={{ height: `${confirmedHeight}%`, minHeight: '8px' }}
                        title={`${data.confirmed} confirmed`}
                      />
                    </div>
                  </div>
                  <span className="text-midnight-400 text-sm mt-2">{data.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quality Distribution */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Quality Distribution</h2>
          <div className="space-y-2.5">
            {teamData.qualityDistribution.map((item) => (
              <div key={item.range} className="flex items-center gap-3">
                <span className="text-gray-600 dark:text-midnight-400 text-xs w-20 flex-shrink-0">{item.range}</span>
                <div className="flex-1 h-1.5 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-ember-500 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <div className="flex items-center gap-1.5 w-12 justify-end">
                  <span className="text-gray-900 dark:text-white font-semibold text-sm">{item.count}</span>
                  <span className="text-gray-600 dark:text-midnight-400 text-xs">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Source Breakdown and Team Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Source Breakdown */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Source Breakdown</h2>
          <div className="space-y-4">
            {teamData.sourceBreakdown.map((item) => (
              <div key={item.source}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{item.source === 'Web' ? '🌐' : '🚪'}</span>
                    <span className="text-gray-700 dark:text-midnight-200 text-sm font-medium">{item.source}</span>
                  </div>
                  <span className="text-gray-900 dark:text-white font-semibold">{item.count} ({item.percentage}%)</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.source === 'Web' ? 'bg-blue-400 dark:bg-blue-500' : 'bg-amber-500'} transition-all duration-500`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members Performance */}
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Team Member Performance</h2>
          <div className="space-y-3">
            {teamData.teamMembers.map((member, index) => (
              <Link
                key={member.name}
                href={`/dashboard/team/${encodeURIComponent(member.name)}`}
                className="group block p-4 rounded-xl border border-gray-200 dark:border-midnight-700 bg-gray-50 dark:bg-midnight-800/50 hover:bg-gray-100 dark:hover:bg-midnight-800/70 hover:border-gray-300 dark:hover:border-midnight-600 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left side - Rank and Name */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-midnight-500 to-midnight-600 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-lg group-hover:text-ember-400 transition-colors">
                          {member.name}
                        </h3>
                        <div className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getQualityBg(member.avgQuality)} ${getQualityColor(member.avgQuality)}`}>
                          {member.avgQuality.toFixed(1)}/5.0
                        </div>
                        <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 dark:text-midnight-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                      <div className="flex items-center gap-4 text-sm flex-wrap">
                        <span className="text-gray-600 dark:text-midnight-400">
                          <span className="text-gray-900 dark:text-white font-medium">{member.totalAppointments}</span> total
                        </span>
                        <span className="text-gray-600 dark:text-midnight-400">
                          <span className="text-emerald-400 font-medium">{member.confirmed}</span> confirmed
                        </span>
                        <span className="text-gray-600 dark:text-midnight-400">
                          <span className="text-yellow-400 font-medium">{member.pending}</span> pending
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right side - Confirmation Rate */}
                  <div className="flex-shrink-0 text-right">
                    <p className="text-emerald-400 text-lg font-semibold">{member.confirmationRate.toFixed(1)}%</p>
                    <p className="text-gray-600 dark:text-midnight-400 text-xs">Confirmation</p>
                  </div>
                </div>
                
                {/* Bottom section - Sources, Progress, Growth */}
                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-midnight-700">
                  <div className="flex items-center gap-3 sm:gap-4 text-xs flex-wrap">
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-blue-400">🌐 {member.source.web}</span>
                      <span className="text-amber-400">🚪 {member.source.door}</span>
                    </div>
                    <div className="flex-1 h-1.5 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden min-w-[100px]">
                      <div
                        className="h-full bg-gradient-to-r from-ember-500 to-ember-600 transition-all duration-500"
                        style={{ width: `${member.confirmationRate}%` }}
                      />
                    </div>
                    <span className="text-gray-600 dark:text-midnight-400 flex-shrink-0">+{member.monthlyGrowth.toFixed(1)}% growth</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Quality Trend */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Quality Trend</h2>
          <div className="flex items-end justify-between gap-3 h-48">
            {teamData.monthlyTrend.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col items-center justify-end h-40">
                  <span className="text-gray-900 dark:text-white text-sm font-medium mb-2">
                    {data.quality.toFixed(1)}
                  </span>
                  <div 
                    className="w-full bg-gradient-to-t from-ember-600 to-ember-400 rounded-t-lg transition-all hover:from-ember-500 hover:to-ember-300"
                    style={{ height: `${(data.quality / maxQuality) * 100}%` }}
                  />
                </div>
                <span className="text-midnight-400 text-sm">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Confirmation Rate by Source */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Confirmation Rate by Source</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌐</span>
                  <span className="text-gray-700 dark:text-midnight-200 text-sm font-medium">Web Appointments</span>
                </div>
                <span className="text-gray-900 dark:text-white font-semibold">92.1%</span>
              </div>
                <div className="h-3 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 dark:bg-blue-500 transition-all duration-500" style={{ width: '92.1%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🚪</span>
                  <span className="text-gray-700 dark:text-midnight-200 text-sm font-medium">Door Appointments</span>
                </div>
                <span className="text-gray-900 dark:text-white font-semibold">91.0%</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: '91.0%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

