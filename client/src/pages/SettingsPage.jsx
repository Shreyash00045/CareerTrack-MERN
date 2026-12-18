import { useState } from 'react';
import { Lock, LogOut, Moon, Sun, User } from 'lucide-react';
import { changeUserPassword, updateUserProfile } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import Spinner from '../components/common/Spinner';
import { formatDate, getInitials } from '../utils/formatters';

export default function SettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  async function handleProfileSubmit(e) {
    e.preventDefault();
    if (name.trim().length < 2) {
      toast.error('Name must be at least 2 characters.');
      return;
    }

    setSavingProfile(true);
    try {
      const updated = await updateUserProfile({ name: name.trim() });
      updateUser(updated);
      toast.success('Profile updated successfully.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to update profile.');
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPasswordError('');

    if (!currentPassword) {
      setPasswordError('Current password is required.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setSavingPassword(true);
    try {
      await changeUserPassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Password changed successfully.');
    } catch (err) {
      const msg = err.response?.data?.message || 'Unable to change password.';
      setPasswordError(msg);
      toast.error(msg);
    } finally {
      setSavingPassword(false);
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-md border border-[#E8EAF0] bg-white px-3 py-2 text-sm text-[#171923] placeholder-[#737987]/70 transition-colors focus:border-[#6658E8] focus:outline-none focus:ring-2 focus:ring-[#6658E8]/15 dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6] dark:focus:border-[#7B6EF6]';

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
          Profile & Settings
        </h2>
        <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
          Manage your account information, theme preference, and password.
        </p>
      </div>

      {/* Profile Details */}
      <section className="rounded-lg border border-[#E8EAF0] bg-white p-6 dark:border-[#262A36] dark:bg-[#161922]">
        <div className="flex flex-wrap items-center gap-4 border-b border-[#E8EAF0] pb-5 dark:border-[#262A36]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6658E8]/15 text-sm font-semibold text-[#6658E8] dark:bg-[#7B6EF6]/20 dark:text-[#A59CF9]">
            {getInitials(user?.name, 'U')}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
              {user?.name}
            </h3>
            <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
              {user?.email} · Member since {formatDate(user?.createdAt)}
            </p>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} className="mt-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#737987] dark:text-[#9CA3AF]">
            <User className="h-3.5 w-3.5" />
            Account Details
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-name"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Full Name
              </label>
              <input
                id="settings-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="settings-email"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Email Address
              </label>
              <input
                id="settings-email"
                type="email"
                disabled
                value={user?.email || ''}
                className={`${inputClass} cursor-not-allowed bg-[#F7F8FA] text-[#737987] dark:bg-[#1C202B] dark:text-[#9CA3AF]`}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 rounded-md bg-[#6658E8] px-4 py-2 text-xs font-medium text-white hover:bg-[#5647D6] disabled:opacity-60 dark:bg-[#7B6EF6]"
            >
              {savingProfile && <Spinner size="sm" className="border-white/30 border-t-white" />}
              Save Profile
            </button>
          </div>
        </form>
      </section>

      {/* Theme Appearance */}
      <section className="rounded-lg border border-[#E8EAF0] bg-white p-6 dark:border-[#262A36] dark:bg-[#161922]">
        <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">Appearance</h3>
        <p className="mt-0.5 text-xs text-[#737987] dark:text-[#9CA3AF]">
          Choose how CareerTrack looks across your workspace. Preference is saved automatically.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
              theme === 'light'
                ? 'border-[#6658E8] bg-[#6658E8]/5 ring-2 ring-[#6658E8]/15'
                : 'border-[#E8EAF0] hover:bg-[#F7F8FA] dark:border-[#262A36] dark:hover:bg-[#1C202B]'
            }`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E8EAF0] bg-[#F7F8FA] text-[#171923]">
              <Sun className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                Light Mode
              </p>
              <p className="text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                Clean daylight canvas (#F7F8FA)
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
              theme === 'dark'
                ? 'border-[#7B6EF6] bg-[#7B6EF6]/10 ring-2 ring-[#7B6EF6]/20'
                : 'border-[#E8EAF0] hover:bg-[#F7F8FA] dark:border-[#262A36] dark:hover:bg-[#1C202B]'
            }`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#262A36] bg-[#0F1117] text-[#F3F4F6]">
              <Moon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                Dark Mode
              </p>
              <p className="text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                Low-glare charcoal surface (#0F1117)
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Change Password */}
      <section className="rounded-lg border border-[#E8EAF0] bg-white p-6 dark:border-[#262A36] dark:bg-[#161922]">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#737987] dark:text-[#9CA3AF]">
          <Lock className="h-3.5 w-3.5" />
          Security & Password
        </div>

        <form onSubmit={handlePasswordSubmit} className="mt-4 space-y-4">
          {passwordError && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
              {passwordError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="current-password"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Current Password
              </label>
              <input
                id="current-password"
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                New Password
              </label>
              <input
                id="new-password"
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 6 characters"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="confirm-new-password"
                className="block text-xs font-medium text-[#171923] dark:text-[#F3F4F6]"
              >
                Confirm New Password
              </label>
              <input
                id="confirm-new-password"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingPassword}
              className="inline-flex items-center gap-2 rounded-md border border-[#E8EAF0] bg-white px-4 py-2 text-xs font-medium text-[#171923] hover:bg-[#F7F8FA] disabled:opacity-60 dark:border-[#262A36] dark:bg-[#1C202B] dark:text-[#F3F4F6] dark:hover:bg-[#262A36]"
            >
              {savingPassword && <Spinner size="sm" />}
              Update Password
            </button>
          </div>
        </form>
      </section>

      {/* Sign Out */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E8EAF0] bg-white p-6 dark:border-[#262A36] dark:bg-[#161922]">
        <div>
          <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">Sign out</h3>
          <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
            End your active session on this browser.
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50/50 px-4 py-2 text-xs font-medium text-red-700 hover:bg-red-100/70 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </section>
    </div>
  );
}
