import Link from 'next/link';

export const metadata = {
  title: 'Complete Exterior Renovation - Remedy Flow',
  description: 'Track your exterior remodeling project progress and invoices',
};

const projectDetails = {
  name: 'Complete Exterior Renovation',
  address: '1234 Oak Street, Austin, TX 78701',
  startDate: 'October 15, 2024',
  estimatedCompletion: 'January 30, 2025',
  projectManager: 'Michael Torres',
  contractorPhone: '(512) 555-0147',
  contractorEmail: 'michael@remedyflow.com',
  contractorCompany: 'Remedy Flow Exteriors',
  services: ['Roof Replacement', 'Siding Installation', 'Gutter System'],
};

const progressStages = [
  { id: 1, name: 'Initial Consultation & Assessment', status: 'completed', date: 'Oct 15 - Oct 18', description: 'Property inspection, measurements, and material selection consultation' },
  { id: 2, name: 'Permits & HOA Approval', status: 'completed', date: 'Oct 19 - Oct 28', description: 'Building permits obtained and HOA architectural review approved' },
  { id: 3, name: 'Material Ordering & Delivery', status: 'completed', date: 'Oct 29 - Nov 5', description: 'James Hardie siding, GAF architectural shingles, and seamless gutters ordered' },
  { id: 4, name: 'Old Roof Tear-Off', status: 'completed', date: 'Nov 6 - Nov 8', description: 'Complete removal of existing shingles and underlayment, deck inspection' },
  { id: 5, name: 'Roof Installation', status: 'in-progress', date: 'Nov 9 - Nov 20', description: 'New underlayment, ice & water shield, GAF Timberline HDZ shingles installation' },
  { id: 6, name: 'Siding Removal & Prep', status: 'upcoming', date: 'Nov 21 - Nov 27', description: 'Remove old siding, inspect sheathing, install house wrap and moisture barrier' },
  { id: 7, name: 'Siding Installation', status: 'upcoming', date: 'Nov 28 - Dec 15', description: 'James Hardie ColorPlus fiber cement siding installation with trim work' },
  { id: 8, name: 'Gutter System Installation', status: 'upcoming', date: 'Dec 16 - Dec 20', description: '6-inch seamless aluminum gutters with gutter guards and downspout extensions' },
  { id: 9, name: 'Final Inspection & Walkthrough', status: 'upcoming', date: 'Jan 21 - Jan 30', description: 'City inspection, cleanup, final walkthrough, and warranty documentation' },
];

const invoiceItems = [
  { category: 'Roofing', items: [
    { name: 'Tear-off existing roof (2,400 sq ft)', quantity: '2,400 sq ft', rate: 1.50, amount: 3600 },
    { name: 'GAF Timberline HDZ Shingles', quantity: '30 squares', rate: 185, amount: 5550 },
    { name: 'Synthetic Underlayment', quantity: '2,400 sq ft', rate: 0.45, amount: 1080 },
    { name: 'Ice & Water Shield', quantity: '400 sq ft', rate: 2.25, amount: 900 },
    { name: 'Ridge Vent System', quantity: '85 linear ft', rate: 12, amount: 1020 },
    { name: 'Drip Edge & Flashing', quantity: '1 lot', rate: 850, amount: 850 },
    { name: 'Roofing Labor', quantity: '1', rate: 4500, amount: 4500 },
  ]},
  { category: 'Siding', items: [
    { name: 'Remove existing siding', quantity: '2,200 sq ft', rate: 1.25, amount: 2750 },
    { name: 'James Hardie ColorPlus Siding', quantity: '2,200 sq ft', rate: 8.50, amount: 18700 },
    { name: 'Tyvek HomeWrap', quantity: '2,200 sq ft', rate: 0.65, amount: 1430 },
    { name: 'Hardie Trim Boards', quantity: '450 linear ft', rate: 6.50, amount: 2925 },
    { name: 'Corner Posts & J-Channel', quantity: '1 lot', rate: 1200, amount: 1200 },
    { name: 'Siding Labor', quantity: '1', rate: 6800, amount: 6800 },
  ]},
  { category: 'Gutters', items: [
    { name: '6" Seamless Aluminum Gutters', quantity: '185 linear ft', rate: 12, amount: 2220 },
    { name: 'Downspouts (3x4)', quantity: '8', rate: 85, amount: 680 },
    { name: 'Gutter Guards (LeafFilter)', quantity: '185 linear ft', rate: 18, amount: 3330 },
    { name: 'Splash Blocks & Extensions', quantity: '8', rate: 45, amount: 360 },
    { name: 'Gutter Installation Labor', quantity: '1', rate: 1200, amount: 1200 },
  ]},
  { category: 'Additional', items: [
    { name: 'Building Permits', quantity: '1', rate: 1200, amount: 1200 },
    { name: 'Dumpster Rental (2 pulls)', quantity: '2', rate: 450, amount: 900 },
    { name: 'Project Management', quantity: '1', rate: 2500, amount: 2500 },
    { name: 'Final Cleanup & Haul-away', quantity: '1', rate: 800, amount: 800 },
  ]},
];

