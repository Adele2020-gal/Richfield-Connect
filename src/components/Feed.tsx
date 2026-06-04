import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import CreatePost from './CreatePost';
import Post from './Post';
import TaskDashboard from './TaskDashboard';
import { MessageSquare, CalendarRange, UserCheck, AlertOctagon, Info, GraduationCap } from 'lucide-react';

export default function Feed() {
  const { state } = useApp();
  const { user, posts } = state;

  // Toggle state to switch between Social Feed and Task Planning Dashboard
  const [activeTab, setActiveTab] = useState<'discussion' | 'tasks'>('tasks'); // Default is Tasks to prioritize the task management request

  // If no user is logged in, show registration prompt as forced by Section 5.5 / 5.6
  if (!user) {
    return (
      <div className="bg-transparent px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center animate-fade-in" id="feed-unregistered">
        <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center border border-rose-100">
          <AlertOctagon className="h-8 w-8" />
        </div>
        <div className="space-y-2 max-w-sm">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Registration Required</h1>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            To view active campus forums, post study suggestions, or schedule assignments in your dashboard, you must register a student profile first.
          </p>
        </div>
        <Link
          to="/signup"
          className="bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-150 transition-all font-bold text-sm px-6 py-3 rounded-xl shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <UserCheck className="h-4 w-4" />
          <span>Launch Student Registration</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-transparent px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-fade-in text-left" id="richfield-campus-feed">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Richfield Student Console
          </h1>
          <p className="text-sm text-slate-500 font-medium">
            Welcome back, <strong className="font-extrabold text-indigo-600">{user.fullName}</strong>. Manage your curriculum and socialize with your peers.
          </p>
        </div>

        {/* Dynamic Dual Tab Selector Toggle */}
        <div className="bg-slate-100/90 p-1.5 rounded-2xl flex space-x-1 border border-slate-200/80 shadow-xs w-full md:w-auto shrink-0 select-none">
          <button
            onClick={() => setActiveTab('tasks')}
            className={`flex-1 md:flex-none flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'tasks'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <CalendarRange className="h-4 w-4 shrink-0" />
            <span>STUDY SCHEDULES & TASKS</span>
          </button>
          
          <button
            onClick={() => setActiveTab('discussion')}
            className={`flex-1 md:flex-none flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'discussion'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" />
            <span>CAMPUS DISCUSSION BOARD</span>
          </button>
        </div>
      </div>

      {/* Render selected sub-section segment */}
      {activeTab === 'discussion' ? (
        
        // SOCIAL DISCUSSION FORUM FEED (Sections 5.6.1-4)
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Post composer panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <CreatePost />
            
            {/* Quick Community Guidelines Checkbox block */}
            <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 flex flex-col gap-2 text-xs text-indigo-900 leading-relaxed font-semibold">
              <div className="flex items-center space-x-2">
                <Info className="h-4 w-4 text-indigo-600 shrink-0" />
                <strong className="font-extrabold uppercase tracking-wide">Academic Honor System</strong>
              </div>
              <p className="text-indigo-950/80">
                Please adhere to the official Richfield Student Code of Conduct when commenting or posting files. Do not share completed assignment solutions.
              </p>
            </div>
          </div>

          {/* List of custom discussion posts */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4 text-slate-400" />
              <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Active Stream ({posts.length} discussions)</span>
            </div>

            <div className="space-y-4">
              {posts.map((post) => (
                <Post key={post.id} post={post} />
              ))}
            </div>
          </div>

        </div>
      ) : (
        // INTERACTIVE TASK DASHBOARD
        <TaskDashboard />
      )}

    </div>
  );
}
