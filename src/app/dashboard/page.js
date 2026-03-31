import Link from 'next/link';

export const metadata = {
  title: 'Dashboard - Remedy Flow Exteriors',
  description: 'Your exterior remodeling dashboard',
};

const stats = [
  { label: 'Active Projects', value: '6', change: '+2', changeType: 'positive', icon: '🏠' },
  { label: 'Roofing Jobs', value: '3', change: '+1', changeType: 'positive', icon: '🔨' },
  { label: 'Revenue (YTD)', value: '$187K', change: '+23%', changeType: 'positive', icon: '💰' },
  { label: 'Avg. Project Time', value: '18 days', change: '-3 days', changeType: 'positive', icon: '⏱️' },
];



export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
        <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Hey, Max! 👋</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Here&apos;s what&apos;s happening with your exterior projects today.</p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary inline-flex items-center gap-2 self-start">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div 
            key={stat.label} 
            className="glass-card p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 dark:text-midnight-400 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
              </div>
              <span className="text-2xl group-hover:scale-110 transition-transform">{stat.icon}</span>
            </div>
            <div className="mt-4 flex items-center gap-1">
              <span className={`text-sm font-medium ${stat.changeType === 'positive' ? 'text-emerald-400' : 'text-red-400'}`}>
                {stat.change}
              </span>
              <span className="text-gray-500 dark:text-midnight-400 text-sm">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Content */}
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white">Revenue Overview</h2>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-ember-500" />
                Revenue
              </span>
            </div>
          </div>
          
          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-4 h-64">
            {[
              { month: 'Jul', revenue: 42000 },
              { month: 'Aug', revenue: 58000 },
              { month: 'Sep', revenue: 35000 },
              { month: 'Oct', revenue: 72000 },
              { month: 'Nov', revenue: 89000 },
              { month: 'Dec', revenue: 66780 },
            ].map((data) => {
              const maxRevenue = 89000;
              return (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col items-center justify-end h-48">
                    <span className="text-gray-900 dark:text-white text-sm font-medium mb-2">
                      ${(data.revenue / 1000).toFixed(0)}k
                    </span>
                    <div 
                      className="w-full bg-gradient-to-t from-ember-600 to-ember-400 rounded-t-lg transition-all hover:from-ember-500 hover:to-ember-300"
                      style={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                    />
                  </div>
                  <span className="text-gray-600 dark:text-midnight-400 text-sm">{data.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Project Breakdown */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Project Types</h2>
          
          {/* Donut Chart Placeholder */}
          <div className="relative w-40 h-40 mx-auto mb-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              {[
                { name: 'Kitchen Renovations', value: 45 },
                { name: 'Bathroom Remodels', value: 25 },
                { name: 'Basement Finishing', value: 18 },
                { name: 'Outdoor Projects', value: 12 },
              ].reduce((acc, item, index) => {
                const prevTotal = [
                  { value: 45 },
                  { value: 25 },
                  { value: 18 },
                  { value: 12 },
                ].slice(0, index).reduce((sum, i) => sum + i.value, 0);
                const strokeDasharray = `${item.value} ${100 - item.value}`;
                const strokeDashoffset = -prevTotal;
                const colors = ['#f97316', '#8b5cf6', '#06b6d4', '#10b981'];
                
                acc.push(
                  <circle
                    key={item.name}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={colors[index]}
                    strokeWidth="12"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all"
                  />
                );
                return acc;
              }, [])}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">4</p>
                <p className="text-gray-600 dark:text-midnight-400 text-xs">Types</p>
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="space-y-3">
            {[
              { name: 'Kitchen Renovations', value: 45, color: 'bg-ember-500' },
              { name: 'Bathroom Remodels', value: 25, color: 'bg-violet-500' },
              { name: 'Basement Finishing', value: 18, color: 'bg-cyan-500' },
              { name: 'Outdoor Projects', value: 12, color: 'bg-emerald-500' },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-gray-700 dark:text-midnight-200 text-sm">{item.name}</span>
                </div>
                <span className="text-gray-900 dark:text-white font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Projects */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-4">Top Projects by Revenue</h2>
          <div className="space-y-4">
            {[
              { name: 'Kitchen & Living Room Renovation', revenue: 66780, progress: 44 },
              { name: 'Basement Finishing', revenue: 42000, progress: 65 },
              { name: 'Master Bathroom Remodel', revenue: 28500, progress: 10 },
              { name: 'Outdoor Deck Construction', revenue: 18200, progress: 100 },
            ].map((project, index) => (
              <div key={project.name} className="flex items-center gap-4">
                <span className="text-gray-600 dark:text-midnight-400 font-medium w-6">{index + 1}.</span>
                <div className="flex-1">
                  <p className="text-gray-900 dark:text-white font-medium">{project.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-1.5 bg-gray-300 dark:bg-midnight-700 rounded-full">
                      <div 
                        className="h-full bg-ember-500 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <span className="text-gray-600 dark:text-midnight-400 text-xs">{project.progress}%</span>
                  </div>
                </div>
                <span className="text-ember-400 font-semibold">${project.revenue.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-4">Team Performance</h2>
          <div className="space-y-4">
            {[
              { name: 'Michael Torres', role: 'Project Manager', completed: 24, rating: 4.9 },
              { name: 'Sarah Chen', role: 'Lead Designer', completed: 18, rating: 4.8 },
              { name: 'Marcus Johnson', role: 'Carpenter', completed: 32, rating: 4.7 },
              { name: 'Emily Davis', role: 'Electrician', completed: 15, rating: 4.9 },
            ].map((member) => (
              <div key={member.name} className="flex items-center gap-4 p-3 bg-gray-100 dark:bg-midnight-800/30 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-midnight-500 to-midnight-600 flex items-center justify-center text-white font-medium">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 dark:text-white font-medium">{member.name}</p>
                  <p className="text-gray-600 dark:text-midnight-400 text-sm">{member.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-900 dark:text-white font-semibold">{member.completed} tasks</p>
                  <p className="text-yellow-400 text-sm flex items-center justify-end gap-1">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    {member.rating}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
