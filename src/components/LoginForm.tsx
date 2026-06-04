import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Sparkles, User, FileKey2, AlertCircle, LogIn } from 'lucide-react';
import { UserProfile } from '../types';

export default function LoginForm() {
  const { loginUser } = useApp();
  const navigate = useNavigate();

  // Define form state
  const [formData, setFormData] = useState({
    identifier: '', // Can be either student number or email
    password: '',
  });

  // Track error messages
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Individual field validation
  const validateField = (name: string, value: string): string => {
    if (!value) {
      return `${name === 'identifier' ? 'Student Number or Email' : 'Password'} is required.`;
    }
    if (name === 'password' && value.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear field errors dynamically
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setError('');
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const err = validateField(name, value);
    setFieldErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields first
    const errors: Record<string, string> = {};
    let hasErr = false;

    Object.keys(formData).forEach((key) => {
      const val = formData[key as keyof typeof formData];
      const err = validateField(key, val);
      if (err) {
        errors[key] = err;
        hasErr = true;
      }
    });

    setFieldErrors(errors);

    if (hasErr) return;

    try {
      // Find user inside registered accounts registry
      const storedAccounts = localStorage.getItem('richfield_accounts');
      const accounts: UserProfile[] = storedAccounts ? JSON.parse(storedAccounts) : [];

      // Check credential matching
      const foundUser = accounts.find(
        (acc) =>
          (acc.studentNumber === formData.identifier.trim() ||
            acc.email.toLowerCase() === formData.identifier.trim().toLowerCase())
      );

      if (!foundUser) {
        setError('No registered student account was found with that Student Number or Email.');
        return;
      }

      // Password matching validation
      if (foundUser.password && foundUser.password !== formData.password) {
        setError('Incorrect password. Please verify your credentials and try again.');
        return;
      }

      // Success! Sign in
      loginUser(foundUser);
      navigate('/feed');
    } catch (err) {
      console.error(err);
      setError('An unexpected error occurred during sign-in. Please try again.');
    }
  };

  return (
    <div className="bg-transparent px-4 py-8 sm:px-6 lg:px-8 space-y-10 animate-fade-in text-left">
      
      {/* Brand Greeting header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-600">
            <ShieldCheck className="h-4.5 w-4.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest leading-none">Security Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Portal Authorization
          </h1>
          <p className="text-sm text-slate-500 font-medium">
            Sign in to access study forums, deadline trackers, and academic profiles.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sign In Credentials Card */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/85 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <LogIn className="h-5 w-5 text-indigo-600" />
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">Student Log-In</h3>
            </div>
            <span className="text-[9px] bg-emerald-50 text-emerald-700 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest flex items-center gap-1 border border-emerald-100">
              <Sparkles className="h-2.5 w-2.5 animate-pulse" />
              <span>Official Channel</span>
            </span>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-start space-x-3 text-rose-800 text-xs leading-relaxed font-semibold">
              <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-rose-950 font-bold uppercase tracking-wide text-[10px] mb-0.5">Authorization Error</p>
                <p className="text-rose-900/80">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Student ID / Email identifier form field */}
            <div className="space-y-1.5" id="login-identifier-wrapper">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-slate-400" />
                <span>Student ID or Email Address *</span>
              </label>
              <input
                type="text"
                name="identifier"
                value={formData.identifier}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="E.g., 202610488 or email@richfield.ac.za"
                className={`w-full px-3.5 py-3 border rounded-xl text-xs transition-all font-semibold outline-none ${
                  fieldErrors.identifier
                    ? 'border-rose-300 bg-rose-50/10 focus:ring-4 focus:ring-rose-100 focus:border-rose-500'
                    : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                }`}
              />
              {fieldErrors.identifier && (
                <p className="text-[11px] text-rose-600 font-semibold flex items-center gap-1.5 mt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{fieldErrors.identifier}</span>
                </p>
              )}
            </div>

            {/* Password input */}
            <div className="space-y-1.5" id="login-password-wrapper">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <FileKey2 className="h-3.5 w-3.5 text-slate-400" />
                <span>Password *</span>
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your security password"
                className={`w-full px-3.5 py-3 border rounded-xl text-xs transition-all font-semibold outline-none ${
                  fieldErrors.password
                    ? 'border-rose-300 bg-rose-50/10 focus:ring-4 focus:ring-rose-100 focus:border-rose-500'
                    : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                }`}
              />
              {fieldErrors.password && (
                <p className="text-[11px] text-rose-600 font-semibold flex items-center gap-1.5 mt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{fieldErrors.password}</span>
                </p>
              )}
            </div>

            {/* Submission triggers */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-97 duration-100 text-white font-bold text-xs py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-indigo-600/10"
            >
              <LogIn className="h-4 w-4" />
              <span>AUTHENTICATE AND LOG IN</span>
            </button>
          </form>

          {/* Prompt options */}
          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500 font-semibold flex flex-col sm:flex-row justify-between items-center gap-3">
            <span>Don't have an account registry yet?</span>
            <Link
              to="/signup"
              className="text-indigo-600 hover:text-indigo-700 hover:underline duration-150 transition-all font-bold"
            >
              Sign Up For Profile
            </Link>
          </div>
        </div>

        {/* Informational Guidance panel */}
        <div className="lg:col-span-6 bg-slate-100/60 border border-slate-200/80 p-6 sm:p-8 rounded-3xl space-y-6">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Connect Portal Information</h3>
          
          <div className="space-y-4 text-xs font-semibold text-slate-600 leading-relaxed">
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs shrink-0 font-bold">1</span>
              <div>
                <strong className="text-slate-800">Academic Integrity</strong>
                <p className="text-slate-500 font-medium mt-1">
                  Always protect your student credentials. Under no circumstances should passwords or assessment source materials be shared directly in discussion panels.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs shrink-0 font-bold">2</span>
              <div>
                <strong className="text-slate-800">Session Security</strong>
                <p className="text-slate-500 font-medium mt-1">
                  When accessing Richfield Connect on shared laboratory terminals, verify that your session displays logged-out state before leaving the desk to safeguard assignment submissions.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs shrink-0 font-bold">3</span>
              <div>
                <strong className="text-slate-800">Administrator Notice</strong>
                <p className="text-slate-500 font-medium mt-1">
                  Forgotten student credentials must be verified by academic services. Use the supports link under the Institutional Contact section in the footer for active assistance.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
