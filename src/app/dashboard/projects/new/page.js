'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const services = [
  { id: 'roofing', name: 'Roofing', icon: '🏠' },
  { id: 'siding', name: 'Siding', icon: '🏢' },
  { id: 'windows', name: 'Windows & Doors', icon: '🪟' },
  { id: 'decks', name: 'Decks & Patios', icon: '🌳' },
  { id: 'gutters', name: 'Gutters', icon: '🌧️' },
  { id: 'fencing', name: 'Fencing', icon: '🚧' },
  { id: 'gates', name: 'Gates', icon: '🚪' },
  { id: 'drainage', name: 'Drainage', icon: '💧' },
];

const projectManagers = [
  { id: 'michael-torres', name: 'Michael Torres' },
  { id: 'sarah-chen', name: 'Sarah Chen' },
  { id: 'marcus-johnson', name: 'Marcus Johnson' },
  { id: 'emily-davis', name: 'Emily Davis' },
];

const propertyTypes = [
  { id: 'single-family', label: 'Single Family' },
  { id: 'commercial', label: 'Commercial' },
];

const projectStatuses = [
  { id: 'planning', label: 'Planning' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'on-hold', label: 'On Hold' },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    // Project Info
    projectName: '',
    status: 'planning',
    // Client Info
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    // Property Info
    address: '',
    city: '',
    state: 'TX',
    zip: '',
    propertyType: 'single-family',
    // Project Details
    services: [],
    budget: '',
    startDate: '',
    endDate: '',
    projectManager: '',
    description: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleServiceToggle = (serviceId) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter(s => s !== serviceId)
        : [...prev.services, serviceId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.projectName.trim()) newErrors.projectName = 'Project name is required';
    if (!formData.clientName.trim()) newErrors.clientName = 'Client name is required';
    if (!formData.clientEmail.trim()) newErrors.clientEmail = 'Client email is required';
    if (!formData.clientPhone.trim()) newErrors.clientPhone = 'Client phone is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zip.trim()) newErrors.zip = 'ZIP code is required';
    if (formData.services.length === 0) newErrors.services = 'At least one service is required';
    if (!formData.budget.trim()) newErrors.budget = 'Budget is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (!formData.projectManager) newErrors.projectManager = 'Project manager is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      // In real app, save to API
      console.log('Project data:', formData);
      
      // Generate a project ID
      const projectId = formData.projectName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      
      // Redirect to project details page
      router.push(`/dashboard/projects/${projectId}`);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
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
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-2">New Exterior Project</h1>
          <p className="text-gray-600 dark:text-midnight-300">Create a new exterior remodeling project</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="glass-card p-8 space-y-8">
        {/* Project Information */}
        <div>
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Project Information</h2>
          <div className="space-y-6">
            <div>
              <label htmlFor="projectName" className="form-label">
                Project Name *
              </label>
              <input
                type="text"
                id="projectName"
                name="projectName"
                value={formData.projectName}
                onChange={handleInputChange}
                className={`form-input ${
                  errors.projectName ? 'border-red-500' : ''
                }`}
                placeholder="e.g., Complete Exterior Renovation"
              />
              {errors.projectName && <p className="mt-1 text-sm text-red-400">{errors.projectName}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="status" className="form-label">
                  Status *
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  {projectStatuses.map(status => (
                    <option key={status.id} value={status.id}>{status.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="projectManager" className="form-label">
                  Project Manager *
                </label>
                <select
                  id="projectManager"
                  name="projectManager"
                  value={formData.projectManager}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.projectManager ? 'border-red-500' : ''
                  }`}
                >
                  <option value="">Select a project manager</option>
                  {projectManagers.map(pm => (
                    <option key={pm.id} value={pm.id}>{pm.name}</option>
                  ))}
                </select>
                {errors.projectManager && <p className="mt-1 text-sm text-red-400">{errors.projectManager}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Client Information */}
        <div>
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Client Information</h2>
          <div className="space-y-6">
            <div>
              <label htmlFor="clientName" className="form-label">
                Client Name *
              </label>
              <input
                type="text"
                id="clientName"
                name="clientName"
                value={formData.clientName}
                onChange={handleInputChange}
                className={`form-input ${
                  errors.clientName ? 'border-red-500' : ''
                }`}
                placeholder="e.g., John & Sarah Miller"
              />
              {errors.clientName && <p className="mt-1 text-sm text-red-400">{errors.clientName}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="clientEmail" className="form-label">
                  Email *
                </label>
                <input
                  type="email"
                  id="clientEmail"
                  name="clientEmail"
                  value={formData.clientEmail}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.clientEmail ? 'border-red-500' : ''
                  }`}
                  placeholder="client@example.com"
                />
                {errors.clientEmail && <p className="mt-1 text-sm text-red-400">{errors.clientEmail}</p>}
              </div>

              <div>
                <label htmlFor="clientPhone" className="form-label">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="clientPhone"
                  name="clientPhone"
                  value={formData.clientPhone}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.clientPhone ? 'border-red-500' : ''
                  }`}
                  placeholder="(512) 555-0123"
                />
                {errors.clientPhone && <p className="mt-1 text-sm text-red-400">{errors.clientPhone}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Property Information */}
        <div>
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Property Information</h2>
          <div className="space-y-6">
            <div>
              <label htmlFor="address" className="form-label">
                Street Address *
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className={`form-input ${
                  errors.address ? 'border-red-500' : ''
                }`}
                placeholder="1234 Oak Street"
              />
              {errors.address && <p className="mt-1 text-sm text-red-400">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="city" className="form-label">
                  City *
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.city ? 'border-red-500' : ''
                  }`}
                  placeholder="Austin"
                />
                {errors.city && <p className="mt-1 text-sm text-red-400">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="state" className="form-label">
                  State
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="TX"
                />
              </div>

              <div>
                <label htmlFor="zip" className="form-label">
                  ZIP Code *
                </label>
                <input
                  type="text"
                  id="zip"
                  name="zip"
                  value={formData.zip}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.zip ? 'border-red-500' : ''
                  }`}
                  placeholder="78701"
                />
                {errors.zip && <p className="mt-1 text-sm text-red-400">{errors.zip}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="propertyType" className="form-label">
                Property Type
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {propertyTypes.map(type => (
                  <label
                    key={type.id}
                    className={`flex items-center justify-center p-3 rounded-xl border cursor-pointer transition-all ${
                      formData.propertyType === type.id
                        ? 'bg-ember-500/20 border-ember-500 text-ember-400'
                        : 'bg-gray-100 dark:bg-midnight-800 border-gray-300 dark:border-midnight-700 text-gray-700 dark:text-midnight-300 hover:border-gray-400 dark:hover:border-midnight-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="propertyType"
                      value={type.id}
                      checked={formData.propertyType === type.id}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div>
          <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-6">Project Details</h2>
          <div className="space-y-6">
            <div>
              <label className="form-label mb-3">
                Services * {errors.services && <span className="text-red-400">({errors.services})</span>}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {services.map(service => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleServiceToggle(service.id)}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                      formData.services.includes(service.id)
                        ? 'bg-ember-500/20 border-ember-500 text-ember-400'
                        : 'bg-gray-100 dark:bg-midnight-800 border-gray-300 dark:border-midnight-700 text-gray-700 dark:text-midnight-300 hover:border-gray-400 dark:hover:border-midnight-600'
                    }`}
                  >
                    <span className="text-2xl mb-2">{service.icon}</span>
                    <span className="text-sm font-medium">{service.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="budget" className="form-label">
                  Budget *
                </label>
                <input
                  type="text"
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.budget ? 'border-red-500' : ''
                  }`}
                  placeholder="$50,000"
                />
                {errors.budget && <p className="mt-1 text-sm text-red-400">{errors.budget}</p>}
              </div>

              <div>
                <label htmlFor="startDate" className="form-label">
                  Start Date *
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.startDate ? 'border-red-500' : ''
                  }`}
                />
                {errors.startDate && <p className="mt-1 text-sm text-red-400">{errors.startDate}</p>}
              </div>

              <div>
                <label htmlFor="endDate" className="form-label">
                  End Date *
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  className={`form-input ${
                    errors.endDate ? 'border-red-500' : ''
                  }`}
                />
                {errors.endDate && <p className="mt-1 text-sm text-red-400">{errors.endDate}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="description" className="form-label">
                Project Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="form-input resize-none"
                placeholder="Additional project details, notes, or requirements..."
              />
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between gap-3 border-t border-midnight-700">
          <Link
            href="/dashboard/projects"
            className="btn-secondary px-6 py-3 text-center"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <span className="inline-block animate-spin mr-2">⏳</span>
                Creating Project...
              </>
            ) : (
              <>
                Create Project
                <svg className="inline-block ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

