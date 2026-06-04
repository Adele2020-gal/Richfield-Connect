import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GraduationCap, LayoutDashboard, UserCheck, User, ClipboardList, Info, LogIn } from 'lucide-react';

export default function Navbar() {
  const { state, logoutUser } = useApp();
  const location = useLocation();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const isActive = (path: string) => {
    return location.pathname === path
      ? 'px-4 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl font-semibold transition-all duration-200'
      : 'px-4 py-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl font-medium transition-all duration-200';
  };

  return (
    <nav className="bg-white/95 backdrop-blur-sm text-slate-800 border-b border-slate-200/80 shadow-sm sticky top-0 z-50 transition-all" id="richfield-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 text-slate-900">
              <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-sm shadow-indigo-650/20 transition-transform hover:scale-105">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold tracking-tight text-base leading-none text-slate-900">RICHFIELD</span>
                <span className="text-[10px] text-indigo-600 font-bold tracking-widest uppercase mt-0.5">Connect</span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-1">
            <Link to="/" className={isActive('/')}>
              Home
            </Link>
            <Link to="/about" className={isActive('/about')}>
              About
            </Link>
            <Link to="/signup" className={isActive('/signup')}>
              Sign Up
            </Link>
            {!state.user && (
              <Link to="/login" className={isActive('/login')}>
                Log In
              </Link>
            )}
            <Link to="/profile" className={isActive('/profile')}>
              Profile
            </Link>
            <Link to="/feed" className={isActive('/feed')}>
              Feed & Tasks
            </Link>
          </div>

          {/* Profile Status Badge */}
          <div className="flex items-center space-x-4">
            {state.user ? (
              <div className="flex items-center space-x-3">
                <Link to="/profile" className="flex items-center space-x-2.5 bg-slate-50 hover:bg-slate-100 p-1.5 pr-3 rounded-xl transition-all border border-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs font-sans">
                    {getInitials(state.user.fullName)}
                  </div>
                  <div className="hidden lg:block text-left text-xs cursor-pointer">
                    <p className="font-semibold text-slate-900 leading-tight">{state.user.fullName}</p>
                    <p className="text-slate-400 text-[9px] leading-tight font-mono">ID: {state.user.studentNumber}</p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => logoutUser()}
                  className="text-[10px] bg-slate-100 hover:bg-rose-50 hover:text-rose-600 transition-all font-extrabold px-3 py-2 rounded-xl border border-slate-250 cursor-pointer uppercase tracking-wider"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="text-slate-600 hover:text-slate-900 font-bold text-xs px-3.5 py-2 hover:bg-slate-100 rounded-xl transition-all border border-slate-250 cursor-pointer"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-150 transition-all font-semibold text-xs px-4 py-2.5 rounded-xl shadow-xs flex items-center space-x-1.5"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>Register Student</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Nav links at the bottom of headers on mobile */}
      <div className="md:hidden bg-white flex justify-around py-2.5 px-2 border-t border-slate-200/80 text-[10px]">
        <Link to="/" className={`flex flex-col items-center space-y-0.5 ${location.pathname === '/' ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
          <LayoutDashboard className="h-4.5 w-4.5" />
          <span>Home</span>
        </Link>
        <Link to="/about" className={`flex flex-col items-center space-y-0.5 ${location.pathname === '/about' ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
          <Info className="h-4.5 w-4.5" />
          <span>About</span>
        </Link>
        {!state.user ? (
          <>
            <Link to="/login" className={`flex flex-col items-center space-y-0.5 ${location.pathname === '/login' ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
              <LogIn className="h-4.5 w-4.5" />
              <span>Login</span>
            </Link>
            <Link to="/signup" className={`flex flex-col items-center space-y-0.5 ${location.pathname === '/signup' ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
              <UserCheck className="h-4.5 w-4.5" />
              <span>Sign Up</span>
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile" className={`flex flex-col items-center space-y-0.5 ${location.pathname === '/profile' ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
              <User className="h-4.5 w-4.5" />
              <span>Profile</span>
            </Link>
            <Link to="/feed" className={`flex flex-col items-center space-y-0.5 ${location.pathname === '/feed' ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
              <ClipboardList className="h-4.5 w-4.5" />
              <span>Feed & Tasks</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
