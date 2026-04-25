import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, GraduationCap, Users, RefreshCcw, CheckCircle, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { selectedJob, userSkills, missingSkills, matchPercentage, requiredSkills, matchedSkills } = useApp();
  const navigate = useNavigate();

  if (!selectedJob) {
    return (
      <div className="flex-grow flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No job role selected</h2>
          <button onClick={() => navigate('/setup')} className="px-6 py-3 bg-brand-500 text-white rounded-lg">Go back to Setup</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col p-6 max-w-6xl mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 mt-2">
        <div>
          <div className="flex gap-4 mb-4">
            <button onClick={() => navigate('/setup')} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
              <ArrowLeft size={18} /> Start Over
            </button>
            <button onClick={() => navigate('/profile')} className="text-brand-600 hover:text-brand-800 flex items-center gap-2 transition-colors font-medium border-l border-slate-300 pl-4">
              My Profile
            </button>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Your Skill Analysis</h1>
          <p className="text-slate-500 text-lg mt-2">Target Role: <span className="font-semibold text-brand-600">{selectedJob}</span></p>
        </div>
        <div className="hidden md:flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Readiness</p>
            <p className="text-4xl font-black text-brand-600">{matchPercentage}%</p>
          </div>
        </div>
      </div>

      {/* Skills Breakdown - 3 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        {/* Column 1: Required Skills */}
        <div className="glass-panel p-8 rounded-3xl col-span-1 shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
            <BookOpen size={24} className="text-indigo-500" />
            Required for Role
          </h3>
          <div className="flex flex-wrap gap-2">
            {requiredSkills.map((skill, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 font-semibold rounded-lg text-sm border border-slate-200 shadow-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Column 2: Matched Skills */}
        <div className="glass-panel p-8 rounded-3xl col-span-1 shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
            <CheckCircle size={24} className="text-brand-500" />
            Matched Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {matchedSkills.map((skill, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-brand-50 text-brand-700 font-semibold rounded-lg text-sm border border-brand-100 shadow-sm">
                {skill}
              </span>
            ))}
            {matchedSkills.length === 0 && <span className="text-slate-400 italic">No exact matches found.</span>}
          </div>
        </div>

        {/* Column 3: Missing Skills */}
        <div className="glass-panel p-8 rounded-3xl col-span-1 shadow-sm border-rose-50">
          <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
            <AlertCircle size={24} className="text-rose-500" />
            Missing Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-rose-50 text-rose-700 font-semibold rounded-lg text-sm border border-rose-100 shadow-sm">
                {skill}
              </span>
            ))}
            {missingSkills.length === 0 && <span className="text-slate-400 italic">You have no missing skills!</span>}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-slate-200/50 flex flex-col items-center text-center gap-4 mb-12">
        <h3 className="text-2xl font-bold text-slate-800">Ready to close the gap?</h3>
        <p className="text-slate-500 mb-2">Build a custom tailored plan spanning your weak and missing skills.</p>
        <button onClick={() => navigate('/roadmap')} className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold inline-flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 hover:-translate-y-1 text-lg w-full sm:w-auto">
          <BookOpen size={22} /> Generate Learning Roadmap
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center group cursor-pointer hover:border-brand-300 transition-all shadow-sm hover:shadow-md bg-white/80"
          onClick={() => navigate('/assessment')}
        >
          <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-sm">
            <RefreshCcw size={28} />
          </div>
          <h4 className="font-bold text-xl text-slate-800 mb-2">Skill Assessment</h4>
          <p className="text-slate-500 leading-relaxed">Take a quick test to establish your baseline and grade your current skill levels.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center group cursor-pointer hover:border-indigo-300 transition-all shadow-sm hover:shadow-md bg-white/80"
          onClick={() => navigate('/interview')}
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-sm">
            <Users size={28} />
          </div>
          <h4 className="font-bold text-xl text-slate-800 mb-2">Mock Interview</h4>
          <p className="text-slate-500 leading-relaxed">Practice real interview questions based specifically on {selectedJob} requirements.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center group cursor-pointer hover:border-amber-300 transition-all shadow-sm hover:shadow-md bg-white/80"
          onClick={() => navigate('/tracker')}
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all shadow-sm">
            <GraduationCap size={28} />
          </div>
          <h4 className="font-bold text-xl text-slate-800 mb-2">Weekly Tracker</h4>
          <p className="text-slate-500 leading-relaxed">Monitor your visual progress over time as you complete your personalized learning paths.</p>
        </motion.div>
      </div>
    </div>
  );
}
