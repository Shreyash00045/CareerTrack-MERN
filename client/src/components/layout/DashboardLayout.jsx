import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import ApplicationModal from '../dashboard/ApplicationModal';
import DeleteConfirmModal from '../dashboard/DeleteConfirmModal';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const {
    appStats,
    interviews,
    interviewStats,
    openAddApplication,
    appModalOpen,
    editingApplication,
    savingApplication,
    appModalError,
    closeApplicationModal,
    submitApplication,
    deletingApplication,
    deletingLoading,
    cancelDeleteApplication,
    confirmDeleteApplication,
  } = useWorkspace();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F7F8FA] text-[#171923] dark:bg-[#0F1117] dark:text-[#F3F4F6]">
      <Sidebar
        user={user}
        appStats={appStats}
        interviewStats={interviewStats}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={logout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          user={user}
          interviews={interviews}
          onOpenSidebar={() => setMobileOpen(true)}
          onAddApplication={openAddApplication}
          onLogout={logout}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      <ApplicationModal
        isOpen={appModalOpen}
        initialData={editingApplication}
        onClose={closeApplicationModal}
        onSubmit={submitApplication}
        submitting={savingApplication}
        serverError={appModalError}
      />

      <DeleteConfirmModal
        application={deletingApplication}
        onClose={cancelDeleteApplication}
        onConfirm={confirmDeleteApplication}
        deleting={deletingLoading}
      />
    </div>
  );
}
