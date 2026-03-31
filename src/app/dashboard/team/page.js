export const metadata = {
  title: 'Team - Remedy Flow',
  description: 'Manage your team members',
};

const teamMembers = [
  { id: 1, name: 'John Doe', role: 'Project Owner', email: 'john@example.com', avatar: 'JD', status: 'online', projects: 4, tasks: 12 },
  { id: 2, name: 'Michael Torres', role: 'Project Manager', email: 'michael@remedyflow.com', avatar: 'MT', status: 'online', projects: 6, tasks: 24 },
  { id: 3, name: 'Sarah Chen', role: 'Lead Designer', email: 'sarah@remedyflow.com', avatar: 'SC', status: 'online', projects: 3, tasks: 8 },
  { id: 4, name: 'Emily Davis', role: 'Electrical Contractor', email: 'emily@remedyflow.com', avatar: 'ED', status: 'away', projects: 2, tasks: 6 },
  { id: 5, name: 'Alex Kim', role: 'Plumbing Specialist', email: 'alex@remedyflow.com', avatar: 'AK', status: 'offline', projects: 2, tasks: 4 },
  { id: 6, name: 'Marcus Johnson', role: 'Carpenter', email: 'marcus@remedyflow.com', avatar: 'MJ', status: 'online', projects: 3, tasks: 15 },
  { id: 7, name: 'Jordan Lee', role: 'Painter', email: 'jordan@remedyflow.com', avatar: 'JL', status: 'away', projects: 1, tasks: 3 },
  { id: 8, name: 'Lisa Wang', role: 'Interior Designer', email: 'lisa@remedyflow.com', avatar: 'LW', status: 'online', projects: 2, tasks: 7 },
];

export default function TeamPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Team</h1>
          <p className="text-gray-600 dark:text-midnight-300 mt-1">Manage your team and collaborators</p>
        </div>
        <button className="btn-primary inline-flex items-center gap-2 self-start">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
          Invite Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm">Total Members</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{teamMembers.length}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm">Online</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">
            {teamMembers.filter(m => m.status === 'online').length}
          </p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm">Away</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">
            {teamMembers.filter(m => m.status === 'away').length}
          </p>
        </div>
        <div className="glass-card p-5">
          <p className="text-gray-600 dark:text-midnight-400 text-sm">Offline</p>
          <p className="text-2xl font-bold text-gray-600 dark:text-midnight-400 mt-1">
            {teamMembers.filter(m => m.status === 'offline').length}
          </p>
        </div>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {teamMembers.map((member) => (
          <div 
            key={member.id}
            className="glass-card p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-ember-400 to-midnight-500 flex items-center justify-center text-white text-lg font-bold">
                  {member.avatar}
                </div>
                <span className={`
                  absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-gray-50 dark:border-midnight-900
                  ${member.status === 'online' ? 'bg-emerald-500' : ''}
                  ${member.status === 'away' ? 'bg-yellow-500' : ''}
                  ${member.status === 'offline' ? 'bg-midnight-500' : ''}
                `} />
              </div>
              <button className="p-2 text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-midnight-700 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
            
            <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{member.name}</h3>
            <p className="text-ember-400 text-sm">{member.role}</p>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">{member.email}</p>
            
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-midnight-700">
              <div className="text-center">
                <p className="text-gray-900 dark:text-white font-semibold">{member.projects}</p>
                <p className="text-gray-600 dark:text-midnight-400 text-xs">Projects</p>
              </div>
              <div className="text-center">
                <p className="text-gray-900 dark:text-white font-semibold">{member.tasks}</p>
                <p className="text-gray-600 dark:text-midnight-400 text-xs">Tasks</p>
              </div>
              <button className="ml-auto btn-secondary text-sm py-2 px-3">
                Message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

