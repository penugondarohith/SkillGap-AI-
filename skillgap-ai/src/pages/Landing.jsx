import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Target, Zap, BarChart3 } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="flex-grow flex flex-col">
      {/* Navbar space */}
      <nav className="w-full p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <Target size={20} />
          </div>
          SkillGap<span className="text-brand-600">AI</span>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-grow flex items-center justify-center p-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 max-w-4xl mx-auto"
        >
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100/80 border border-brand-200 text-brand-700 font-medium text-sm mb-2 backdrop-blur-sm shadow-sm">
              <Sparkles size={16} />
              <span>AI-Powered Career Skill Gap Analyzer</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Identify your gaps. <br/>
            <span className="text-gradient">Accelerate your career.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Upload your resume and let our advanced AI match your skills against the top requirements for Data Analysis, Cloud Engineering, Software Development, and more.
          </p>
          
          <div className="pt-6 flex justify-center gap-4">
            <button 
              onClick={() => navigate('/register')}
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 rounded-full font-semibold text-lg transition-all shadow border border-slate-200 hover:-translate-y-1"
            >
              Log In
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
            {[
              { icon: Zap, title: "Instant Analysis", desc: "Extracts skills from your resume instantly using AI." },
              { icon: Target, title: "Precision Matching", desc: "Compares against real-world job requirements." },
              { icon: BarChart3, title: "Custom Roadmaps", desc: "Generates step-by-step learning plans for your role." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (idx * 0.1) }}
                className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-100/50 flex items-center justify-center text-brand-600 mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </div>
  );
}
