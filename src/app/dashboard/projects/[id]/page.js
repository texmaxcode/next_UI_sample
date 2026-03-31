'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// Sample project data - in real app, fetch from API
const sampleProjects = {
  'siding-roof-replacement': {
    id: 'siding-roof-replacement',
    name: 'Complete Exterior Renovation',
    client: 'John & Sarah Miller',
    clientEmail: 'john.miller@example.com',
    clientPhone: '(512) 555-0101',
    address: '1234 Oak Street, Austin, TX 78701',
    status: 'in-progress',
    progress: 44,
    startDate: 'Oct 15, 2024',
    endDate: 'Jan 30, 2025',
    budget: '$66,780',
    services: ['Roofing', 'Siding', 'Gutters'],
    projectManager: 'Michael Torres',
    contractorPhone: '(512) 555-0147',
    contractorEmail: 'michael@remedyflow.com',
    contractorCompany: 'Remedy Flow Exteriors',
    projectId: 'RF-EXT-2024-0847',
    createdAt: 'Oct 10, 2024',
    propertyType: 'Single Family',
    squareFootage: '2,400 sq ft',
  },
  'roof-replacement': {
    id: 'roof-replacement',
    name: 'Roof Replacement - Architectural Shingles',
    client: 'Michael Thompson',
    clientEmail: 'm.thompson@example.com',
    clientPhone: '(512) 555-0102',
    address: '567 Pine Ave, Round Rock, TX 78664',
    status: 'in-progress',
    progress: 75,
    startDate: 'Nov 10, 2024',
    endDate: 'Dec 5, 2024',
    budget: '$18,500',
    services: ['Roofing', 'Gutters'],
    projectManager: 'Sarah Chen',
    contractorPhone: '(512) 555-0148',
    contractorEmail: 'sarah@remedyflow.com',
    contractorCompany: 'Remedy Flow Exteriors',
    projectId: 'RF-EXT-2024-0848',
    createdAt: 'Nov 5, 2024',
    propertyType: 'Single Family',
    squareFootage: '1,800 sq ft',
  },
  'deck-patio': {
    id: 'deck-patio',
    name: 'Composite Deck & Stone Patio',
    client: 'Emily & David Chen',
    clientEmail: 'e.chen@example.com',
    clientPhone: '(512) 555-0103',
    address: '890 Maple Dr, Cedar Park, TX 78613',
    status: 'completed',
    progress: 100,
    startDate: 'Sep 1, 2024',
    endDate: 'Oct 15, 2024',
    budget: '$32,400',
    services: ['Deck', 'Patio', 'Fencing'],
    projectManager: 'Marcus Johnson',
    contractorPhone: '(512) 555-0149',
    contractorEmail: 'marcus@remedyflow.com',
    contractorCompany: 'Remedy Flow Exteriors',
    projectId: 'RF-EXT-2024-0849',
    createdAt: 'Aug 25, 2024',
    propertyType: 'Single Family',
    squareFootage: '2,200 sq ft',
  },
  'siding-windows': {
    id: 'siding-windows',
    name: 'James Hardie Siding & Window Replacement',
    client: 'Robert Garcia',
    clientEmail: 'r.garcia@example.com',
    clientPhone: '(512) 555-0104',
    address: '234 Cedar Ln, Georgetown, TX 78626',
    status: 'in-progress',
    progress: 55,
    startDate: 'Nov 1, 2024',
    endDate: 'Dec 20, 2024',
    budget: '$48,200',
    services: ['Siding', 'Windows'],
    projectManager: 'Emily Davis',
    contractorPhone: '(512) 555-0150',
    contractorEmail: 'emily@remedyflow.com',
    contractorCompany: 'Remedy Flow Exteriors',
    projectId: 'RF-EXT-2024-0850',
    createdAt: 'Oct 28, 2024',
    propertyType: 'Single Family',
    squareFootage: '2,100 sq ft',
  },
  'fence-gates': {
    id: 'fence-gates',
    name: 'Privacy Fence & Automatic Gate',
    client: 'Jennifer Wilson',
    clientEmail: 'j.wilson@example.com',
    clientPhone: '(512) 555-0105',
    address: '456 Elm Street, Pflugerville, TX 78660',
    status: 'planning',
    progress: 10,
    startDate: 'Jan 5, 2025',
    endDate: 'Feb 15, 2025',
    budget: '$12,800',
    services: ['Fencing', 'Gates'],
    projectManager: 'Michael Torres',
    contractorPhone: '(512) 555-0147',
    contractorEmail: 'michael@remedyflow.com',
    contractorCompany: 'Remedy Flow Exteriors',
    projectId: 'RF-EXT-2025-0851',
    createdAt: 'Dec 20, 2024',
    propertyType: 'Single Family',
    squareFootage: '1,950 sq ft',
  },
  'gutter-drainage': {
    id: 'gutter-drainage',
    name: 'Seamless Gutters & French Drain System',
    client: 'Mark & Lisa Brown',
    clientEmail: 'm.brown@example.com',
    clientPhone: '(512) 555-0106',
    address: '789 Willow Way, Leander, TX 78641',
    status: 'completed',
    progress: 100,
    startDate: 'Oct 20, 2024',
    endDate: 'Nov 5, 2024',
    budget: '$8,900',
    services: ['Gutters', 'Drainage'],
    projectManager: 'Sarah Chen',
    contractorPhone: '(512) 555-0148',
    contractorEmail: 'sarah@remedyflow.com',
    contractorCompany: 'Remedy Flow Exteriors',
    projectId: 'RF-EXT-2024-0852',
    createdAt: 'Oct 15, 2024',
    propertyType: 'Single Family',
    squareFootage: '1,750 sq ft',
  },
};

