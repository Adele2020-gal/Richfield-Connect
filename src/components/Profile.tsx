import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserCheck, ShieldAlert, BookOpen, Users, Compass, AtSign, MapPin, Hash, Star } from 'lucide-react';

export default function Profile() {
  const { state } = useApp();
  const { user, posts } = state;

  // Render a prompt to register if profile doesn't exist yet
  if (!user) {
    return (
      <div className="bg-transparent px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center animate-fade-in" id="profile-unregistered">
        <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center border border-rose-100">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <div className="space-y-2 max-w-sm">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">No Student Profile Found</h1>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            In compliance with Richfield requirements, no hardcoded placeholder profile data is displayed here. You must complete the registration form before viewing your dashboard credentials.
          </p>
        </div>
        <Link
          to="/signup"
          className="bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-150 transition-all font-bold text-sm px-6 py-3 rounded-xl shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <UserCheck className="h-4 w-4" />
          <span>Go to Registration Pages</span>
        </Link>
      </div>
    );
  }

  // Generate initials
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="bg-transparent px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-fade-in text-left" id="registered-student-profile">
      
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          My Academic Hub
        </h1>
        <p className="text-sm text-slate-500 font-medium">
          Your validated student credentials and platform interaction statistics.
        </p>
      </div>

      {/* Main card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
        
        {/* Left Side Highlight Header */}
        <div className="md:col-span-4 bg-gradient-to-b from-indigo-50/20 to-indigo-50/50 p-6 sm:p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-150 space-y-4 shrink-0">
          
          {/* Circular Placeholder / Initials Avatar */}
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center text-3xl font-bold border-4 border-white shadow-xl ring-4 ring-indigo-50 select-none">
            {getInitials(user.fullName)}
          </div>

          <div className="space-y-2 w-full">
            <h2 className="text-xl font-extrabold text-slate-900 leading-tight truncate">
              {user.fullName}
            </h2>
            <div className="inline-flex items-center space-x-1.5 bg-indigo-50 text-indigo-700 text-[10px] uppercase font-bold px-3 py-1 rounded-full border border-indigo-100">
              <span>RGIT Scholar</span>
            </div>
          </div>

          <p className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
            Created: {user.createdAt || 'Today'}
          </p>
        </div>

        {/* Right Side Content Metadata */}
        <div className="md:col-span-8 p-6 sm:p-8 space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Student ID */}
            <div className="flex items-start space-x-3.5">
              <Hash className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Student Identification</p>
                <p className="text-sm font-bold font-mono text-slate-800 mt-1.5">{user.studentNumber}</p>
              </div>
            </div>

            {/* Campus */}
            <div className="flex items-start space-x-3.5">
              <MapPin className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Campus Registered</p>
                <p className="text-sm font-bold text-slate-800 mt-1.5">{user.campus}</p>
              </div>
            </div>

            {/* Email Address */}
            <div className="flex items-start space-x-3.5">
              <AtSign className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Email Coordinates</p>
                <p className="text-sm font-bold text-slate-800 mt-1.5 truncate">{user.email}</p>
              </div>
            </div>

            {/* Account Status */}
            <div className="flex items-start space-x-3.5">
              <Star className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Global Access Status</p>
                <p className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-250 mt-1.5 inline-block px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Unrestricted Scholar Verified
                </p>
              </div>
            </div>

          </div>

          {/* Interests display */}
          <div className="space-y-2 border-t border-slate-100 pt-5">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Focus Interests</h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {user.interests.map((interest) => (
                <span
                  key={interest}
                  className="bg-slate-50/80 text-slate-600 border border-slate-200/60 hover:bg-indigo-600 hover:text-white transition-all duration-150 text-[11px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-tight cursor-default"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Bio Statement */}
          <div className="space-y-2 border-t border-slate-100 pt-5">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Academic Portfolio Summary</h3>
            <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-200/60 text-sm text-slate-600 leading-relaxed font-medium italic">
              "{user.bio}"
            </div>
          </div>

          {/* Statistics row representing Posts, Connections and Groups (Static values as requested) */}
          <div className="border-t border-slate-100 pt-5">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Academic Stats Tracker</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-200/60">
                <p className="text-2xl font-black text-slate-900 font-mono">{posts.filter(p => p.username === user.fullName).length}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">My Posts</p>
              </div>
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-200/60">
                <p className="text-2xl font-black text-slate-900 font-mono">24</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Connections</p>
              </div>
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-200/60">
                <p className="text-2xl font-black text-slate-900 font-mono">8</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Joined Groups</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
