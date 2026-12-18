import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Spinner from '../common/Spinner';

function getDefaultDateTimeLocal() {
  const d = new Date();
  d.setMinutes(0, 0, 0);
  d.setHours(d.getHours() + 1);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function toDateTimeLocal(dateValue) {
  if (!dateValue) return getDefaultDateTimeLocal();
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return getDefaultDateTimeLocal();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default function InterviewModal({
  isOpen,
  initialData,
  applications = [],
  onClose,
  onSubmit,
  submitting,
  serverError,
}) {
  const isEditing = Boolean(initialData);

  const [formData, setFormData] = useState({
    application: '',
    company: '',
    role: '',
    round: '',
    interviewDate: getDefaultDateTimeLocal(),
    meetingLink: '',
    status: 'Upcoming',
    notes: '',
  });
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setFormData({
        application: initialData.application || '',
        company: initialData.company || '',
        role: initialData.role || '',
        round: initialData.round || '',
        interviewDate: toDateTimeLocal(initialData.interviewDate),
        meetingLink: initialData.meetingLink || '',
        status: initialData.status || 'Upcoming',
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        application: '',
        company: '',
        role: '',
        round: '',
        interviewDate: getDefaultDateTimeLocal(),
        meetingLink: '',
        status: 'Upcoming',
        notes: '',
      });
    }
    setValidationError('');
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  function handleApplicationSelect(e) {
    const selectedId = e.target.value;
    const matched = applications.find((item) => item._id === selectedId);
    setFormData((prev) => ({
      ...prev,
      application: selectedId,
      company: matched ? matched.company : prev.company,
      role: matched ? matched.role : prev.role,
    }));
  }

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
    if (!formData.round.trim()) {
      setValidationError('Interview round is required.');
      return;
    }
    if (!formData.interviewDate) {
      setValidationError('Interview date and time are required.');
      return;
    }

    const trimmedLink = formData.meetingLink.trim();
    if (trimmedLink && !/^https?:\/\//i.test(trimmedLink)) {
      setValidationError('Meeting link must start with http:// or https://');
      return;
    }

    onSubmit({
      application: formData.application || null,
      company: formData.company.trim(),
      role: formData.role.trim(),
      round: formData.round.trim(),
      interviewDate: new Date(formData.interviewDate).toISOString(),
      meetingLink: trimmedLink,
      status: formData.status,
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
      aria-labelledby="interview-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-[#E8EAF0] bg-white shadow-xl dark:border-[#262A36] dark:bg-[#161922]">
        <div className="flex items-center justify-between border-b border-[#E8EAF0] px-6 py-4 dark:border-[#262A36]">
          <div>
            <h2
              id="interview-modal-title"
              className="text-base font-semibold text-[#171923] dark:text-[#F3F4F6]"
            >
              {isEditing ? 'Edit Interview' : 'Schedule Interview'}
            </h2>
            <p className="mt-0.5 text-xs text-[#737987] dark:text-[#9CA3AF]">
              Record interview schedule, meeting link, and preparation notes.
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

          {!isEditing && applications.length > 0 && (
            <div>
              <label
                htmlFor="int-linked-app"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Link to Existing Application (optional)
              </label>
              <select
                id="int-linked-app"
                value={formData.application}
                onChange={handleApplicationSelect}
                className={inputClasses}
              >
                <option value="">Enter company and role manually</option>
                {applications.map((app) => (
                  <option key={app._id} value={app._id}>
                    {app.company} — {app.role}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="int-company"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Company <span className="text-red-500">*</span>
              </label>
              <input
                id="int-company"
                name="company"
                type="text"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g., Linear"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="int-role"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Role <span className="text-red-500">*</span>
              </label>
              <input
                id="int-role"
                name="role"
                type="text"
                required
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g., Frontend Intern"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="int-round"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Interview Round <span className="text-red-500">*</span>
              </label>
              <input
                id="int-round"
                name="round"
                type="text"
                required
                value={formData.round}
                onChange={handleChange}
                placeholder="e.g., Technical Round 1"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="int-status"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Status
              </label>
              <select
                id="int-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="Upcoming">Upcoming</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="int-date"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Date & Time <span className="text-red-500">*</span>
              </label>
              <input
                id="int-date"
                name="interviewDate"
                type="datetime-local"
                required
                value={formData.interviewDate}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="int-link"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Meeting Link
              </label>
              <input
                id="int-link"
                name="meetingLink"
                type="url"
                value={formData.meetingLink}
                onChange={handleChange}
                placeholder="https://meet.google.com/..."
                className={inputClasses}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="int-notes"
              className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
            >
              Preparation Notes
            </label>
            <textarea
              id="int-notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Topics to review, interviewer names, system design focus, questions to ask..."
              className={`${inputClasses} resize-none`}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#E8EAF0] pt-4 dark:border-[#262A36]">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-md border border-[#E8EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#171923] hover:bg-[#F7F8FA] disabled:opacity-50 dark:border-[#262A36] dark:bg-[#1C202B] dark:text-[#F3F4F6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-md bg-[#6658E8] px-4 py-2 text-xs font-medium text-white hover:bg-[#5647D6] disabled:opacity-60 dark:bg-[#7B6EF6]"
            >
              {submitting && <Spinner size="sm" className="border-white/30 border-t-white" />}
              {isEditing ? 'Save Changes' : 'Save Interview'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
