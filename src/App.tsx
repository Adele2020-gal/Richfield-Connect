import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import SignUpForm from './components/SignUpForm';
import LoginForm from './components/LoginForm';
import Profile from './components/Profile';
import Feed from './components/Feed';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#F9FBFF] flex flex-col font-sans transition-all selection:bg-indigo-100" id="richfield-app-root">
          
          {/* Persistent Shared Header */}
          <Navbar />

          {/* Master Main View Frame with Route Entries animations */}
          <main className="flex-grow max-w-7xl mx-auto w-full @container py-4 sm:py-6 relative z-10">
            <Routes>
              {/* Home Landing page */}
              <Route path="/" element={<Home />} />
              
              {/* About / community guidelines */}
              <Route path="/about" element={<About />} />
              
              {/* Signup / Student registry form & preview */}
              <Route path="/signup" element={<SignUpForm />} />

              {/* Login / Authentication security form */}
              <Route path="/login" element={<LoginForm />} />
              
              {/* Core interactive feed and dashboard tasks tracker */}
              <Route path="/feed" element={<Feed />} />

              {/* Student credentials dynamic details */}
              <Route path="/profile" element={<Profile />} />

              {/* Fallback unknown routes back to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Persistent Shared Institutional Information Footer */}
          <Footer />

        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
