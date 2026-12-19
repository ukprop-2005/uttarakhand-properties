import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../api/client';
import { Logo } from '../../components/common/Logo';
import { SEO } from '../../components/common/SEO';

export const AdminLoginPage = () => {
  const { admin, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (admin) {
    return <Navigate to={destination} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await login(email, password);
      showToast('Welcome back to the Admin Dashboard.', 'success');
      navigate(destination, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Admin Login" />
      <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md rounded-sm border border-gold-500/30 bg-white p-8 shadow-2xl sm:p-10"
        >
          <div className="flex flex-col items-center text-center">
            <Logo size="md" to="/" />
            <div className="mt-6 inline-flex items-center gap-1.5 rounded-sm bg-navy-900/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-navy-800">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-600" />
              Protected Admin Access
            </div>
            <h1 className="mt-3 font-serif text-3xl font-bold text-navy-900">Sign In</h1>
            <p className="mt-1.5 text-sm text-slateink">
              Manage property listings, owner submissions and enquiries.
            </p>
          </div>

          {error && (
            <div className="mt-5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="label-lux">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@uttarakhandproperties.in"
                className="input-lux"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="label-lux">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPw ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password"
                  className="input-lux pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-900"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-gold w-full justify-center py-3 text-sm uppercase tracking-wider"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? 'Authenticating…' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-5 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slateink hover:text-navy-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Public Website
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
};