const progressStages = {
  'siding-roof-replacement': [
    { id: 1, name: 'Initial Consultation & Assessment', status: 'completed', date: 'Oct 15 - Oct 18', description: 'Property inspection, measurements, and material selection consultation' },
    { id: 2, name: 'Permits & HOA Approval', status: 'completed', date: 'Oct 19 - Oct 28', description: 'Building permits obtained and HOA architectural review approved' },
    { id: 3, name: 'Material Ordering & Delivery', status: 'completed', date: 'Oct 29 - Nov 5', description: 'James Hardie siding, GAF architectural shingles, and seamless gutters ordered' },
    { id: 4, name: 'Old Roof Tear-Off', status: 'completed', date: 'Nov 6 - Nov 8', description: 'Complete removal of existing shingles and underlayment, deck inspection' },
    { id: 5, name: 'Roof Installation', status: 'in-progress', date: 'Nov 9 - Nov 20', description: 'New underlayment, ice & water shield, GAF Timberline HDZ shingles installation' },
    { id: 6, name: 'Siding Removal & Prep', status: 'upcoming', date: 'Nov 21 - Nov 27', description: 'Remove old siding, inspect sheathing, install house wrap and moisture barrier' },
    { id: 7, name: 'Siding Installation', status: 'upcoming', date: 'Nov 28 - Dec 15', description: 'James Hardie ColorPlus fiber cement siding installation with trim work' },
    { id: 8, name: 'Gutter System Installation', status: 'upcoming', date: 'Dec 16 - Dec 20', description: '6-inch seamless aluminum gutters with gutter guards and downspout extensions' },
    { id: 9, name: 'Final Inspection & Walkthrough', status: 'upcoming', date: 'Jan 21 - Jan 30', description: 'City inspection, cleanup, final walkthrough, and warranty documentation' },
  ],
};

// Invoice data - in real app, fetch from API
const invoiceData = {
  'siding-roof-replacement': {
    invoiceNumber: 'RF-EXT-2024-0847',
    issueDate: 'Oct 15, 2024',
    status: 'partially-paid',
    items: [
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
    ],
    payments: [
      { date: 'Oct 15, 2024', description: 'Initial Deposit (25%)', amount: 16698.75, status: 'paid' },
      { date: 'Nov 15, 2024', description: 'Roofing Complete (25%)', amount: 16698.75, status: 'paid' },
      { date: 'Dec 15, 2024', description: 'Siding Complete (25%)', amount: 16698.75, status: 'pending' },
      { date: 'Jan 30, 2025', description: 'Final Payment (25%)', amount: 16698.75, status: 'upcoming' },
    ],
    taxRate: 0.0825,
  },
};

