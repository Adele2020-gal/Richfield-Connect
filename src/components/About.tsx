import React from 'react';
import { Mail, MapPin, CheckSquare, ShieldAlert, Award, Globe, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-transparent px-4 py-8 sm:px-6 lg:px-8 space-y-10 animate-fade-in text-left" id="richfield-about-view">
      
      {/* Platform Slogan and Purpose */}
      <section className="bg-white p-8 rounded-3xl border border-slate-250/50 shadow-sm space-y-4">
        <div className="border-l-4 border-indigo-600 pl-4 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">About Our Ecosystem</span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Richfield Connect Purpose & Vision
          </h1>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed">
          Richfield Connect represents a major milestone in academic socialization for Richfield Graduate Institute of Technology (Pty) Ltd. Fostering strong, peer-supported education networks requires modern tools. This platform is designed strictly for registered scholars to share resources, brainstorm coursework, form project cohorts, and manage their academic timelines from any device.
        </p>
        <p className="text-slate-500 text-sm leading-relaxed">
          Unlike standard commercial, high-noise social spaces, Richfield Connect maintains a clean, learning-focused environment. We pride ourselves on cultivating professional communication, strong academic integrity, and reciprocal peer support.
        </p>
      </section>

      {/* Main Core Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Community Guidelines (Minimum 5 list items) */}
        <section className="bg-white p-6 rounded-3xl border border-slate-200/85 space-y-4 shadow-xs">
          <div className="flex items-center space-x-3 text-indigo-600">
            <CheckSquare className="h-5 w-5 shrink-0" />
            <h3 className="font-extrabold text-lg text-slate-900 uppercase tracking-tight">Community Guidelines</h3>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            All users must observe the Richfield Student Code of Conduct while active on our virtual network.
          </p>

          <ol className="space-y-4 pt-2 text-sm text-slate-600">
            <li className="flex items-start">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0 mr-3 mt-0.5 border border-indigo-100">1</span>
              <p className="leading-tight">
                <strong className="text-slate-900 font-bold block mb-0.5">Academic Integrity First</strong>
                <span className="text-slate-500">Zero tolerance for plagiarism, sharing completed exam solutions, or selling assessment answers. Coloured discussions are encouraged, but stay code-authentic.</span>
              </p>
            </li>
            <li className="flex items-start">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0 mr-3 mt-0.5 border border-indigo-100">2</span>
              <p className="leading-tight">
                <strong className="text-slate-900 font-bold block mb-0.5">Professional Communication</strong>
                <span className="text-slate-500">Treat all students with utmost dignity and respect. Any instances of cyberbullying, harassment, or verbal discrimination will face immediate academic inquiry.</span>
              </p>
            </li>
            <li className="flex items-start">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0 mr-3 mt-0.5 border border-indigo-100">3</span>
              <p className="leading-tight">
                <strong className="text-slate-900 font-bold block mb-0.5">Authorized Information Only</strong>
                <span className="text-slate-500">Do not post confidential curriculum sheets, internal faculty communications, or copyright-protected textbook files without official authorization.</span>
              </p>
            </li>
            <li className="flex items-start">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0 mr-3 mt-0.5 border border-indigo-100">4</span>
              <p className="leading-tight">
                <strong className="text-slate-900 font-bold block mb-0.5">No Commercial Advertisements</strong>
                <span className="text-slate-500">Do not use the student discussion board to market commercial products, freelance services, or unrelated personal businesses.</span>
              </p>
            </li>
            <li className="flex items-start">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0 mr-3 mt-0.5 border border-indigo-100">5</span>
              <p className="leading-tight">
                <strong className="text-slate-900 font-bold block mb-0.5">Accurate Account Identity</strong>
                <span className="text-slate-500">Ensure your profile and student number maps exactly to your real institutional documents. Creating secondary dummy credentials violates integrity codes.</span>
              </p>
            </li>
          </ol>
        </section>

        {/* Contact Information & Institutional Accents */}
        <section className="space-y-6">
          
          {/* Institutional Location Support */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/85 space-y-4 shadow-xs">
            <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
              <Globe className="h-5 w-5 text-indigo-600" />
              <span>Contact Information</span>
            </h3>
            
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3.5">
                <Mail className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Academic Support desk</h4>
                  <p className="text-xs text-slate-400 font-medium">support@richfield.ac.za</p>
                  <p className="text-xs text-slate-500 mt-1">Expected reply time: Within 24 business hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 border-t border-slate-100 pt-4">
                <MapPin className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Primary Head Office Location</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Richfield Graduate Institute of Technology<br />
                    292 Anton Lembede St, Durban Central, Durban, 4001
                  </p>
                  <p className="text-xs text-slate-400 font-medium mt-1">Campus hubs located across Johannesburg, Pretoria, Cape Town, and Durban.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Accountability Card */}
          <div className="bg-white border border-slate-250/50 p-6 rounded-3xl space-y-4 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-2.5 bg-indigo-50 rounded-xl inline-block text-indigo-600">
                <Award className="h-5 w-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 leading-tight text-lg">Web Technology 512 Project</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                This Single-Page Application satisfies all operational frameworks requested for student portfolio integration. Created using Vite, React 19, Tailwind utility styles, client-side React Router, and local browser schema maps.
              </p>
            </div>
            <div className="pt-2 flex items-center space-x-2 text-xs text-indigo-600 font-bold border-t border-slate-100">
              <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              <span>Built to satisfy official course curriculum standards.</span>
            </div>
          </div>

        </section>

      </div>

    </div>
  );
}
