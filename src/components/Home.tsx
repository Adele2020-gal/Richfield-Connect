import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Users, BookOpen, UserCircle, ArrowRight, Star, GraduationCap, Calendar, Compass } from 'lucide-react';

export default function Home() {
  const { state } = useApp();

  return (
    <div className="bg-transparent px-4 py-8 sm:px-6 lg:px-8 space-y-12 animate-fade-in" id="richfield-home-view">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white rounded-3xl text-slate-800 py-16 px-8 sm:px-12 shadow-sm border border-slate-250/50 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Subtle decorative background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-500/5 rounded-full blur-3xl -ml-40 -mb-40 pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-2xl text-left">
          {/* Logo Badge */}
          <div className="inline-flex items-center space-x-2 bg-indigo-50/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider text-indigo-700 uppercase border border-indigo-100/50">
            <GraduationCap className="h-4 w-4 text-indigo-600" />
            <span>Official Student Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight text-slate-900">
            RICHFIELD CONNECT
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed">
            Bridging Academic Excellence, Dynamic Collaboration, and Professional Growth across all campuses.
          </p>
          <p className="text-sm text-slate-500 leading-relaxed max-w-lg font-normal">
            An exclusive student workspace built around our key institutional pillars: professionalism, academic integrity, and peer-to-peer inspiration. Engage in academic discourse and manage your studies effortlessly.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            {state.user ? (
              <Link
                to="/feed"
                className="bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-150 rounded-xl px-6 py-3 text-sm font-bold shadow-sm transition-all flex items-center space-x-2"
              >
                <span>Enter Dashboard & Tasks</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link
                to="/signup"
                className="bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-150 rounded-xl px-6 py-3 text-sm font-bold shadow-sm transition-all flex items-center space-x-2"
              >
                <span>Register / Profile Setup</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              to="/about"
              className="bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-xl px-6 py-3 text-sm font-semibold border border-slate-200 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Hero Illustration / Styled Logo Placeholder */}
        <div className="relative z-10 flex-shrink-0 animate-pulse-slow">
          <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-br from-indigo-50/50 to-slate-50 border border-slate-200 flex flex-col justify-center items-center shadow-xs p-6 relative">
            <GraduationCap className="h-16 w-16 text-indigo-600 mb-2" />
            <span className="font-extrabold text-2xl tracking-widest text-center text-slate-900">R - CONNECT</span>
            <span className="text-[10px] text-indigo-500 mt-1 uppercase tracking-widest font-bold">Academic Networking</span>
            
            {/* Quick stats overlays */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur border border-slate-100 rounded-xl p-1.5 text-center px-3 shadow-xs">
              <p className="text-xs font-extrabold text-slate-900">4.9/5</p>
              <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Rating</p>
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur border border-slate-100 rounded-xl p-1.5 text-center px-3 shadow-xs">
              <p className="text-xs font-extrabold text-slate-900">10k+</p>
              <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Students</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section (minimum three cards) */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Platform Core Pillars
          </h2>
          <p className="text-sm text-slate-500">
            Experience an ecosystem purpose-built for the modern tech student. Fostering real peer-to-peer networking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-indigo-400/50 hover:shadow-md transition-all duration-300 flex flex-col items-start text-left group">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-350">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Connect with Peers</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              Expand your academic social graph of colleagues across Web Technology, Engineering, Business and Information Systems. Exchange study techniques.
            </p>
            <span className="text-xs font-semibold text-indigo-600 group-hover:text-indigo-800 flex items-center gap-1.5 mt-auto">
              Learn about campus sync <Star className="h-3.5 w-3.5 fill-indigo-100 text-indigo-500" />
            </span>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-indigo-400/50 hover:shadow-md transition-all duration-300 flex flex-col items-start text-left group">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-350">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Share Academic Ideas</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              Write student discussion posts, raise inquiries on challenging modules, or post informative notes to help your fellow student body excel.
            </p>
            <span className="text-xs font-semibold text-indigo-600 group-hover:text-indigo-800 flex items-center gap-1.5 mt-auto">
              View community guide <Star className="h-3.5 w-3.5 fill-indigo-100 text-indigo-500" />
            </span>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-indigo-400/50 hover:shadow-md transition-all duration-300 flex flex-col items-start text-left group">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-350">
              <UserCircle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Build Your Profile</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              Create a personalized portfolio highlighting your academic interests, campus location, and details. Ideal for forming peer-to-peer project teams.
            </p>
            <span className="text-xs font-semibold text-indigo-600 group-hover:text-indigo-800 flex items-center gap-1.5 mt-auto">
              Create live credentials <Star className="h-3.5 w-3.5 fill-indigo-100 text-indigo-500" />
            </span>
          </div>

        </div>
      </section>

      {/* Dynamic Extra Highlight - Responsive Dashboard Banner */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 text-left">
          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-indigo-100">
            Newly Integrated Features
          </span>
          <h3 className="text-2xl font-bold text-slate-900">
            Study Planner & Academic Task Management Dashboard
          </h3>
          <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
            Stay on top of assignments, project schedules, and exam goals. Richfield Connect is now equipped with a responsive interactive task planner allowing real-time tracking, custom priority parameters, and progress updates.
          </p>
        </div>
        <div className="shrink-0 animate-fade-in">
          <Link
            to="/feed"
            className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold text-xs px-5 py-3 rounded-xl transition-all inline-flex items-center space-x-1.5 shadow-sm"
          >
            <span>View Tasks Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Easy CTA Steps */}
      <section className="bg-white rounded-3xl p-8 border border-slate-200/80 space-y-6 shadow-xs">
        <div className="text-center space-y-1">
          <h3 className="text-xl font-bold text-slate-900">Three Simple Steps to Begin</h3>
          <p className="text-sm text-slate-500">Kickstart your digital student collaboration profile instantly</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="space-y-2 p-4">
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center mx-auto mb-2 text-sm border border-indigo-105">1</div>
            <h4 className="font-semibold text-slate-800">Complete Profile Form</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Fill out your name, registered student number, current campus, and primary academic modules on the registration page.</p>
          </div>
          <div className="space-y-2 p-4">
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center mx-auto mb-2 text-sm border border-indigo-110">2</div>
            <h4 className="font-semibold text-slate-800">Customize Live Preview</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Watch your custom student card render in real time. Validate and save to browser localStorage with no delay.</p>
          </div>
          <div className="space-y-2 p-4">
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center mx-auto mb-2 text-sm border border-indigo-115">3</div>
            <h4 className="font-semibold text-slate-800">Join Student Dialogue</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Add informative study posts to the feed, like interesting questions, or organize your semester checklists seamlessly!</p>
          </div>
        </div>
      </section>

    </div>
  );
}
