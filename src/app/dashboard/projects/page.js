'use client';

import Link from 'next/link';

const projects = [
  {
    id: 'siding-roof-replacement',
    name: 'Complete Exterior Renovation',
    client: 'John & Sarah Miller',
    address: '1234 Oak Street, Austin, TX',
    status: 'in-progress',
    progress: 44,
    startDate: 'Oct 15, 2024',
    endDate: 'Jan 30, 2025',
    budget: '$66,780',
    services: ['Roofing', 'Siding', 'Gutters'],
    isExternal: true,
  },
  {
    id: 'roof-replacement',
    name: 'Roof Replacement - Architectural Shingles',
    client: 'Michael Thompson',
    address: '567 Pine Ave, Round Rock, TX',
    status: 'in-progress',
    progress: 75,
    startDate: 'Nov 10, 2024',
    endDate: 'Dec 5, 2024',
    budget: '$18,500',
    services: ['Roofing', 'Gutters'],
    isExternal: false,
  },
  {
    id: 'deck-patio',
    name: 'Composite Deck & Stone Patio',
    client: 'Emily & David Chen',
    address: '890 Maple Dr, Cedar Park, TX',
    status: 'completed',
    progress: 100,
    startDate: 'Sep 1, 2024',
    endDate: 'Oct 15, 2024',
    budget: '$32,400',
    services: ['Deck', 'Patio', 'Fencing'],
    isExternal: false,
  },
  {
    id: 'siding-windows',
    name: 'James Hardie Siding & Window Replacement',
    client: 'Robert Garcia',
    address: '234 Cedar Ln, Georgetown, TX',
    status: 'in-progress',
    progress: 55,
    startDate: 'Nov 1, 2024',
    endDate: 'Dec 20, 2024',
    budget: '$48,200',
    services: ['Siding', 'Windows'],
    isExternal: false,
  },
  {
    id: 'fence-gates',
    name: 'Privacy Fence & Automatic Gate',
    client: 'Jennifer Wilson',
    address: '456 Elm Street, Pflugerville, TX',
    status: 'planning',
    progress: 10,
    startDate: 'Jan 5, 2025',
    endDate: 'Feb 15, 2025',
    budget: '$12,800',
    services: ['Fencing', 'Gates'],
    isExternal: false,
  },
  {
    id: 'gutter-drainage',
    name: 'Seamless Gutters & French Drain System',
    client: 'Mark & Lisa Brown',
    address: '789 Willow Way, Leander, TX',
    status: 'completed',
    progress: 100,
    startDate: 'Oct 20, 2024',
    endDate: 'Nov 5, 2024',
    budget: '$8,900',
    services: ['Gutters', 'Drainage'],
    isExternal: false,
  },
];

const serviceColors = {
  'Roofing': 'bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 dark:border-transparent',
  'Siding': 'bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20 dark:border-transparent',
  'Windows': 'bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 dark:border-transparent',
  'Deck': 'bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 dark:border-transparent',
  'Patio': 'bg-orange-500/10 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 border border-orange-500/20 dark:border-transparent',
  'Fencing': 'bg-green-500/10 dark:bg-green-500/20 text-green-600 dark:text-green-400 border border-green-500/20 dark:border-transparent',
  'Gates': 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 dark:border-transparent',
  'Gutters': 'bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 border border-violet-500/20 dark:border-transparent',
  'Drainage': 'bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 dark:border-transparent',
};

export default function ProjectsListPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Exterior Projects</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Manage and track all your exterior remodeling projects</p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary inline-flex items-center gap-2 self-start">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-midnight-700 flex items-center justify-center">
              <svg className="w-5 h-5 text-gray-700 dark:text-midnight-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <p className="text-gray-600 dark:text-midnight-400 text-sm">Total Projects</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{projects.length}</p>
            </div>
          </div>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-ember-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-600 dark:text-midnight-400 text-sm">In Progress</p>
              <p className="text-2xl font-bold text-ember-400">
                {projects.filter(p => p.status === 'in-progress').length}
              </p>
            </div>
          </div>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-gray-600 dark:text-midnight-400 text-sm">Completed</p>
              <p className="text-2xl font-bold text-emerald-400">
                {projects.filter(p => p.status === 'completed').length}
              </p>
            </div>
          </div>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-gray-600 dark:text-midnight-400 text-sm">Planning</p>
              <p className="text-2xl font-bold text-violet-400">
                {projects.filter(p => p.status === 'planning').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <div>
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-4">All Exterior Projects</h2>
        <div className="space-y-4">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/dashboard/projects/${project.id}`}
              className="block glass-card p-6 hover:bg-white/5 dark:hover:bg-white/5 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Project Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{project.name}</h3>
                    <span className={`
                      flex-shrink-0 px-2.5 py-0.5 text-xs font-medium rounded-full
                      ${project.status === 'in-progress' ? 'bg-ember-500/10 dark:bg-ember-500/20 text-ember-600 dark:text-ember-400 border border-ember-500/20 dark:border-transparent' : ''}
                      ${project.status === 'completed' ? 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 dark:border-transparent' : ''}
                      ${project.status === 'planning' ? 'bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 border border-violet-500/20 dark:border-transparent' : ''}
                    `}>
                      {project.status === 'in-progress' && 'In Progress'}
                      {project.status === 'completed' && 'Completed'}
                      {project.status === 'planning' && 'Planning'}
                    </span>
                  </div>
                  
                  {/* Services Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.services.map((service) => (
                      <span 
                        key={service}
                        className={`px-2 py-0.5 text-xs font-medium rounded ${serviceColors[service] || 'bg-gray-200 dark:bg-midnight-700 text-gray-800 dark:text-midnight-300'}`}
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-midnight-400">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {project.client}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {project.address}
                    </span>
                  </div>
                </div>

                {/* Progress */}
                <div className="w-full lg:w-48">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-midnight-400">Progress</span>
                    <span className="text-gray-900 dark:text-white font-medium">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-midnight-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        project.status === 'completed' 
                          ? 'bg-emerald-500' 
                          : 'bg-gradient-to-r from-ember-500 to-ember-400'
                      }`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                {/* Meta */}
                <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 lg:w-32 text-sm">
                  <div className="text-right">
                    <p className="text-gray-600 dark:text-midnight-400">Budget</p>
                    <p className="text-gray-900 dark:text-white font-semibold">{project.budget}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {project.isExternal ? (
                    <Link
                      href={`/project/${project.id}`}
                      target="_blank"
                      className="btn-primary text-sm flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Client View
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </Link>
                  ) : (
                    <Link
                      href={`/dashboard/projects/${project.id}`}
                      className="btn-secondary text-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Details
                    </Link>
                  )}
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-700 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Timeline */}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-midnight-800 flex flex-wrap gap-4 text-sm">
                <span className="text-gray-600 dark:text-midnight-400">
                  <svg className="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Start: <span className="text-gray-900 dark:text-midnight-200">{project.startDate}</span>
                </span>
                <span className="text-gray-600 dark:text-midnight-400">
                  <svg className="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                  Est. Completion: <span className="text-gray-900 dark:text-midnight-200">{project.endDate}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
