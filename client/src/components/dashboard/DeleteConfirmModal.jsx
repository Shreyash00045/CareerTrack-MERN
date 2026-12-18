import { AlertTriangle } from 'lucide-react';
import Spinner from '../common/Spinner';

export default function DeleteConfirmModal({
  application,
  title = 'Delete Application',
  description,
  onClose,
  onConfirm,
  deleting,
}) {
  if (!application) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="w-full max-w-md rounded-lg border border-[#E8EAF0] bg-white p-6 shadow-xl dark:border-[#262A36] dark:bg-[#161922]">
        <div className="flex items-start gap-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <h2
              id="delete-modal-title"
              className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#737987] dark:text-[#9CA3AF]">
              {description || (
                <>
                  Are you sure you want to delete your{' '}
                  <strong className="font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    {application.role}
                  </strong>{' '}
                  application at{' '}
                  <strong className="font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    {application.company}
                  </strong>
                  ? This action cannot be undone.
                </>
              )}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="rounded-md border border-[#E8EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#171923] hover:bg-[#F7F8FA] disabled:opacity-50 dark:border-[#262A36] dark:bg-[#1C202B] dark:text-[#F3F4F6] dark:hover:bg-[#262A36]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-60"
          >
            {deleting && <Spinner size="sm" className="border-white/30 border-t-white" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
