import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, MapPin, Shield, HelpCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 mt-auto border-t border-slate-850" id="richfield-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand/About Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <GraduationCap className="h-7 w-7 text-indigo-400" />
              <span className="font-extrabold tracking-wider text-sm uppercase">Richfield Connect</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm font-medium">
              An exclusive digital academy workspace enabling Richfield students to connect, share academic resources, manage study schedules, and build their future profile.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-slate-300 tracking-widest uppercase">Navigation Links</h4>
            <div className="grid grid-cols-2 gap-2 text-sm font-bold">
              <Link to="/" className="hover:text-indigo-450 transition-colors duration-150 text-slate-430">Home</Link>
              <Link to="/about" className="hover:text-indigo-455 transition-colors duration-150 text-slate-430">About Platform</Link>
              <Link to="/signup" className="hover:text-indigo-455 transition-colors duration-150 text-slate-430">Student Sign-Up</Link>
              <Link to="/profile" className="hover:text-indigo-455 transition-colors duration-150 text-slate-430">My Profile</Link>
              <Link to="/feed" className="hover:text-indigo-455 transition-colors duration-150 text-slate-430 col-span-2">Discussion & Tasks</Link>
            </div>
          </div>

          {/* Institutional Contact Col */}
          <div className="space-y-3 text-sm">
            <h4 className="text-[10px] font-black text-slate-300 tracking-widest uppercase">Institutional Contact</h4>
            <div className="space-y-2.5 text-slate-400 font-medium">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>support@richfield.ac.za</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Johannesburg Main Campus, South Africa</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Web Technology 512 Project Build</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500 font-semibold flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <p>© {currentYear} Richfield Graduate Institute of Technology (Pty) Ltd. Web Technology 512.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Academic Integrity Code</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
