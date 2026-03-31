import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="relative glass-card p-12 md:p-16 text-center overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-ember-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-midnight-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-6">
              Ready to transform your{' '}
              <span className="text-gradient">home&apos;s exterior?</span>
            </h2>
            <p className="text-midnight-300 text-lg max-w-2xl mx-auto mb-10">
              Get a free, no-obligation estimate for your exterior remodeling project. Our experts will assess your needs and provide a detailed quote within 24 hours.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/estimate" className="btn-primary px-8 py-4 text-lg inline-flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Get Free Estimate
              </Link>
              <a href="tel:+15125550147" className="btn-secondary px-8 py-4 text-lg inline-flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (512) 555-0147
              </a>
            </div>
            
            <p className="text-midnight-400 text-sm">
              Free estimates • Licensed & insured • Financing available
            </p>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-12 text-center">
          <p className="text-midnight-400 text-sm mb-4">Proudly serving the greater Austin area</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Austin', 'San Antonio', 'San Marcos', 'New Braunfels', 'Kyle', 'Buda'].map((city) => (
              <span key={city} className="px-3 py-1 bg-midnight-800/50 border border-midnight-700 rounded-full text-midnight-300 text-sm">
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
