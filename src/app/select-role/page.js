'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SelectRolePage() {
  const [hoveredRole, setHoveredRole] = useState(null);

  const handleSelectRole = (role) => {
    localStorage.setItem('userRole', role);
    sessionStorage.setItem('userRole', role);
    // CDR users go to Territory as their default page
    window.location.href = role === 'cdr' ? '/dashboard/territory' : '/dashboard';
  };

  const roles = [
    {
      id: 'cdr',
      name: 'CDR View',
      title: 'Customer Development Representative',
      description: 'Access territory management, leaderboards, messaging, and team collaboration tools.',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
      features: ['Territory Management', 'Leaderboard', 'Team Messaging', 'Performance Tracking'],
      gradient: 'from-cyan-400 to-blue-600',
      shadowColor: 'shadow-cyan-500/30',
      borderColor: 'border-cyan-500/30',
      hoverBorder: 'hover:border-cyan-400/60',
    },
    {
      id: 'admin',
      name: 'Admin View',
      title: 'Administrator Dashboard',
      description: 'Full access to projects, analytics, appointments, calendar, and system management.',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      features: ['Project Management', 'Analytics Dashboard', 'Appointments', 'Full System Access'],
      gradient: 'from-ember-400 to-rose-600',
      shadowColor: 'shadow-ember-500/30',
      borderColor: 'border-ember-500/30',
      hoverBorder: 'hover:border-ember-400/60',
    },
  ];

  return (
    <main className="min-h-screen bg-midnight-950 flex items-center justify-center px-6 py-12 overflow-hidden dark">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="glow-orb w-[600px] h-[600px] bg-midnight-600/30 top-1/4 -left-64" />
        <div className="glow-orb w-[700px] h-[700px] bg-ember-500/10 bottom-0 -right-96" />
        <div className="glow-orb w-[400px] h-[400px] bg-cyan-500/10 top-0 right-1/4" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/5 rounded-3xl rotate-12 animate-float" />
        <div className="absolute bottom-32 right-32 w-24 h-24 border border-ember-500/10 rounded-2xl -rotate-12 animate-float" style={{ animationDelay: '-2s' }} />
        <div className="absolute top-1/3 right-20 w-16 h-16 border border-cyan-500/10 rounded-xl rotate-45 animate-float" style={{ animationDelay: '-4s' }} />
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-6 group">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-ember-400 to-ember-600 flex items-center justify-center shadow-lg shadow-ember-500/30 group-hover:shadow-ember-500/50 transition-shadow">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="font-display font-bold text-3xl text-white">Remedy<span className="text-ember-400">Flow</span></span>
        </Link>

        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Choose Your View
          </h1>
          <p className="text-midnight-300 text-lg max-w-xl mx-auto">
            Select the dashboard that best fits your role. You can switch views anytime from settings.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
          {roles.map((role, index) => (
            <button
              key={role.id}
              onClick={() => handleSelectRole(role.id)}
              onMouseEnter={() => setHoveredRole(role.id)}
              onMouseLeave={() => setHoveredRole(null)}
              className={`
                relative group text-left p-8 rounded-3xl backdrop-blur-xl transition-all duration-500
                bg-white/5 border ${role.borderColor} ${role.hoverBorder}
                hover:bg-white/10 hover:scale-[1.02] hover:${role.shadowColor}
                ${hoveredRole === role.id ? `shadow-2xl ${role.shadowColor}` : 'shadow-none'}
              `}
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Gradient background on hover */}
              <div className={`
                absolute inset-0 rounded-3xl bg-gradient-to-br ${role.gradient} opacity-0 
                group-hover:opacity-5 transition-opacity duration-500
              `} />

              {/* Icon */}
              <div className={`
                w-20 h-20 rounded-2xl bg-gradient-to-br ${role.gradient} 
                flex items-center justify-center mb-6 text-white
                shadow-lg ${role.shadowColor}
                group-hover:scale-110 transition-transform duration-300
              `}>
                {role.icon}
              </div>

              {/* Content */}
              <div className="relative">
                <span className={`
                  inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3
                  bg-gradient-to-r ${role.gradient} text-white
                `}>
                  {role.name}
                </span>
                <h2 className="text-2xl font-display font-bold text-white mb-3">
                  {role.title}
                </h2>
                <p className="text-midnight-300 mb-6 leading-relaxed">
                  {role.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {role.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-midnight-200">
                      <svg className={`w-4 h-4 text-${role.id === 'cdr' ? 'cyan' : 'ember'}-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Arrow indicator */}
                <div className={`
                  absolute -right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full
                  bg-gradient-to-r ${role.gradient} flex items-center justify-center
                  opacity-0 group-hover:opacity-100 group-hover:translate-x-2
                  transition-all duration-300 text-white
                `}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Logout link */}
        <p className="mt-10 text-center">
          <Link href="/login" className="text-midnight-400 hover:text-white text-sm transition-colors inline-flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign out and return to login
          </Link>
        </p>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(var(--rotation, 12deg)); }
          50% { transform: translateY(-20px) rotate(var(--rotation, 12deg)); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}

