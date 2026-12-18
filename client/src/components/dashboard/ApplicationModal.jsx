import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { APPLICATION_STATUSES } from '../../constants/applicationStatus';
import Spinner from '../common/Spinner';

function getTodayDateString() {
  return new Date().toISOString().split('T')[0];
}

function toInputDate(dateValue) {
  if (!dateValue) return getTodayDateString();
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return getTodayDateString();
  return parsed.toISOString().split('T')[0];
}

export default function ApplicationModal({
  isOpen,
  initialData,
  onClose,
  onSubmit,
  submitting,
  serverError,
}) {
  const isEditing = Boolean(initialData);

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    package: '',
    location: '',
    appliedDate: getTodayDateString(),
    notes: '',
  });
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setFormData({
        company: initialData.company || '',
        role: initialData.role || '',
        status: initialData.status || 'Applied',
        package: initialData.package || '',
        location: initialData.location || '',
        appliedDate: toInputDate(initialData.appliedDate),
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        company: '',
        role: '',
        status: 'Applied',
        package: '',
        location: '',
        appliedDate: getTodayDateString(),
        notes: '',
      });
    }
    setValidationError('');
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.company.trim()) {
      setValidationError('Company name is required.');
      return;
    }
    if (!formData.role.trim()) {
      setValidationError('Job role is required.');
      return;
    }
    if (!formData.appliedDate) {
      setValidationError('Application date is required.');
      return;
    }

    onSubmit({
      company: formData.company.trim(),
      role: formData.role.trim(),
      status: formData.status,
      package: formData.package.trim(),
      location: formData.location.trim(),
      appliedDate: formData.appliedDate,
      notes: formData.notes.trim(),
    });
  }

  const displayedError = validationError || serverError;
  const inputClasses =
    'mt-1.5 w-full rounded-md border border-[#E8EAF0] bg-white px-3 py-2 text-sm text-[#171923] placeholder-[#737987]/70 transition-colors focus:border-[#6658E8] focus:outline-none focus:ring-2 focus:ring-[#6658E8]/15 dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6] dark:placeholder-[#9CA3AF]/60 dark:focus:border-[#7B6EF6]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-[#E8EAF0] bg-white shadow-xl dark:border-[#262A36] dark:bg-[#161922]">
        <div className="flex items-center justify-between border-b border-[#E8EAF0] px-6 py-4 dark:border-[#262A36]">
          <div>
            <h2
              id="application-modal-title"
              className="text-base font-semibold text-[#171923] dark:text-[#F3F4F6]"
            >
              {isEditing ? 'Edit Application' : 'Add Job Application'}
            </h2>
            <p className="mt-0.5 text-xs text-[#737987] dark:text-[#9CA3AF]">
              {isEditing
                ? 'Update application details, stage, or notes.'
                : 'Track a new job or internship opportunity.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-md p-1.5 text-[#737987] hover:bg-[#F7F8FA] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {displayedError && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
              {displayedError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="app-company"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                id="app-company"
                name="company"
                type="text"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g., Stripe"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="app-role"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Job Role <span className="text-red-500">*</span>
              </label>
              <input
                id="app-role"
                name="role"
                type="text"
                required
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g., Software Engineer Intern"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="app-status"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Status <span className="text-red-500">*</span>
              </label>
              <select
                id="app-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClasses}
              >
                {APPLICATION_STATUSES.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="app-date"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Application Date <span className="text-red-500">*</span>
              </label>
              <input
                id="app-date"
                name="appliedDate"
                type="date"
                required
                value={formData.appliedDate}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="app-package"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Package / Compensation
              </label>
              <input
                id="app-package"
                name="package"
                type="text"
                value={formData.package}
                onChange={handleChange}
                placeholder="e.g., 14 LPA or ₹50,000/mo"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="app-location"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Location
              </label>
              <input
                id="app-location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Bengaluru / Remote"
                className={inputClasses}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="app-notes"
              className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
            >
              Notes
            </label>
            <textarea
              id="app-notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Referral source, assessment links, recruiter contact, or next steps..."
              className={`${inputClasses} resize-none`}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#E8EAF0] pt-4 dark:border-[#262A36]">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-md border border-[#E8EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#171923] transition-colors hover:bg-[#F7F8FA] disabled:opacity-50 dark:border-[#262A36] dark:bg-[#1C202B] dark:text-[#F3F4F6] dark:hover:bg-[#262A36]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-md bg-[#6658E8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#5647D6] disabled:opacity-60 dark:bg-[#7B6EF6] dark:hover:bg-[#6A5CE6]"
            >
              {submitting && <Spinner size="sm" className="border-white/30 border-t-white" />}
              {isEditing ? 'Save Changes' : 'Save Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
