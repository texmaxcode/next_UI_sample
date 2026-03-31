import Link from 'next/link';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-midnight-800/50 border border-midnight-700 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-midnight-200">Trusted by 500+ homeowners in Austin, TX</span>
          </div>
          
          {/* Headline */}
          <h1 
            className="font-display font-bold text-4xl md:text-5xl text-white mb-6 animate-slide-up px-4"
            style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
          >
            Transform your{' '}
            <span className="text-gradient">home</span>{' '}
            with expert craftsmanship
          </h1>
          
          {/* Subheadline */}
          <p 
            className="text-xl text-midnight-300 max-w-2xl mx-auto mb-10 animate-slide-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
          >
            From stunning roofing and siding to beautiful decks and outdoor living spaces. We bring your vision to life with quality materials and skilled professionals.
          </p>
          
          {/* CTAs */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
            style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
          >
            <Link href="/estimate" className="btn-primary text-lg px-8 py-4">
              Get Free Estimate
              <svg className="inline-block ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/project/kitchen-renovation" className="btn-secondary text-lg px-8 py-4">
              <svg className="inline-block mr-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Our Work
            </Link>
          </div>
          
          {/* Trust indicators */}
          <div 
            className="mt-16 animate-slide-up"
            style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
          >
            <div className="flex flex-wrap items-center justify-center gap-8 mb-6">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {['⭐', '⭐', '⭐', '⭐', '⭐'].map((star, i) => (
                    <span key={i} className="text-yellow-400">{star}</span>
                  ))}
                </div>
                <span className="text-midnight-200 font-medium">4.9/5 Rating</span>
              </div>
              <div className="h-6 w-px bg-midnight-700" />
              <span className="text-midnight-300">15+ Years Experience</span>
              <div className="h-6 w-px bg-midnight-700" />
              <span className="text-midnight-300">Licensed & Insured</span>
            </div>
          </div>
        </div>
        
        {/* Hero Visual - Before/After Showcase */}
        <div 
          className="mt-16 relative animate-slide-up"
          style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
        >
          <div className="glass-card p-2 md:p-4 shadow-2xl shadow-midnight-900/50">
            <div className="bg-midnight-900 rounded-xl overflow-hidden">
              {/* Image showcase header */}
              <div className="flex items-center justify-between px-6 py-4 bg-midnight-800 border-b border-midnight-700">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-white font-medium">Recent Project: Complete Exterior Renovation</span>
                </div>
                <span className="text-midnight-400 text-sm">Austin, TX</span>
              </div>
              
              {/* Project showcase */}
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Before */}
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-midnight-700 to-midnight-800 rounded-xl flex items-center justify-center">
                      <div className="text-center">
                        <svg className="w-16 h-16 text-midnight-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <p className="text-midnight-400">Aged siding & worn roof</p>
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 px-3 py-1 bg-midnight-800/90 text-midnight-300 text-sm rounded-full">Before</span>
                  </div>
                  
                  {/* After */}
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-ember-500/20 to-midnight-700 rounded-xl flex items-center justify-center border border-ember-500/30">
                      <div className="text-center">
                        <svg className="w-16 h-16 text-ember-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <p className="text-ember-400">New James Hardie siding & architectural shingles</p>
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 px-3 py-1 bg-ember-500 text-white text-sm rounded-full">After</span>
                  </div>
                </div>
                
                {/* Project stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-midnight-700">
                  {[
                    { label: 'Project Duration', value: '3 Weeks' },
                    { label: 'Materials', value: 'Premium Grade' },
                    { label: 'Warranty', value: '25 Years' },
                    { label: 'Home Value Added', value: '+$45,000' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-white font-semibold">{stat.value}</p>
                      <p className="text-midnight-400 text-sm">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-ember-500/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-midnight-500/30 rounded-full blur-2xl" />
        </div>
      </div>
    </section>
  );
}