const warranties = {
  'Roofing': { years: '50 Year Limited', details: 'GAF Golden Pledge Warranty' },
  'Siding': { years: '30 Year Limited', details: 'James Hardie ColorPlus' },
  'Windows': { years: '20 Year Limited', details: 'Manufacturer Warranty' },
  'Gutters': { years: 'Lifetime', details: 'Seamless Gutter System' },
  'Deck': { years: '25 Year Limited', details: 'Composite Material Warranty' },
  'Patio': { years: '15 Year Limited', details: 'Stone & Material Warranty' },
  'Fencing': { years: '10 Year Limited', details: 'Material & Workmanship' },
  'Gates': { years: '5 Year Limited', details: 'Automatic Gate System' },
  'Drainage': { years: '10 Year Limited', details: 'French Drain System' },
};

const documents = [
  { name: 'Project Contract', type: 'PDF', size: '2.4 MB', date: 'Oct 10, 2024' },
  { name: 'Initial Estimate', type: 'PDF', size: '1.8 MB', date: 'Oct 8, 2024' },
  { name: 'Permit Application', type: 'PDF', size: '856 KB', date: 'Oct 19, 2024' },
  { name: 'Material Specifications', type: 'PDF', size: '3.2 MB', date: 'Oct 29, 2024' },
  { name: 'Progress Photos', type: 'ZIP', size: '12.5 MB', date: 'Nov 8, 2024' },
];

