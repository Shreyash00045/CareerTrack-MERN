import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, CheckCircle2, Eye, EyeOff, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Spinner from '../components/common/Spinner';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/overview" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      navigate('/overview', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to create account. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-md border border-[#E8EAF0] bg-white px-3.5 py-2 text-sm text-[#171923] placeholder-[#737987]/70 focus:border-[#6658E8] focus:outline-none focus:ring-2 focus:ring-[#6658E8]/15 dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6] dark:focus:border-[#7B6EF6]';

  return (
    <div className="relative flex min-h-screen bg-[#F7F8FA] text-[#171923] dark:bg-[#0F1117] dark:text-[#F3F4F6]">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        className="absolute top-4 right-4 z-10 rounded-md border border-[#E8EAF0] bg-white p-2 text-[#737987] hover:text-[#171923] dark:border-[#262A36] dark:bg-[#161922] dark:text-[#9CA3AF] dark:hover:text-white"
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      {/* Left Panel */}
      <div className="hidden w-1/2 flex-col justify-between border-r border-[#E8EAF0] bg-white p-12 lg:flex dark:border-[#262A36] dark:bg-[#161922]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#6658E8] text-white dark:bg-[#7B6EF6]">
            <BriefcaseBusiness className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold tracking-tight">CareerTrack</span>
        </div>

        <div className="max-w-md space-y-5">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight">
            Build momentum across every hiring cycle.
          </h1>
          <p className="text-sm leading-relaxed text-[#737987] dark:text-[#9CA3AF]">
            Create your private CareerTrack workspace to manage applications, interview rounds,
            compensation details, and progress insights.
          </p>
          <ul className="space-y-3 pt-2 text-xs font-medium text-[#171923] dark:text-[#F3F4F6]">
            {[
              'Track applications from Applied through Selected',
              'Drag-and-drop Kanban pipeline & detailed table view',
              'JWT-protected workspace scoped strictly to your account',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6658E8] dark:text-[#7B6EF6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
          CareerTrack — Job Application Management System
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-12">
        <div className="w-full max-w-md rounded-lg border border-[#E8EAF0] bg-white p-8 shadow-xs dark:border-[#262A36] dark:bg-[#161922]">
          <div className="mb-6 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#6658E8] text-white dark:bg-[#7B6EF6]">
              <BriefcaseBusiness className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold">CareerTrack</span>
          </div>

          <h2 className="text-xl font-semibold tracking-tight">Create your account</h2>
          <p className="mt-1 text-xs text-[#737987] dark:text-[#9CA3AF]">
            Get started organizing your job search in seconds.
          </p>

          {error && (
            <div className="mt-5 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="register-name" className="block text-xs font-medium">
                Full name
              </label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Shreyash Mane"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="register-email" className="block text-xs font-medium">
                Email address
              </label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="register-password" className="block text-xs font-medium">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-md border border-[#E8EAF0] bg-white py-2 pr-10 pl-3.5 text-sm text-[#171923] placeholder-[#737987]/70 focus:border-[#6658E8] focus:outline-none focus:ring-2 focus:ring-[#6658E8]/15 dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6] dark:focus:border-[#7B6EF6]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#737987] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="register-confirm-password" className="block text-xs font-medium">
                Confirm password
              </label>
              <input
                id="register-confirm-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#6658E8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5647D6] disabled:opacity-60 dark:bg-[#7B6EF6] dark:hover:bg-[#6A5CE6]"
            >
              {submitting && <Spinner size="sm" className="border-white/30 border-t-white" />}
              Create account
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#737987] dark:text-[#9CA3AF]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-[#6658E8] hover:underline dark:text-[#A59CF9]"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
