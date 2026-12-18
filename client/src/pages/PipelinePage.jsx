import { useMemo, useState } from 'react';
import { Calendar, GripVertical, MapPin, Pencil, Plus } from 'lucide-react';
import { APPLICATION_STATUSES, STATUS_STYLES } from '../constants/applicationStatus';
import { useWorkspace } from '../context/WorkspaceContext';
import CompanyAvatar from '../components/common/CompanyAvatar';
import { SkeletonBlock } from '../components/common/Skeleton';
import { formatDate } from '../utils/formatters';

export default function PipelinePage() {
  const {
    applications,
    loadingWorkspace,
    openAddApplication,
    openEditApplication,
    updateApplicationStatusQuick,
  } = useWorkspace();

  const [draggedId, setDraggedId] = useState(null);
  const [dragOverStatus, setDragOverStatus] = useState(null);

  const groupedByStatus = useMemo(() => {
    const groups = {};
    for (const status of APPLICATION_STATUSES) {
      groups[status] = [];
    }
    for (const app of applications) {
      if (groups[app.status]) {
        groups[app.status].push(app);
      } else {
        groups.Applied.push(app);
      }
    }
    return groups;
  }, [applications]);

  function handleDragStart(e, applicationId) {
    setDraggedId(applicationId);
    e.dataTransfer.setData('text/plain', applicationId);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleDragOver(e, status) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverStatus !== status) {
      setDragOverStatus(status);
    }
  }

  function handleDrop(e, targetStatus) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedId;
    setDraggedId(null);
    setDragOverStatus(null);
    if (!id) return;

    const currentApp = applications.find((item) => item._id === id);
    if (!currentApp || currentApp.status === targetStatus) return;

    updateApplicationStatusQuick(id, targetStatus);
  }

  function handleDragEnd() {
    setDraggedId(null);
    setDragOverStatus(null);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
            Application Pipeline
          </h2>
          <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
            Drag and drop cards between stages or use the stage selector to update status.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddApplication}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#6658E8] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#5647D6] dark:bg-[#7B6EF6]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Application
        </button>
      </div>

      {loadingWorkspace ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {APPLICATION_STATUSES.map((status) => (
            <div
              key={status}
              className="rounded-lg border border-[#E8EAF0] bg-white p-3.5 dark:border-[#262A36] dark:bg-[#161922]"
            >
              <SkeletonBlock className="h-4 w-24" />
              <div className="mt-4 space-y-3">
                <SkeletonBlock className="h-24 w-full" />
                <SkeletonBlock className="h-24 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {APPLICATION_STATUSES.map((status) => {
            const items = groupedByStatus[status] || [];
            const style = STATUS_STYLES[status];
            const isDropTarget = dragOverStatus === status;

            return (
              <section
                key={status}
                aria-label={`${status} stage column`}
                onDragOver={(e) => handleDragOver(e, status)}
                onDragLeave={() => setDragOverStatus(null)}
                onDrop={(e) => handleDrop(e, status)}
                className={`flex min-h-[420px] flex-col rounded-lg border border-t-2 bg-[#FBFBFC] transition-colors dark:bg-[#13161E] ${
                  style.columnHeader
                } ${
                  isDropTarget
                    ? 'border-[#6658E8] bg-[#6658E8]/5 ring-2 ring-[#6658E8]/20 dark:border-[#7B6EF6] dark:bg-[#7B6EF6]/10'
                    : 'border-[#E8EAF0] dark:border-[#262A36]'
                }`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between border-b border-[#E8EAF0] px-3.5 py-3 dark:border-[#262A36]">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                    <h3 className="text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                      {status}
                    </h3>
                  </div>
                  <span className="tabular-nums rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-[#737987] ring-1 ring-[#E8EAF0] dark:bg-[#1C202B] dark:text-[#9CA3AF] dark:ring-[#262A36]">
                    {items.length}
                  </span>
                </div>

                {/* Cards */}
                <div className="flex-1 space-y-2.5 p-2.5">
                  {items.length === 0 ? (
                    <div className="flex h-28 items-center justify-center rounded-md border border-dashed border-[#E8EAF0] px-3 text-center text-[11px] text-[#737987] dark:border-[#262A36] dark:text-[#9CA3AF]">
                      Drop application here
                    </div>
                  ) : (
                    items.map((app) => (
                      <article
                        key={app._id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, app._id)}
                        onDragEnd={handleDragEnd}
                        className={`group cursor-grab rounded-md border border-[#E8EAF0] bg-white p-3 shadow-2xs transition-all hover:border-[#6658E8]/40 hover:shadow-xs active:cursor-grabbing dark:border-[#262A36] dark:bg-[#161922] dark:hover:border-[#7B6EF6]/50 ${
                          draggedId === app._id ? 'opacity-50' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <CompanyAvatar company={app.company} size="sm" />
                            <div className="min-w-0">
                              <h4 className="truncate text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                                {app.company}
                              </h4>
                              <p className="truncate text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                                {app.role}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => openEditApplication(app)}
                              aria-label={`Edit ${app.company}`}
                              className="rounded p-1 text-[#737987] opacity-70 transition-opacity hover:bg-[#F7F8FA] hover:text-[#171923] group-hover:opacity-100 dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-white"
                            >
                              <Pencil className="h-3 w-3" />
                            </button>
                            <GripVertical className="h-3.5 w-3.5 text-[#737987]/50" />
                          </div>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="h-3 w-3" />
                            {formatDate(app.appliedDate)}
                          </span>
                          {app.location && (
                            <span className="inline-flex items-center gap-1 truncate">
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span className="truncate">{app.location}</span>
                            </span>
                          )}
                        </div>

                        <div className="mt-2.5 border-t border-[#E8EAF0] pt-2 dark:border-[#262A36]">
                          <label className="sr-only" htmlFor={`stage-${app._id}`}>
                            Move {app.company} to stage
                          </label>
                          <select
                            id={`stage-${app._id}`}
                            value={app.status}
                            onChange={(e) =>
                              updateApplicationStatusQuick(app._id, e.target.value)
                            }
                            className="w-full rounded border border-[#E8EAF0] bg-[#F7F8FA] px-2 py-1 text-[11px] font-medium text-[#171923] focus:border-[#6658E8] focus:outline-none dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6]"
                          >
                            {APPLICATION_STATUSES.map((option) => (
                              <option key={option} value={option}>
                                Stage: {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
