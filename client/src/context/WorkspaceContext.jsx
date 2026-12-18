import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createApplication,
  deleteApplication,
  fetchApplications,
  updateApplication,
} from '../api/applicationApi';
import { fetchInterviews } from '../api/interviewApi';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const EMPTY_APP_STATS = {
  total: 0,
  Applied: 0,
  Shortlisted: 0,
  Interview: 0,
  Selected: 0,
  Rejected: 0,
};

const EMPTY_INTERVIEW_STATS = {
  total: 0,
  Upcoming: 0,
  Completed: 0,
};

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [applications, setApplications] = useState([]);
  const [appStats, setAppStats] = useState(EMPTY_APP_STATS);
  const [interviews, setInterviews] = useState([]);
  const [interviewStats, setInterviewStats] = useState(EMPTY_INTERVIEW_STATS);
  const [loadingWorkspace, setLoadingWorkspace] = useState(true);
  const [workspaceError, setWorkspaceError] = useState('');

  // Global Application Modal & Delete Confirmation State
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [savingApplication, setSavingApplication] = useState(false);
  const [appModalError, setAppModalError] = useState('');

  const [deletingApplication, setDeletingApplication] = useState(null);
  const [deletingLoading, setDeletingLoading] = useState(false);

  const refreshApplications = useCallback(async () => {
    const data = await fetchApplications();
    setApplications(data.applications || []);
    setAppStats(data.stats || EMPTY_APP_STATS);
    return data;
  }, []);

  const refreshInterviews = useCallback(async () => {
    const data = await fetchInterviews();
    setInterviews(data.interviews || []);
    setInterviewStats(data.stats || EMPTY_INTERVIEW_STATS);
    return data;
  }, []);

  const refreshAll = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingWorkspace(true);
    setWorkspaceError('');
    try {
      await Promise.all([refreshApplications(), refreshInterviews()]);
    } catch (err) {
      setWorkspaceError(
        err.response?.data?.message || 'Unable to load workspace data. Please try again.'
      );
    } finally {
      setLoadingWorkspace(false);
    }
  }, [isAuthenticated, refreshApplications, refreshInterviews]);

  useEffect(() => {
    if (isAuthenticated) {
      refreshAll();
    } else {
      setApplications([]);
      setAppStats(EMPTY_APP_STATS);
      setInterviews([]);
      setInterviewStats(EMPTY_INTERVIEW_STATS);
    }
  }, [isAuthenticated, refreshAll]);

  const openAddApplication = useCallback(() => {
    setEditingApplication(null);
    setAppModalError('');
    setAppModalOpen(true);
  }, []);

  const openEditApplication = useCallback((app) => {
    setEditingApplication(app);
    setAppModalError('');
    setAppModalOpen(true);
  }, []);

  const closeApplicationModal = useCallback(() => {
    if (!savingApplication) {
      setAppModalOpen(false);
      setEditingApplication(null);
      setAppModalError('');
    }
  }, [savingApplication]);

  const submitApplication = useCallback(
    async (payload) => {
      setSavingApplication(true);
      setAppModalError('');
      try {
        if (editingApplication) {
          await updateApplication(editingApplication._id, payload);
          toast.success('Application updated successfully.');
        } else {
          await createApplication(payload);
          toast.success('Application added to your pipeline.');
        }
        setAppModalOpen(false);
        setEditingApplication(null);
        await refreshApplications();
      } catch (err) {
        const message =
          err.response?.data?.message || 'Failed to save application. Please try again.';
        setAppModalError(message);
        toast.error(message);
      } finally {
        setSavingApplication(false);
      }
    },
    [editingApplication, refreshApplications, toast]
  );

  const updateApplicationStatusQuick = useCallback(
    async (applicationId, nextStatus) => {
      const previous = applications;
      setApplications((prev) =>
        prev.map((item) =>
          item._id === applicationId ? { ...item, status: nextStatus } : item
        )
      );
      try {
        await updateApplication(applicationId, { status: nextStatus });
        await refreshApplications();
        toast.success(`Moved application to ${nextStatus}.`);
      } catch (err) {
        setApplications(previous);
        toast.error(err.response?.data?.message || 'Could not update application status.');
      }
    },
    [applications, refreshApplications, toast]
  );

  const confirmDeleteApplication = useCallback(async () => {
    if (!deletingApplication) return;
    setDeletingLoading(true);
    try {
      await deleteApplication(deletingApplication._id);
      setDeletingApplication(null);
      toast.success('Application deleted.');
      await refreshApplications();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete application.');
    } finally {
      setDeletingLoading(false);
    }
  }, [deletingApplication, refreshApplications, toast]);

  return (
    <WorkspaceContext.Provider
      value={{
        applications,
        appStats,
        interviews,
        interviewStats,
        loadingWorkspace,
        workspaceError,
        refreshAll,
        refreshApplications,
        refreshInterviews,
        openAddApplication,
        openEditApplication,
        requestDeleteApplication: setDeletingApplication,
        updateApplicationStatusQuick,
        // Modal bindings
        appModalOpen,
        editingApplication,
        savingApplication,
        appModalError,
        closeApplicationModal,
        submitApplication,
        deletingApplication,
        deletingLoading,
        cancelDeleteApplication: () => !deletingLoading && setDeletingApplication(null),
        confirmDeleteApplication,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used inside a WorkspaceProvider');
  }
  return context;
}
