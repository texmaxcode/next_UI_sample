'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

// Sample team member data
const teamMembers = {
  'Mike Johnson': {
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    role: 'Sales Representative',
    joinDate: '2023-01-15',
    totalAppointments: 24,
    avgQuality: 4.8,
    confirmed: 22,
    pending: 2,
    source: { web: 8, door: 16 },
    monthlyData: [
      { month: 'Aug', appointments: 18, quality: 4.6 },
      { month: 'Sep', appointments: 20, quality: 4.7 },
      { month: 'Oct', appointments: 22, quality: 4.7 },
      { month: 'Nov', appointments: 23, quality: 4.8 },
      { month: 'Dec', appointments: 24, quality: 4.8 },
    ],
    weeklyData: [
      { week: 'Week 1', appointments: 5, confirmed: 4 },
      { week: 'Week 2', appointments: 6, confirmed: 6 },
      { week: 'Week 3', appointments: 7, confirmed: 6 },
      { week: 'Week 4', appointments: 6, confirmed: 6 },
    ],
    qualityDistribution: [
      { range: '5.0', count: 8 },
      { range: '4.5-4.9', count: 12 },
      { range: '4.0-4.4', count: 3 },
      { range: '<4.0', count: 1 },
    ],
  },
  'Emily Chen': {
    name: 'Emily Chen',
    email: 'emily.chen@example.com',
    role: 'Sales Representative',
    joinDate: '2023-03-20',
    totalAppointments: 21,
    avgQuality: 4.7,
    confirmed: 19,
    pending: 2,
    source: { web: 6, door: 15 },
    monthlyData: [
      { month: 'Aug', appointments: 15, quality: 4.5 },
      { month: 'Sep', appointments: 17, quality: 4.6 },
      { month: 'Oct', appointments: 19, quality: 4.6 },
      { month: 'Nov', appointments: 20, quality: 4.7 },
      { month: 'Dec', appointments: 21, quality: 4.7 },
    ],
    weeklyData: [
      { week: 'Week 1', appointments: 4, confirmed: 4 },
      { week: 'Week 2', appointments: 5, confirmed: 5 },
      { week: 'Week 3', appointments: 6, confirmed: 5 },
      { week: 'Week 4', appointments: 6, confirmed: 5 },
    ],
    qualityDistribution: [
      { range: '5.0', count: 6 },
      { range: '4.5-4.9', count: 11 },
      { range: '4.0-4.4', count: 3 },
      { range: '<4.0', count: 1 },
    ],
  },
  'Sarah Davis': {
    name: 'Sarah Davis',
    email: 'sarah.davis@example.com',
    role: 'Sales Representative',
    joinDate: '2023-05-10',
    totalAppointments: 18,
    avgQuality: 4.6,
    confirmed: 17,
    pending: 1,
    source: { web: 10, door: 8 },
    monthlyData: [
      { month: 'Aug', appointments: 12, quality: 4.4 },
      { month: 'Sep', appointments: 14, quality: 4.5 },
      { month: 'Oct', appointments: 16, quality: 4.5 },
      { month: 'Nov', appointments: 17, quality: 4.6 },
      { month: 'Dec', appointments: 18, quality: 4.6 },
    ],
    weeklyData: [
      { week: 'Week 1', appointments: 4, confirmed: 4 },
      { week: 'Week 2', appointments: 5, confirmed: 4 },
      { week: 'Week 3', appointments: 4, confirmed: 4 },
      { week: 'Week 4', appointments: 5, confirmed: 5 },
    ],
    qualityDistribution: [
      { range: '5.0', count: 4 },
      { range: '4.5-4.9', count: 10 },
      { range: '4.0-4.4', count: 3 },
      { range: '<4.0', count: 1 },
    ],
  },
  'Web Form': {
    name: 'Web Form',
    email: 'web@example.com',
    role: 'Automated System',
    joinDate: '2023-01-01',
    totalAppointments: 15,
    avgQuality: 4.3,
    confirmed: 12,
    pending: 3,
    source: { web: 15, door: 0 },
    monthlyData: [
      { month: 'Aug', appointments: 10, quality: 4.2 },
      { month: 'Sep', appointments: 12, quality: 4.2 },
      { month: 'Oct', appointments: 13, quality: 4.3 },
      { month: 'Nov', appointments: 14, quality: 4.3 },
      { month: 'Dec', appointments: 15, quality: 4.3 },
    ],
    weeklyData: [
      { week: 'Week 1', appointments: 3, confirmed: 3 },
      { week: 'Week 2', appointments: 4, confirmed: 3 },
      { week: 'Week 3', appointments: 4, confirmed: 3 },
      { week: 'Week 4', appointments: 4, confirmed: 3 },
    ],
    qualityDistribution: [
      { range: '5.0', count: 2 },
      { range: '4.5-4.9', count: 6 },
      { range: '4.0-4.4', count: 5 },
      { range: '<4.0', count: 2 },
    ],
  },
};

