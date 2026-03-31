import Link from 'next/link';

export const metadata = {
  title: 'Help Center - Remedy Flow',
  description: 'Get help and support',
};

const faqs = [
  {
    question: 'How do I track my project progress?',
    answer: 'Navigate to your project page where you\'ll find a visual progress tracker showing all phases of your renovation. Each phase displays its current status, timeline, and completion percentage.',
  },
  {
    question: 'How do I make a payment?',
    answer: 'Go to your project page and scroll to the Payment Schedule section. Click "Make a Payment" to process a payment using credit card, bank transfer, or other accepted methods.',
  },
  {
    question: 'Can I share my project with others?',
    answer: 'Yes! Click the "Share" button on your project page to generate a shareable link. You can share this with family members, co-owners, or anyone who needs to view the project progress.',
  },
  {
    question: 'How do I contact my project manager?',
    answer: 'You can reach your project manager through the Messages section in the dashboard, or by using the contact information displayed on your project page.',
  },
  {
    question: 'What happens if there are changes to my project scope?',
    answer: 'Any scope changes will be documented and require your approval. You\'ll receive a notification with the updated estimate and timeline for your review.',
  },
  {
    question: 'How do I download my invoice?',
    answer: 'Visit your project page and click the "Download PDF" button to get a complete invoice with all line items, payments, and balance due.',
  },
];

const resources = [
  { icon: '📚', title: 'Documentation', desc: 'Detailed guides and tutorials', href: '#' },
  { icon: '🎥', title: 'Video Tutorials', desc: 'Step-by-step video guides', href: '#' },
  { icon: '💬', title: 'Community Forum', desc: 'Connect with other users', href: '#' },
  { icon: '📧', title: 'Email Support', desc: 'support@remedyflow.com', href: 'mailto:support@remedyflow.com' },
];

export default function HelpPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">How can we help?</h1>
        <p className="text-gray-600 dark:text-midnight-300 mt-2">Search our knowledge base or browse common questions</p>
        
        {/* Search */}
        <div className="mt-6 max-w-xl mx-auto relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-midnight-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search for help..."
            className="form-input pl-12"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {resources.map((resource) => (
          <Link 
            key={resource.title}
            href={resource.href}
            className="glass-card p-5 text-center hover:bg-white/10 transition-all group"
          >
            <span className="text-3xl block mb-3">{resource.icon}</span>
            <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-ember-400 transition-colors">{resource.title}</h3>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">{resource.desc}</p>
          </Link>
        ))}
      </div>

      {/* FAQs */}
      <div className="glass-card p-6">
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details 
              key={index}
              className="group bg-gray-50 dark:bg-midnight-800/50 rounded-xl border border-gray-200 dark:border-midnight-700 overflow-hidden"
            >
              <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                <span className="text-gray-900 dark:text-white font-medium pr-4">{faq.question}</span>
                <svg className="w-5 h-5 text-gray-600 dark:text-midnight-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-4 pb-4 text-gray-600 dark:text-midnight-300">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="glass-card p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-ember-500/20 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-2">Still need help?</h2>
        <p className="text-gray-600 dark:text-midnight-300 mb-6">Our support team is here to help you with any questions</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:support@remedyflow.com" className="btn-primary inline-flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Support
          </a>
          <button className="btn-secondary inline-flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Live Chat
          </button>
        </div>
          <p className="text-gray-500 dark:text-midnight-500 text-sm mt-6">
            Support hours: Monday - Friday, 9am - 6pm CST
          </p>
      </div>
    </div>
  );
}

