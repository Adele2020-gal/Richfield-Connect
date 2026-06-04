import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProfilePreview from './ProfilePreview';
import { ShieldCheck, Sparkles, User, FileKey2, AlertCircle } from 'lucide-react';

export default function SignUpForm() {
  const { registerUser } = useApp();
  const navigate = useNavigate();

  // Define form state
  const [formData, setFormData] = useState({
    fullName: '',
    studentNumber: '',
    campus: '',
    email: '',
    password: '',
    confirmPassword: '',
    interests: [] as string[],
    bio: '',
    terms: false,
  });

  // Track error messages
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Interest list
  const availableInterests = [
    'Programming',
    'Design',
    'Data Science',
    'Networking',
    'Cybersecurity',
    'AI & Automation'
  ];

  // Campuses list
  const campuses = [
    'Johannesburg Main',
    'Pretoria Campus',
    'Durban Central',
    'Cape Town Waterfront',
  ];

  // Core validation logic for single fields
  const validateField = (field: string, value: any): string => {
    switch (field) {
      case 'fullName':
        if (!value || String(value).trim() === '') {
          return 'Full Name is required and must not be empty.';
        }
        return '';

      case 'studentNumber':
        if (!value) {
          return 'Student Number is required.';
        }
        if (!/^\d+$/.test(value)) {
          return 'Student Number must contain only numeric characters.';
        }
        if (value.length < 6) {
          return 'Student Number must be at least 6 digits long.';
        }
        return '';

      case 'campus':
        if (!value || value === '') {
          return 'Please select a campus from the dropdown.';
        }
        return '';

      case 'email':
        if (!value) {
          return 'Email address is required.';
        }
        // Requirement: must contain the @ symbol and a valid domain (e.g., .com, .ac.za)
        if (!value.includes('@')) {
          return 'Email must contain the "@" symbol.';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(value)) {
          return 'Email must contain a valid domain (e.g., .com, .ac.za).';
        }
        return '';

      case 'password':
        if (!value) {
          return 'Password is required.';
        }
        if (value.length < 8) {
          return 'Password must be at least 8 characters in length.';
        }
        return '';

      case 'confirmPassword':
        if (!value) {
          return 'Please confirm your password.';
        }
        if (value !== formData.password) {
          return 'Passwords do not match.';
        }
        return '';

      case 'interests':
        if (!value || (value as string[]).length === 0) {
          return 'At least one interest checkbox must be checked.';
        }
        return '';

      case 'bio':
        if (!value) {
          return 'A short student bio is required.';
        }
        if (String(value).trim().length < 20) {
          return `Short Bio must contain at least 20 characters (Currently ${String(value).trim().length}).`;
        }
        return '';

      case 'terms':
        if (!value) {
          return 'You must accept the terms and conditions before registering.';
        }
        return '';

      default:
        return '';
    }
  };

  // Handles text, dropdown, and checkbox updates
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      if (name === 'terms') {
        const checked = target.checked;
        setFormData((prev) => ({ ...prev, terms: checked }));
        // Validate instantly
        const err = validateField('terms', checked);
        setErrors((prev) => ({ ...prev, terms: err }));
      } else if (name === 'interests') {
        const checked = target.checked;
        const interestVal = target.value;
        setFormData((prev) => {
          const updatedInterests = checked
            ? [...prev.interests, interestVal]
            : prev.interests.filter((i) => i !== interestVal);
          
          // Validate instantly inside callback
          const err = validateField('interests', updatedInterests);
          setErrors((prevErrs) => ({ ...prevErrs, interests: err }));
          
          return { ...prev, interests: updatedInterests };
        });
      }
    } else {
      setFormData((prev) => {
        const updated = { ...prev, [name]: value };
        
        // Dynamic Instant validation feedback as user types, to clear errors immediately
        const currentError = errors[name];
        if (currentError) {
          const newErr = validateField(name, value);
          setErrors((prevErrs) => ({ ...prevErrs, [name]: newErr }));
        }

        // Special dynamic sync of password match check if we type in confirmPassword
        if (name === 'password' && errors['confirmPassword']) {
          const matchErr = value === prev.confirmPassword ? '' : 'Passwords do not match.';
          setErrors((prevErrs) => ({ ...prevErrs, confirmPassword: matchErr }));
        }
        if (name === 'confirmPassword') {
          const matchErr = value === prev.password ? '' : 'Passwords do not match.';
          setErrors((prevErrs) => ({ ...prevErrs, confirmPassword: matchErr }));
        }

        return updated;
      });
    }
  };

  // Standard Blur Event Validator (Fires programmatically tab out)
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    let val: any = formData[name as keyof typeof formData];
    
    const err = validateField(name, val);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  // Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger full schema validation
    const submissionErrors: Record<string, string> = {};
    let hasFailed = false;

    Object.keys(formData).forEach((key) => {
      const val = formData[key as keyof typeof formData];
      const err = validateField(key, val);
      if (err) {
        submissionErrors[key] = err;
        hasFailed = true;
      }
    });

    setErrors(submissionErrors);

    if (hasFailed) {
      // Scroll to top of form to highlight errors
      const firstErrorElement = document.querySelector('.text-red-500');
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Success! Prepare user profile structure
    const registeredProfile = {
      fullName: formData.fullName.trim(),
      studentNumber: formData.studentNumber.trim(),
      campus: formData.campus,
      email: formData.email.trim(),
      password: formData.password,
      interests: formData.interests,
      bio: formData.bio.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    // Save profile dynamically in context + localStorage
    registerUser(registeredProfile);

    // Route to /profile using programmatic navigate
    navigate('/profile');
  };

  return (
    <div className="bg-transparent px-4 py-8 sm:px-6 lg:px-8 space-y-10 animate-fade-in text-left">
      
      {/* View Title */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Student Profile Setup
        </h1>
        <p className="text-sm text-slate-500 font-medium">
          Set up your official Richfield academic card online. Watch updates reflect dynamically in the companion preview template.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Controlled Form Header & Fields */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center space-x-2.5 text-indigo-600 border-b border-slate-100 pb-4">
            <User className="h-5 w-5 shrink-0" />
            <h2 className="font-extrabold text-lg text-slate-900 tracking-tight">REGISTRATION CREDENTIALS</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" id="signup-form">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Full Name <span className="text-red-500 font-bold">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="E.g. Lethabo Khumalo"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none ${
                  errors.fullName
                     ? 'border-red-400 bg-red-50/20 focus:ring-4 focus:ring-red-100'
                     : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                }`}
              />
              {errors.fullName && (
                <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* Student Number & Campus */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Student Number */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Student Number <span className="text-red-500 font-bold">*</span>
                </label>
                <input
                  type="text"
                  name="studentNumber"
                  value={formData.studentNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="E.g. 524956"
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none ${
                    errors.studentNumber
                      ? 'border-red-400 bg-red-50/20 focus:ring-4 focus:ring-red-100'
                      : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                  }`}
                />
                {errors.studentNumber && (
                  <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.studentNumber}</span>
                  </p>
                )}
              </div>

              {/* Campus Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Campus Location <span className="text-red-500 font-bold">*</span>
                </label>
                <select
                  name="campus"
                  value={formData.campus}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none ${
                    errors.campus
                      ? 'border-red-300 bg-red-50/20 focus:ring-4 focus:ring-red-100'
                      : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                  }`}
                >
                  <option value="">-- Choose Campus --</option>
                  {campuses.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.campus && (
                  <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.campus}</span>
                  </p>
                )}
              </div>

            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Email Address <span className="text-red-500 font-bold">*</span>
              </label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="student@richfield.ac.za"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none ${
                  errors.email
                    ? 'border-red-400 bg-red-50/20 focus:ring-4 focus:ring-red-100'
                    : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                }`}
              />
              {errors.email && (
                <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Password */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Password <span className="text-red-500 font-bold">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Min 8 characters"
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none ${
                    errors.password
                      ? 'border-red-400 bg-red-50/20 focus:ring-4 focus:ring-red-100'
                      : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                  }`}
                />
                {errors.password && (
                  <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.password}</span>
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Confirm Password <span className="text-red-500 font-bold">*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Re-enter password"
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none ${
                    errors.confirmPassword
                      ? 'border-red-400 bg-red-50/20 focus:ring-4 focus:ring-red-100'
                      : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.confirmPassword}</span>
                  </p>
                )}
              </div>

            </div>

            {/* Interests Checklist (Minimum 5 options) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Specialized Interests <span className="text-red-500 font-bold">* (Select at least one)</span>
              </label>
              
              <div className="grid grid-cols-2 gap-2.5 pt-1.5">
                {availableInterests.map((interest) => (
                  <label
                    key={interest}
                    className={`flex items-center space-x-3 p-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                      formData.interests.includes(interest)
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-750'
                        : 'bg-slate-50/50 border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="interests"
                      value={interest}
                      checked={formData.interests.includes(interest)}
                      onChange={handleChange}
                      className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4 shrink-0"
                    />
                    <span>{interest}</span>
                  </label>
                ))}
              </div>
              {errors.interests && (
                <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.interests}</span>
                </p>
              )}
            </div>

            {/* Short Bio (Minimum 20 characters) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Short Bio Statement <span className="text-red-500 font-bold">* (Min 20 characters)</span>
              </label>
              <textarea
                name="bio"
                rows={3}
                value={formData.bio}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="A high-level description of your academic purpose, modules, and career goals..."
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none ${
                  errors.bio
                    ? 'border-red-400 bg-red-50/20 focus:ring-4 focus:ring-red-100'
                    : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100/50'
                }`}
              />
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold mt-0.5 uppercase tracking-wider">
                <span>Provide basic history of qualifications.</span>
                <span className={formData.bio.trim().length >= 20 ? 'text-emerald-600 font-extrabold' : 'text-slate-400'}>
                  Characters: {formData.bio.trim().length}/20
                </span>
              </div>
              {errors.bio && (
                <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.bio}</span>
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-1">
              <label className="flex items-start space-x-3 text-xs text-slate-500 font-medium cursor-pointer p-1">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4 shrink-0 mt-0.5"
                />
                <span className="leading-tight">
                  I hereby declare that this assignment is my own work and complies with Richfield’s institutional policies on academic integrity and plagiarism code. <span className="text-red-500 font-bold">*</span>
                </span>
              </label>
              {errors.terms && (
                <p className="text-xs text-red-500 font-semibold flex items-center gap-1.5 animate-pulse mt-1 ml-7">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.terms}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white hover:bg-indigo-700 active:scale-97 duration-150 transition-all font-bold text-sm px-6 py-3.5 rounded-xl shadow-xs flex items-center justify-center space-x-2 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>REGISTER & PERSIST PROFILE</span>
              </button>
            </div>

            {/* Redirection to Login */}
            <div className="pt-4 border-t border-slate-100/80 text-center text-xs text-slate-500 font-semibold flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Already registered a profile?</span>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-indigo-600 hover:text-indigo-700 hover:underline font-bold bg-transparent border-none cursor-pointer"
              >
                Sign In Instead
              </button>
            </div>

          </form>
        </div>

        {/* Right Side: Live preview wrapper panel */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 gap-4 space-y-4">
          <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
            <p className="text-xs text-indigo-900 leading-relaxed font-semibold">
              <strong>Interactive Props Sync:</strong> This preview matches state dynamically in real-time as you enter inputs. Direct DOM manipulation is completely bypassed in favor of React’s reactive state channel.
            </p>
          </div>
          <ProfilePreview formData={formData} />
        </div>

      </div>

    </div>
  );
}
