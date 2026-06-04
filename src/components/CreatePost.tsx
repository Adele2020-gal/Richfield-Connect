import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Send, AlertCircle, Edit, Sparkles } from 'lucide-react';

export default function CreatePost() {
  const { state, addPost } = useApp();
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if empty (Section 5.6.1 - "Empty post submissions must be prevented. If the textarea is empty on submission, an inline error message must be displayed")
    if (!content.trim()) {
      setError('Post content cannot be empty. Please enter academic thoughts or module questions.');
      return;
    }

    // Add post to context & localStorage
    addPost(content.trim());
    
    // Clear state
    setContent('');
    setError('');
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (e.target.value.trim()) {
      setError('');
    }
  };

  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs text-left space-y-4" id="create-study-post">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div className="flex items-center space-x-2">
          <Edit className="h-4.5 w-4.5 text-indigo-600" />
          <h3 className="font-extrabold text-xs text-slate-900 tracking-wider uppercase">SHARE STUDY INSIGHTS</h3>
        </div>
        <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5 animate-pulse" />
          <span>Active Forum</span>
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          rows={3}
          value={content}
          onChange={handleTextChange}
          placeholder="What modules are you studying right now? Ask for help with assignments, share study notes, or collaborate on final papers..."
          className={`w-full p-4 rounded-xl text-xs border focus:outline-none transition-all font-semibold text-slate-800 placeholder:text-slate-400 ${
            error
              ? 'border-rose-450 bg-rose-50/10 focus:ring-4 focus:ring-rose-100'
              : 'border-slate-200 bg-slate-50/30 hover:bg-slate-50 focus:bg-white focus:border-indigo-650 focus:ring-4 focus:ring-indigo-100/50'
          }`}
        />

        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2">
          {error ? (
            <p className="text-xs text-rose-600 font-semibold flex items-center gap-1.5 animate-pulse">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </p>
          ) : (
            <span className="text-[11px] text-slate-400 font-semibold">
              Posting as <strong className="font-extrabold text-slate-700">{state.user ? state.user.fullName : 'Anonymous Scholar'}</strong>
            </span>
          )}

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl active:scale-95 duration-100 transition-all flex items-center justify-center space-x-1.5 shadow-sm shadow-indigo-600/10 shrink-0 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>CREATE POST</span>
          </button>
        </div>
      </form>
    </div>
  );
}