const payments = [
  { date: 'Oct 15, 2024', description: 'Initial Deposit (25%)', amount: 16698.75, status: 'paid' },
  { date: 'Nov 15, 2024', description: 'Roofing Complete (25%)', amount: 16698.75, status: 'paid' },
  { date: 'Dec 15, 2024', description: 'Siding Complete (25%)', amount: 16698.75, status: 'pending' },
  { date: 'Jan 30, 2025', description: 'Final Payment (25%)', amount: 16698.75, status: 'upcoming' },
];

export default function ExternalProjectPage({ params }) {
  const totalRoofing = invoiceItems.find(c => c.category === 'Roofing').items.reduce((sum, item) => sum + item.amount, 0);
  const totalSiding = invoiceItems.find(c => c.category === 'Siding').items.reduce((sum, item) => sum + item.amount, 0);
  const totalGutters = invoiceItems.find(c => c.category === 'Gutters').items.reduce((sum, item) => sum + item.amount, 0);
  const totalAdditional = invoiceItems.find(c => c.category === 'Additional').items.reduce((sum, item) => sum + item.amount, 0);
  const subtotal = totalRoofing + totalSiding + totalGutters + totalAdditional;
  const tax = subtotal * 0.0825;
  const grandTotal = subtotal + tax;
  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const balanceDue = grandTotal - totalPaid;
  
  const completedStages = progressStages.filter(s => s.status === 'completed').length;
  const progressPercent = Math.round((completedStages / progressStages.length) * 100);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-midnight-950">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-ember-500/5 rounded-full blur-3xl -top-64 -right-64" />
        <div className="absolute w-[400px] h-[400px] bg-midnight-600/10 rounded-full blur-3xl bottom-0 left-1/4" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-midnight-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-midnight-800">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 flex items-center justify-center shadow-lg shadow-ember-500/30">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-gray-900 dark:text-white">Remedy<span className="text-ember-400">Flow</span></span>
            </Link>
            
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        <div className="space-y-6 animate-fade-in">
          {/* Project Header */}
          <div className="glass-card p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-ember-500/20 text-ember-400 text-sm font-medium rounded-full">
                    In Progress
                  </span>
                  <span className="text-gray-600 dark:text-midnight-400 text-sm">Project ID: RF-EXT-2024-0847</span>
                </div>
                <h1 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">{projectDetails.name}</h1>
                <p className="text-gray-600 dark:text-midnight-300 flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {projectDetails.address}
                </p>
                
                {/* Service Tags */}
                <div className="flex flex-wrap gap-2">
                  {projectDetails.services.map((service) => (
                    <span key={service} className="px-3 py-1 bg-gray-200 dark:bg-midnight-700 text-gray-700 dark:text-midnight-200 text-sm rounded-full">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <button className="btn-secondary flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base px-3 sm:px-6 py-2 sm:py-3">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span className="hidden sm:inline">Download PDF</span>
                  <span className="sm:hidden">PDF</span>
                </button>
                <button className="btn-secondary flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base px-3 sm:px-6 py-2 sm:py-3">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  <span className="hidden sm:inline">Print</span>
                  <span className="sm:hidden">Print</span>
                </button>
                <button className="btn-primary flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base px-3 sm:px-6 py-2 sm:py-3">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span className="hidden sm:inline">Share</span>
                  <span className="sm:hidden">Share</span>
                </button>
              </div>
            </div>

            {/* Project Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-midnight-700">
              <div>
                <p className="text-gray-600 dark:text-midnight-400 text-sm">Start Date</p>
                <p className="text-gray-900 dark:text-white font-semibold mt-1">{projectDetails.startDate}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 text-sm">Est. Completion</p>
                <p className="text-gray-900 dark:text-white font-semibold mt-1">{projectDetails.estimatedCompletion}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 text-sm">Project Manager</p>
                <p className="text-gray-900 dark:text-white font-semibold mt-1">{projectDetails.projectManager}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-midnight-400 text-sm">Overall Progress</p>
                <p className="text-ember-400 font-bold text-xl mt-1">{progressPercent}%</p>
              </div>
            </div>
          </div>

          {/* Progress Tracker */}
          <div className="glass-card p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Project Progress</h2>
              <span className="text-sm text-gray-600 dark:text-midnight-300">{completedStages} of {progressStages.length} stages</span>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="h-4 bg-gray-200 dark:bg-midnight-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-ember-500 to-ember-400 transition-all duration-500 rounded-full relative"
                  style={{ width: `${progressPercent}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>
              <div className="flex justify-between mt-2 text-sm text-gray-600 dark:text-midnight-400">
                <span>Started</span>
                <span>{progressPercent}% Complete</span>
                <span>Completion</span>
              </div>
            </div>

            {/* Stages Timeline */}
            <div className="relative">
              {progressStages.map((stage, index) => (
                <div key={stage.id} className="flex gap-4 md:gap-6 pb-6 last:pb-0">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className={`
                      w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all
                      ${stage.status === 'completed' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : ''}
                      ${stage.status === 'in-progress' ? 'bg-ember-500/20 border-ember-500 text-ember-400 animate-pulse' : ''}
                      ${stage.status === 'upcoming' ? 'bg-gray-100 dark:bg-midnight-800 border-gray-300 dark:border-midnight-600 text-gray-600 dark:text-midnight-400' : ''}
                    `}>
                      {stage.status === 'completed' ? (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : stage.status === 'in-progress' ? (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <span className="text-sm font-bold">{stage.id}</span>
                      )}
                    </div>
                    {index < progressStages.length - 1 && (
                      <div className={`w-0.5 flex-1 mt-2 ${stage.status === 'completed' ? 'bg-emerald-500/50' : 'bg-gray-300 dark:bg-midnight-700'}`} />
                    )}
                  </div>

                  {/* Stage content */}
                  <div className={`flex-1 pb-4 ${stage.status === 'upcoming' ? 'opacity-50' : ''}`}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-1">
                      <h3 className={`font-semibold text-lg ${stage.status === 'in-progress' ? 'text-ember-400' : 'text-gray-900 dark:text-white'}`}>
                        {stage.name}
                        {stage.status === 'in-progress' && (
                          <span className="ml-2 text-xs bg-ember-500/20 text-ember-400 px-2 py-1 rounded-full">
                            Currently Active
                          </span>
                        )}
                      </h3>
                      <span className="text-sm text-gray-600 dark:text-midnight-400">{stage.date}</span>
                    </div>
                    <p className="text-gray-600 dark:text-midnight-300">{stage.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Invoice Section */}
          <div className="glass-card p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Exterior Remodeling Invoice</h2>
                <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">Invoice #RF-EXT-2024-0847 • Issued Oct 15, 2024</p>
              </div>
              <span className="self-start px-4 py-2 bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-full">
                ✓ Partially Paid
              </span>
            </div>

            {/* Invoice Items by Category */}
            <div className="space-y-8 mb-8">
              {invoiceItems.map((category) => (
                <div key={category.category}>
                  <h3 className="text-gray-700 dark:text-midnight-200 font-semibold mb-4 flex items-center gap-2 text-lg">
                    <span className={`w-3 h-3 rounded-full ${
                      category.category === 'Roofing' ? 'bg-red-500' :
                      category.category === 'Siding' ? 'bg-blue-500' :
                      category.category === 'Gutters' ? 'bg-violet-500' : 'bg-ember-500'
                    }`} />
                    {category.category}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-gray-600 dark:text-midnight-400 border-b border-gray-200 dark:border-midnight-700">
                          <th className="pb-3 font-medium">Description</th>
                          <th className="pb-3 font-medium text-right hidden sm:table-cell">Qty/Unit</th>
                          <th className="pb-3 font-medium text-right hidden sm:table-cell">Rate</th>
                          <th className="pb-3 font-medium text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.items.map((item, index) => (
                          <tr key={index} className="border-b border-gray-200 dark:border-midnight-800 last:border-0">
                            <td className="py-3 text-gray-900 dark:text-white">
                              {item.name}
                              <span className="sm:hidden text-gray-600 dark:text-midnight-400 text-sm block">{item.quantity} × ${item.rate}</span>
                            </td>
                            <td className="py-3 text-gray-600 dark:text-midnight-300 text-right hidden sm:table-cell">{item.quantity}</td>
                            <td className="py-3 text-gray-600 dark:text-midnight-300 text-right hidden sm:table-cell">${item.rate.toLocaleString()}</td>
                            <td className="py-3 text-gray-900 dark:text-white text-right font-medium">${item.amount.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>

            {/* Invoice Totals */}
            <div className="border-t border-gray-200 dark:border-midnight-700 pt-6">
              <div className="flex justify-end">
                <div className="w-full md:w-96 space-y-3">
                  <div className="flex justify-between text-gray-600 dark:text-midnight-300">
                    <span>Roofing</span>
                    <span>${totalRoofing.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-midnight-300">
                    <span>Siding</span>
                    <span>${totalSiding.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-midnight-300">
                    <span>Gutters</span>
                    <span>${totalGutters.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-midnight-300">
                    <span>Additional</span>
                    <span>${totalAdditional.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-midnight-300 pt-3 border-t border-gray-200 dark:border-midnight-700">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-midnight-300">
                    <span>Tax (8.25%)</span>
                    <span>${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-gray-900 dark:text-white text-xl font-bold pt-3 border-t border-gray-200 dark:border-midnight-700">
                    <span>Grand Total</span>
                    <span>${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Schedule */}
          <div className="glass-card p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Payment Schedule</h2>
              <div className="text-right">
                <p className="text-gray-600 dark:text-midnight-400 text-sm">Balance Due</p>
                <p className="text-2xl font-bold text-ember-400">${balanceDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-midnight-400 border-b border-midnight-700">
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium">Description</th>
                    <th className="pb-3 font-medium text-right">Amount</th>
                    <th className="pb-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment, index) => (
                    <tr key={index} className="border-b border-gray-200 dark:border-midnight-800 last:border-0">
                      <td className="py-4 text-gray-600 dark:text-midnight-300">{payment.date}</td>
                      <td className="py-4 text-gray-900 dark:text-white">{payment.description}</td>
                      <td className="py-4 text-gray-900 dark:text-white text-right font-medium">${payment.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td className="py-4 text-right">
                        <span className={`
                          inline-flex px-3 py-1 text-xs font-medium rounded-full
                          ${payment.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' : ''}
                          ${payment.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : ''}
                          ${payment.status === 'upcoming' ? 'bg-gray-200 dark:bg-midnight-700 text-gray-700 dark:text-midnight-300' : ''}
                        `}>
                          {payment.status === 'paid' && '✓ Paid'}
                          {payment.status === 'pending' && 'Due Soon'}
                          {payment.status === 'upcoming' && 'Upcoming'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Payment Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 border-t border-gray-200 dark:border-midnight-700">
              <button className="btn-primary flex items-center justify-center gap-1.5 sm:gap-2 flex-1 sm:flex-none text-sm sm:text-lg py-2.5 sm:py-4 px-4 sm:px-6">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span className="hidden sm:inline">Make a Payment</span>
                <span className="sm:hidden">Pay</span>
              </button>
              <button className="btn-secondary flex items-center justify-center gap-1.5 sm:gap-2 text-sm sm:text-base py-2.5 sm:py-3 px-4 sm:px-6">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="hidden sm:inline">Set Up Auto-Pay</span>
                <span className="sm:hidden">Auto-Pay</span>
              </button>
            </div>
          </div>

          {/* Contractor Contact Card */}
          <div className="glass-card p-6 md:p-8">
            <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white mb-6">Your Project Team</h2>
            <div className="flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ember-400 to-ember-600 flex items-center justify-center text-white text-xl font-bold">
                  MT
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-lg">{projectDetails.projectManager}</p>
                  <p className="text-gray-600 dark:text-midnight-400">Project Manager</p>
                  <p className="text-gray-600 dark:text-midnight-300 text-sm mt-1">{projectDetails.contractorCompany}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={`tel:${projectDetails.contractorPhone}`} className="btn-secondary flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {projectDetails.contractorPhone}
                </a>
                <a href={`mailto:${projectDetails.contractorEmail}`} className="btn-secondary flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email
                </a>
                <button className="btn-primary flex items-center justify-center gap-1.5 sm:gap-2 text-sm sm:text-base px-3 sm:px-6 py-2 sm:py-3">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span className="hidden sm:inline">Send Message</span>
                  <span className="sm:hidden">Message</span>
                </button>
              </div>
            </div>
          </div>

          {/* Warranty Info */}
          <div className="glass-card p-6 md:p-8">
            <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white mb-6">Warranty Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl border border-gray-200 dark:border-midnight-700">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-gray-900 dark:text-white font-semibold">Roofing</h3>
                <p className="text-ember-400 font-bold text-lg">50 Year Limited</p>
                <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">GAF Golden Pledge Warranty</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl border border-gray-200 dark:border-midnight-700">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-gray-900 dark:text-white font-semibold">Siding</h3>
                <p className="text-ember-400 font-bold text-lg">30 Year Limited</p>
                <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">James Hardie ColorPlus</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl border border-gray-200 dark:border-midnight-700">
                <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-gray-900 dark:text-white font-semibold">Workmanship</h3>
                <p className="text-ember-400 font-bold text-lg">10 Year</p>
                <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">Remedy Flow Guarantee</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center py-8 border-t border-gray-200 dark:border-midnight-800">
            <p className="text-gray-600 dark:text-midnight-400 text-sm">
              Questions about your project? Contact us at{' '}
              <a href="mailto:support@remedyflow.com" className="text-ember-400 hover:text-ember-300 transition-colors">
                support@remedyflow.com
              </a>
            </p>
            <p className="text-gray-500 dark:text-midnight-500 text-xs mt-2">
              © {new Date().getFullYear()} Remedy Flow Exteriors. All rights reserved. Licensed & Insured.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
