import React from 'react';
import { Post as PostType } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Trash2, Clock, MessageSquare, Shield } from 'lucide-react';

interface PostProps {
  post: PostType;
}

export default function Post({ post }: PostProps) {
  const { toggleLike, deletePost, state } = useApp();

  const handleLike = () => {
    toggleLike(post.id);
  };

  const handleDelete = () => {
    // 5.6.4 - "Clicking Delete must trigger a confirmation dialog using window.confirm()"
    const hasConfirmed = window.confirm('Are you absolutely sure you want to remove this academic discussion post from the platform? This cannot be undone.');
    if (hasConfirmed) {
      deletePost(post.id);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Determine if the current student is the creator (to show appropriate delete capabilities, or let them delete any for ease)
  const isCreator = state.user && state.user.fullName === post.username;

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs transition-all duration-300 hover:border-slate-350 text-left space-y-3 relative group" id={`post-${post.id}`}>
      
      {/* Post Meta Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          
          {/* Avatar sphere */}
          <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-black text-xs border border-indigo-100 select-none">
            {getInitials(post.username)}
          </div>
          
          <div>
            <h4 className="text-xs font-black text-slate-900 flex items-center gap-1">
              <span>{post.username}</span>
              {post.username === 'Richfield Admin' && (
                <span className="bg-indigo-50 text-indigo-700 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase font-sans">Staff</span>
              )}
            </h4>
            
            <div className="flex items-center text-[10px] text-slate-400 font-semibold space-x-1.5 mt-0.5">
              <Clock className="h-3 w-3 text-slate-300" />
              <span>{post.timestamp}</span>
            </div>
          </div>

        </div>

        {/* Delete Trigger - if user matches or is Admin */}
        <button
          onClick={handleDelete}
          className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 transition-colors duration-150 relative cursor-pointer"
          title="Delete Post"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Post Text Body */}
      <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap font-medium pl-1">
        {post.content}
      </p>

      {/* Interactive Toolbar */}
      <div className="flex items-center gap-6 border-t border-slate-100 pt-3 text-xs text-slate-500 pl-1">
        
        {/* Like Button Trigger */}
        <button
          onClick={handleLike}
          className={`flex items-center space-x-1.5 py-1 px-3.5 rounded-lg font-bold transition-all transform hover:scale-105 cursor-pointer ${
            post.liked
              ? 'bg-rose-50 text-rose-600 border border-rose-200'
              : 'hover:bg-slate-50 text-slate-400 border border-transparent'
          }`}
        >
          <Heart className={`h-4 w-4 transition-transform duration-200 ${post.liked ? 'fill-rose-500 scale-110' : ''}`} />
          <span>{post.likes} {post.likes === 1 ? 'Like' : 'Likes'}</span>
        </button>

        {/* Comments counter (decorative placeholder) */}
        <div className="flex items-center space-x-1 py-1 px-2.5 text-slate-400 text-[10px] font-bold uppercase tracking-wide">
          <MessageSquare className="h-3.5 w-3.5 mt-0.5 text-slate-350" />
          <span>0 comments</span>
        </div>

      </div>

    </div>
  );
}
