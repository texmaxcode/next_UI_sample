const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Roofing',
    description: 'Complete roof replacements, repairs, and installations using premium architectural shingles, metal roofing, and tile options.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Siding',
    description: 'James Hardie fiber cement, vinyl, and wood siding installation. Transform your home\'s curb appeal with durable, beautiful materials.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: 'Windows & Doors',
    description: 'Energy-efficient window replacements and stylish entry door installations that enhance both aesthetics and home insulation.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: 'Decks & Patios',
    description: 'Custom deck building, patio installations, and outdoor living spaces using composite, cedar, and pressure-treated lumber.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Gutters & Drainage',
    description: 'Seamless gutter installation, gutter guards, and complete drainage solutions to protect your home from water damage.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: 'Fencing',
    description: 'Wood, vinyl, and metal fencing installation. Privacy fences, decorative options, and automatic gate systems available.',
  },
];

const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '15+', label: 'Years Experience' },
  { value: '98%', label: 'Customer Satisfaction' },
  { value: '25yr', label: 'Warranty Coverage' },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-ember-400 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-4 mb-6">
            Complete exterior{' '}
            <span className="text-gradient">remodeling solutions</span>
          </h2>
          <p className="text-midnight-300 text-lg">
            From roof to foundation, we handle every aspect of your home&apos;s exterior with precision, quality materials, and expert craftsmanship.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="glass-card p-6 group hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              style={{ 
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ember-400/20 to-ember-600/20 border border-ember-500/30 flex items-center justify-center text-ember-400 mb-5 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-display font-semibold text-xl text-white mb-3">
                {service.title}
              </h3>
              <p className="text-midnight-300 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="glass-card p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-gradient">{stat.value}</p>
                <p className="text-midnight-300 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-ember-400 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h3 className="font-display font-bold text-3xl md:text-4xl text-white mt-4 mb-6">
              Quality you can trust, results you can see
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Licensed & Insured', desc: 'Fully licensed contractors with comprehensive liability and workers comp insurance.' },
                { title: 'Premium Materials', desc: 'We only use top-tier materials from trusted brands like James Hardie, GAF, and Andersen.' },
                { title: 'Skilled Craftsmen', desc: 'Our team has decades of combined experience in exterior remodeling.' },
                { title: 'Transparent Pricing', desc: 'Detailed quotes with no hidden fees. Know exactly what you\'re paying for.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-ember-500/20 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{item.title}</h4>
                    <p className="text-midnight-300 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card p-6">
            <div className="aspect-square bg-gradient-to-br from-midnight-700 to-midnight-800 rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-ember-500/10 to-transparent" />
              <div className="text-center relative z-10">
                <svg className="w-24 h-24 text-ember-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <p className="text-white font-display font-bold text-xl">Your Dream Home Exterior</p>
                <p className="text-midnight-400 mt-2">Starts with a free consultation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