export default function TeamMemberStatsPage() {
  const params = useParams();
  const router = useRouter();
  const memberId = decodeURIComponent(params.id);
  const [member, setMember] = useState(null);

  useEffect(() => {
    const memberData = teamMembers[memberId];
    if (memberData) {
      setMember(memberData);
    }
  }, [memberId]);

  if (!member) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ember-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-midnight-300">Loading team member statistics...</p>
        </div>
      </div>
    );
  }

  const maxAppointments = Math.max(...member.monthlyData.map(d => d.appointments));
  const maxWeekly = Math.max(...member.weeklyData.map(d => Math.max(d.appointments, d.confirmed)));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => router.back()}
          className="text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex-1">
          <button
            onClick={() => router.back()}
            className="text-left w-full"
          >
            <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-2 hover:text-ember-400 dark:hover:text-ember-400 transition-colors cursor-pointer">{member.name}</h1>
          </button>
          <p className="text-gray-600 dark:text-midnight-300">{member.role} • {member.email}</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Total Appointments</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{member.totalAppointments}</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Average Quality</p>
          <p className="text-3xl font-bold text-ember-400">{member.avgQuality.toFixed(1)}/5.0</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Confirmed</p>
          <p className="text-3xl font-bold text-emerald-400">{member.confirmed}</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-gray-600 dark:text-midnight-400 text-sm mb-2">Pending</p>
          <p className="text-3xl font-bold text-yellow-400">{member.pending}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Appointments Chart */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6 text-lg">Monthly Appointments Trend</h3>
          <div className="space-y-4">
            {member.monthlyData.map((data, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-midnight-300">{data.month}</span>
                  <span className="text-sm text-gray-900 dark:text-white font-medium">{data.appointments} appointments</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-ember-500 to-ember-600 transition-all duration-500"
                    style={{ width: `${(data.appointments / maxAppointments) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Performance Chart */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6 text-lg">Weekly Performance</h3>
          <div className="space-y-4">
            {member.weeklyData.map((data, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-midnight-300">{data.week}</span>
                  <div className="flex gap-3 text-xs">
                    <span className="text-emerald-400">{data.confirmed} confirmed</span>
                    <span className="text-gray-600 dark:text-midnight-400">{data.appointments - data.confirmed} pending</span>
                  </div>
                </div>
                <div className="flex gap-1 h-3">
                  <div
                    className="bg-emerald-500 rounded-l-full"
                    style={{ width: `${(data.confirmed / maxWeekly) * 100}%` }}
                  />
                  <div
                    className="bg-yellow-500 rounded-r-full"
                    style={{ width: `${((data.appointments - data.confirmed) / maxWeekly) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Trend Chart */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6 text-lg">Quality Trend</h3>
          <div className="space-y-4">
            {member.monthlyData.map((data, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-midnight-300">{data.month}</span>
                  <span className="text-sm text-ember-400 font-medium">{data.quality.toFixed(1)}/5.0</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-ember-400 to-ember-500 transition-all duration-500"
                    style={{ width: `${(data.quality / 5.0) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source Breakdown */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6 text-lg">Source Breakdown</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-midnight-300 flex items-center gap-2">
                  <span>🌐</span> Web Appointments
                </span>
                <span className="text-sm text-blue-400 font-medium">{member.source.web}</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-400 dark:bg-blue-500 transition-all duration-500"
                  style={{
                    width: `${(member.source.web / member.totalAppointments) * 100}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-midnight-300 flex items-center gap-2">
                  <span>🚪</span> Door Appointments
                </span>
                <span className="text-sm text-amber-400 font-medium">{member.source.door}</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-500"
                  style={{
                    width: `${(member.source.door / member.totalAppointments) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quality Distribution */}
      <div className="glass-card p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-6 text-lg">Quality Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {member.qualityDistribution.map((item, index) => {
            const total = member.qualityDistribution.reduce((sum, d) => sum + d.count, 0);
            const percentage = (item.count / total) * 100;
            return (
              <div key={index} className="text-center">
                <div className="mb-2">
                  <div className="h-24 bg-gray-200 dark:bg-midnight-700 rounded-xl flex items-end justify-center p-2">
                    <div
                      className="w-full bg-gradient-to-t from-ember-500 to-ember-400 rounded-t-xl transition-all duration-500"
                      style={{ height: `${percentage}%` }}
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-midnight-300 mb-1">{item.range}</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{item.count}</p>
                <p className="text-xs text-gray-600 dark:text-midnight-400">{percentage.toFixed(0)}%</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Confirmation Rate</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-midnight-300">Confirmed</span>
                <span className="text-sm text-gray-900 dark:text-white font-medium">
                  {((member.confirmed / member.totalAppointments) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${(member.confirmed / member.totalAppointments) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Performance Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-midnight-300">Join Date</span>
              <span className="text-gray-900 dark:text-white font-medium">{new Date(member.joinDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-midnight-300">Total Appointments</span>
              <span className="text-gray-900 dark:text-white font-medium">{member.totalAppointments}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-midnight-300">Average Quality</span>
              <span className="text-ember-400 font-medium">{member.avgQuality.toFixed(1)}/5.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-midnight-300">Confirmation Rate</span>
              <span className="text-emerald-400 font-medium">
                {((member.confirmed / member.totalAppointments) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