const projectNotes = [
  { date: 'Nov 12, 2024', author: 'Michael Torres', note: 'Roof installation progressing well. Weather delays expected for next 2 days due to rain forecast.' },
  { date: 'Nov 8, 2024', author: 'Michael Torres', note: 'Roof tear-off completed. Deck inspection passed. Ready for new roof installation.' },
  { date: 'Oct 28, 2024', author: 'Michael Torres', note: 'All permits approved. HOA review completed. Materials ordered and delivery scheduled.' },
  { date: 'Oct 15, 2024', author: 'Michael Torres', note: 'Initial consultation completed. Client approved proposal. Contract signed.' },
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

export default function ProjectDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id;
  const [project, setProject] = useState(null);
  const [stages, setStages] = useState([]);
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    // In real app, fetch project by ID from API
    const projectData = sampleProjects[projectId];
    if (projectData) {
      setProject(projectData);
      // Get stages for this project or use default
      setStages(progressStages[projectId] || []);
      // Get invoice data
      setInvoice(invoiceData[projectId] || null);
    }
  }, [projectId]);

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ember-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-midnight-300">Loading project details...</p>
        </div>
      </div>
    );
  }

  const completedStages = stages.filter(s => s.status === 'completed').length;
  const progressPercent = stages.length > 0 ? Math.round((completedStages / stages.length) * 100) : project.progress;

  // Calculate invoice totals if invoice exists
  let invoiceTotals = null;
  if (invoice) {
    const categoryTotals = invoice.items.map(category => ({
      category: category.category,
      total: category.items.reduce((sum, item) => sum + item.amount, 0)
    }));
    const subtotal = categoryTotals.reduce((sum, cat) => sum + cat.total, 0);
    const tax = subtotal * invoice.taxRate;
    const grandTotal = subtotal + tax;
    const totalPaid = invoice.payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
    const balanceDue = grandTotal - totalPaid;
    
    invoiceTotals = {
      categoryTotals,
      subtotal,
      tax,
      grandTotal,
      totalPaid,
      balanceDue,
    };
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard/projects"
          className="text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1">
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-2">Project Details</h1>
          <p className="text-gray-600 dark:text-midnight-300">View complete project information</p>
        </div>
      </div>

      {/* Project Header Card */}
      <div className="glass-card p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className={`
                px-3 py-1 rounded-full text-xs font-medium
                ${project.status === 'in-progress' ? 'bg-ember-500/20 text-ember-400' : ''}
                ${project.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : ''}
                ${project.status === 'planning' ? 'bg-violet-500/20 text-violet-400' : ''}
              `}>
                {project.status === 'in-progress' && 'In Progress'}
                {project.status === 'completed' && 'Completed'}
                {project.status === 'planning' && 'Planning'}
              </span>
              <span className="text-gray-600 dark:text-midnight-400 text-sm">Project ID: {project.projectId}</span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">{project.name}</h2>
            <p className="text-gray-600 dark:text-midnight-300 flex items-center gap-2 mb-4">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {project.address}
            </p>
            
            {/* Service Tags */}
            <div className="flex flex-wrap gap-2">
              {project.services.map((service) => (
                <span 
                  key={service}
                  className={`px-3 py-1 text-sm rounded-full font-medium ${serviceColors[service] || 'bg-gray-200 dark:bg-midnight-700 text-gray-800 dark:text-midnight-200'}`}
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Project
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export PDF
            </button>
            <button className="btn-primary flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share
            </button>
          </div>
        </div>

        {/* Project Quick Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-midnight-700">
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm">Client</p>
            <p className="text-gray-900 dark:text-white font-semibold mt-1">{project.client}</p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm">Start Date</p>
            <p className="text-gray-900 dark:text-white font-semibold mt-1">{project.startDate}</p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm">Est. Completion</p>
            <p className="text-gray-900 dark:text-white font-semibold mt-1">{project.endDate}</p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm">Overall Progress</p>
            <p className="text-ember-400 font-bold text-xl mt-1">{progressPercent}%</p>
          </div>
        </div>
      </div>

      {/* Client Information */}
      <div className="glass-card p-6 md:p-8">
        <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white mb-6">Client Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Client Name</p>
            <p className="text-gray-900 dark:text-white font-semibold">{project.client}</p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Email</p>
            <a href={`mailto:${project.clientEmail}`} className="text-ember-400 hover:text-ember-300">
              {project.clientEmail}
            </a>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Phone</p>
            <a href={`tel:${project.clientPhone}`} className="text-ember-400 hover:text-ember-300">
              {project.clientPhone}
            </a>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Property Type</p>
            <p className="text-gray-900 dark:text-white">{project.propertyType}</p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Square Footage</p>
            <p className="text-gray-900 dark:text-white">{project.squareFootage}</p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-midnight-400 text-sm mb-1">Project Created</p>
            <p className="text-gray-900 dark:text-white">{project.createdAt}</p>
          </div>
        </div>
      </div>

      {/* Progress Tracker */}
      {stages.length > 0 && (
        <div className="glass-card p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Project Progress</h2>
            <span className="text-sm text-gray-600 dark:text-midnight-300">{completedStages} of {stages.length} stages</span>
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
            <div className="flex justify-between mt-2 text-sm text-midnight-400">
              <span>Started</span>
              <span>{progressPercent}% Complete</span>
              <span>Completion</span>
            </div>
          </div>

          {/* Stages Timeline */}
          <div className="relative">
            {stages.map((stage, index) => (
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
                  {index < stages.length - 1 && (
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
      )}

      {/* Invoice Section */}
      {invoice && invoiceTotals && (
        <div className="glass-card p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Project Invoice</h2>
              <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">Invoice #{invoice.invoiceNumber} • Issued {invoice.issueDate}</p>
            </div>
            <span className={`
              self-start px-4 py-2 text-sm font-medium rounded-full
              ${invoice.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' : ''}
              ${invoice.status === 'partially-paid' ? 'bg-yellow-500/20 text-yellow-400' : ''}
              ${invoice.status === 'pending' ? 'bg-amber-500/20 text-amber-400' : ''}
            `}>
              {invoice.status === 'paid' && '✓ Paid'}
              {invoice.status === 'partially-paid' && '✓ Partially Paid'}
              {invoice.status === 'pending' && 'Pending Payment'}
            </span>
          </div>

          {/* Invoice Items by Category */}
          <div className="space-y-8 mb-8">
            {invoice.items.map((category) => (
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
                      <tr className="text-left text-sm text-midnight-400 border-b border-midnight-700">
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
          <div className="border-t border-midnight-700 pt-6">
            <div className="flex justify-end">
              <div className="w-full md:w-96 space-y-3">
                {invoiceTotals.categoryTotals.map((cat) => (
                  <div key={cat.category} className="flex justify-between text-gray-600 dark:text-midnight-300">
                    <span>{cat.category}</span>
                    <span>${cat.total.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex justify-between text-gray-600 dark:text-midnight-300 pt-3 border-t border-gray-200 dark:border-midnight-700">
                  <span>Subtotal</span>
                  <span>${invoiceTotals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-midnight-300">
                  <span>Tax ({((invoice.taxRate || 0) * 100).toFixed(2)}%)</span>
                  <span>${invoiceTotals.tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-gray-900 dark:text-white text-xl font-bold pt-3 border-t border-gray-200 dark:border-midnight-700">
                  <span>Grand Total</span>
                  <span>${invoiceTotals.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Schedule */}
      {invoice && invoice.payments && (
        <div className="glass-card p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Payment Schedule</h2>
            {invoiceTotals && (
              <div className="text-right">
                <p className="text-midnight-400 text-sm">Balance Due</p>
                <p className="text-2xl font-bold text-ember-400">${invoiceTotals.balanceDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
            )}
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
                {invoice.payments.map((payment, index) => (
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
        </div>
      )}

      {/* Warranty Information */}
      <div className="glass-card p-6 md:p-8">
        <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white mb-6">Warranty Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.services.map((service) => {
            const warranty = warranties[service];
            if (!warranty) return null;
            return (
              <div key={service} className="p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl border border-gray-200 dark:border-midnight-700">
                <div className={`w-10 h-10 rounded-lg ${serviceColors[service]} flex items-center justify-center mb-3`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-gray-900 dark:text-white font-semibold">{service}</h3>
                <p className="text-ember-400 font-bold text-lg">{warranty.years}</p>
                <p className="text-gray-600 dark:text-midnight-400 text-sm mt-1">{warranty.details}</p>
              </div>
            );
          })}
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

      {/* Documents */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Project Documents</h2>
          <button className="btn-secondary text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload
          </button>
        </div>
        <div className="space-y-3">
          {documents.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl border border-gray-200 dark:border-midnight-700 hover:border-gray-300 dark:hover:border-midnight-600 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-ember-500/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-ember-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">{doc.name}</p>
                  <p className="text-gray-600 dark:text-midnight-400 text-sm">{doc.type} • {doc.size} • {doc.date}</p>
                </div>
              </div>
              <button className="text-gray-600 dark:text-midnight-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Project Notes */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">Project Notes & Updates</h2>
          <button className="btn-secondary text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Note
          </button>
        </div>
        <div className="space-y-4">
          {projectNotes.map((note, index) => (
            <div key={index} className="p-4 bg-gray-50 dark:bg-midnight-800/50 rounded-xl border border-gray-200 dark:border-midnight-700">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-ember-500/20 flex items-center justify-center">
                    <span className="text-ember-400 text-xs font-bold">
                      {note.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-900 dark:text-white text-sm font-medium">{note.author}</p>
                    <p className="text-gray-600 dark:text-midnight-400 text-xs">{note.date}</p>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 dark:text-midnight-300 text-sm">{note.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Project Team */}
      <div className="glass-card p-6 md:p-8">
        <h2 className="font-display font-semibold text-2xl text-gray-900 dark:text-white mb-6">Project Team</h2>
        <div className="flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ember-400 to-ember-600 flex items-center justify-center text-white text-xl font-bold">
              {project.projectManager.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-lg">{project.projectManager}</p>
              <p className="text-gray-600 dark:text-midnight-400">Project Manager</p>
              <p className="text-gray-600 dark:text-midnight-300 text-sm mt-1">{project.contractorCompany}</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${project.contractorPhone}`} className="btn-secondary flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {project.contractorPhone}
            </a>
            <a href={`mailto:${project.contractorEmail}`} className="btn-secondary flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </a>
            <button className="btn-primary flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Send Message
            </button>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-6 flex flex-col sm:flex-row justify-between gap-3">
        <Link
          href="/dashboard/projects"
          className="btn-secondary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base flex-1 sm:flex-initial text-center"
        >
          <svg className="inline-block mr-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Projects
        </Link>
        <button className="btn-primary px-4 py-2 sm:px-8 sm:py-3 text-sm sm:text-base flex-1 sm:flex-initial">
          Edit Project
          <svg className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
