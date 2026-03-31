import Link from 'next/link';

const footerLinks = {
  Services: ['Roofing', 'Siding', 'Windows & Doors', 'Decks & Patios', 'Gutters'],
  Company: ['About Us', 'Our Work', 'Testimonials', 'Careers', 'Contact'],
  Resources: ['Free Estimate', 'Financing', 'FAQ', 'Blog', 'Service Areas'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Warranty', 'Licensing'],
};

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-midnight-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 flex items-center justify-center shadow-lg shadow-ember-500/30">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-white">Remedy<span className="text-ember-400">Flow</span></span>
            </Link>
            <p className="text-midnight-400 text-sm max-w-xs mb-6">
              Expert exterior remodeling services in Austin, TX. Roofing, siding, windows, decks and more. Licensed, insured, and committed to quality.
            </p>
            
            {/* Social links */}
            <div className="flex gap-4">
              {['twitter', 'github', 'linkedin', 'discord'].map((social) => (
                <a 
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-midnight-800 flex items-center justify-center text-midnight-400 hover:text-white hover:bg-midnight-700 transition-colors"
                >
                  <span className="sr-only">{social}</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          
          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-midnight-400 hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom bar */}
        <div className="pt-8 border-t border-midnight-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-midnight-400 text-sm">
            © {new Date().getFullYear()} Remedy Flow. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-midnight-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-midnight-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-midnight-400 hover:text-white text-sm transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

