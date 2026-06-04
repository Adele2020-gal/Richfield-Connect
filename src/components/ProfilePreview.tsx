import React from 'react';
import { UserProfile } from '../types';
import { GraduationCap, MapPin, ListChecks, Award, Eye } from 'lucide-react';

interface ProfilePreviewProps {
  formData: {
    fullName: string;
    studentNumber: string;
    campus: string;
    email: string;
    interests: string[];
    bio: string;
  };
}

export default function ProfilePreview({ formData }: ProfilePreviewProps) {
  // Compute initials
  const getInitials = (name: string) => {
    if (!name) return 'R';
    return name
      .trim()
      .split(/\s+/)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const { fullName, studentNumber, campus, email, interests, bio } = formData;

  return (
    <div className="bg-white rounded-3xl border-2 border-dashed border-slate-300 p-6 shadow-sm relative overflow-hidden flex flex-col justify-between h-full space-y-6 animate-fade-in" id="student-profile-preview">
      
      {/* Live Badge Watermark */}
      <div className="absolute top-3 right-3 flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-[10px] font-bold border border-emerald-200 animate-pulse uppercase tracking-wider">
        <Eye className="h-3 w-3 shrink-0" />
        <span>Live Card Preview</span>
      </div>

      {/* Card Header */}
      <div className="space-y-4 text-left">
        <div>
          <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">Richfield Connected ID</span>
          <h3 className="text-xl font-extrabold text-slate-950 flex items-center gap-1.5">
            <GraduationCap className="h-5 w-5 text-indigo-600" />
            <span>STUDENT PORTFOLIO</span>
          </h3>
        </div>

        {/* Card Main Body */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 pt-3 border-t border-slate-100">
          
          {/* Avatar Area */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center text-xl font-bold border-2 border-white shadow-sm ring-4 ring-indigo-50 flex-shrink-0 select-none">
            {getInitials(fullName)}
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider leading-none">Student Name</p>
              <h4 className="text-base font-extrabold text-slate-900 truncate mt-1 leading-tight">
                {fullName || 'E.g. Lethabo Khumalo'}
              </h4>
            </div>

            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider leading-none">Student Number</p>
              <p className="text-xs font-mono font-bold text-indigo-700 mt-0.5">
                {studentNumber || '342898 (Not Specified)'}
              </p>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-1 text-xs text-slate-500 font-medium">
              <MapPin className="h-3 w-3 text-indigo-500" />
              <span>Campus: {campus || 'Select options...'}</span>
            </div>
          </div>
        </div>

        {/* Interests Badges */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Selected Focus Interests</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {interests.length > 0 ? (
              interests.map((interest) => (
                <span
                  key={interest}
                  className="bg-indigo-50 text-indigo-700 border border-indigo-100/60 text-[10px] font-bold px-2.5 py-1 rounded-lg transition-all uppercase tracking-tight duration-200"
                >
                  {interest}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">No interests selected...</span>
            )}
          </div>
        </div>

        {/* Bio Body */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Student Bio Statement</p>
          <div className="bg-slate-50/50 rounded-2xl p-3 border border-slate-200/60 text-xs text-slate-600 leading-relaxed min-h-[85px] max-h-32 overflow-y-auto italic font-medium">
            {bio || 'Write at least 20 characters in the short bio box to render your institutional bio profile statement...'}
          </div>
        </div>
      </div>

      {/* Card Footer design */}
      <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-[10px] text-slate-400 font-medium">
        <span className="font-bold tracking-wider font-mono text-[9px]">RGIT STATUS: ACTIVE</span>
        <div className="bg-indigo-600 text-white rounded-lg px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-wider shadow-sm shadow-indigo-600/10">
          Richfield Connect
        </div>
      </div>

    </div>
  );
}
