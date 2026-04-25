import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Target, LogOut, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { supabase } from '../services/supabaseClient';

export default function Header() {
  const { user } = useApp();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const userInitial = user?.user_metadata?.full_name 
    ? user.user_metadata.full_name[0].toUpperCase() 
    : user?.email?.charAt(0).toUpperCase() || '?';

  if (!user) return null;

  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-600 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Target size={18} />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-800">SkillGap<span className="text-brand-600">AI</span></span>
          </Link>

          {/* Profile Section */}
          <div className="relative group">
            <button className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200 hover:border-brand-300 hover:shadow-sm transition-all focus:outline-none">
              <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold group-hover:bg-brand-500 group-hover:text-white transition-colors">
                {userInitial}
              </div>
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50">
              <div className="p-2 space-y-1">
                <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-50 hover:text-brand-600 transition-colors">
                  <User size={16} /> My Profile
                </Link>
                <Link to="/tracker" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-50 hover:text-brand-600 transition-colors">
                  <Target size={16} /> My Course Status
                </Link>
                <div className="h-px bg-slate-100 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
                >
                  <LogOut size={16} /> Log Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
