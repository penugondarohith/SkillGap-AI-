import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, GraduationCap, Code, Save, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const navigate = useNavigate();
  const { userSkills, setUserSkills, user } = useApp();

  const [personal, setPersonal] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    bio: ''
  });

  useEffect(() => {
    if (user) {
      setPersonal(prev => ({
        ...prev,
        fullName: prev.fullName || user.user_metadata?.full_name || '',
        email: prev.email || user.email || ''
      }));
    }
  }, [user]);

  const [academic, setAcademic] = useState({
    degree: '',
    university: '',
    graduationYear: ''
  });

  const [newSkill, setNewSkill] = useState('');
  const [skillsList, setSkillsList] = useState(userSkills || []);
  const [isSaved, setIsSaved] = useState(false);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skillsList.includes(newSkill.trim())) {
      setSkillsList([...skillsList, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkillsList(skillsList.filter(s => s !== skillToRemove));
  };

  const handleSave = () => {
    // Update global app state
    setUserSkills(skillsList);

    // TODO: Send data to Supabase `profiles` table here
    /* 
      await supabase.from('profiles').update({
        full_name: personal.fullName,
        bio: personal.bio,
        academic_degree: academic.degree,
        academic_university: academic.university,
        academic_year: academic.graduationYear,
        technical_skills: skillsList
      }).eq('id', user.id);
    */

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="flex-grow flex flex-col p-6 max-w-4xl mx-auto w-full">
      <div className="mb-6 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
          <ArrowLeft size={18} /> Back
        </button>
        {isSaved && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-full font-bold shadow-sm">
            <CheckCircle size={18} /> Profile Saved
          </motion.div>
        )}
      </div>

      <div className="mb-8">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">Your Profile</h1>
        <p className="text-slate-500 text-lg">Manage your personal, academic, and technical details to refine your AI analysis.</p>
      </div>

      <div className="space-y-8">
        {/* Personal Details */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel p-8 rounded-3xl shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
            <User size={24} className="text-brand-500" /> Personal Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
              <input type="text" value={personal.fullName} onChange={e => setPersonal({ ...personal, fullName: e.target.value })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <input type="email" value={personal.email} onChange={e => setPersonal({ ...personal, email: e.target.value })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="you@example.com" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Professional Bio</label>
              <textarea value={personal.bio} onChange={e => setPersonal({ ...personal, bio: e.target.value })} rows={3} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="A brief description of your career goals..."></textarea>
            </div>
          </div>
        </motion.div>

        {/* Academic Details */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel p-8 rounded-3xl shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
            <GraduationCap size={24} className="text-indigo-500" /> Academic Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">University / Institution</label>
              <input type="text" value={academic.university} onChange={e => setAcademic({ ...academic, university: e.target.value })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="State University" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Graduation Year</label>
              <input type="text" value={academic.graduationYear} onChange={e => setAcademic({ ...academic, graduationYear: e.target.value })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="2024" />
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Degree & Major</label>
              <input type="text" value={academic.degree} onChange={e => setAcademic({ ...academic, degree: e.target.value })} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="B.S. in Computer Science" />
            </div>
          </div>
        </motion.div>

        {/* Technical Skills */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-panel p-8 rounded-3xl shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Code size={24} className="text-amber-500" /> Technical Skills
          </h3>
          <p className="text-sm text-slate-500 mb-4">Add or remove skills to manually override the automated resume extraction. This will directly affect your generated roadmaps.</p>

          <form onSubmit={handleAddSkill} className="flex gap-3 mb-6">
            <input
              type="text"
              value={newSkill}
              onChange={e => setNewSkill(e.target.value)}
              className="flex-grow px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="E.g., Typescript, AWS, Figma"
            />
            <button type="submit" disabled={!newSkill.trim()} className="px-6 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50">Add Skill</button>
          </form>

          <div className="flex flex-wrap gap-2">
            {skillsList.map((skill, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 font-semibold rounded-lg text-sm border border-slate-200 shadow-sm flex items-center gap-2 group">
                {skill}
                <button onClick={() => handleRemoveSkill(skill)} className="text-slate-400 hover:text-rose-500 font-bold ml-1">×</button>
              </span>
            ))}
            {skillsList.length === 0 && <span className="text-slate-400 italic">No skills listed.</span>}
          </div>
        </motion.div>

        <div className="flex justify-end pt-4">
          <button onClick={handleSave} className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-bold shadow-lg shadow-brand-500/20 active:scale-95 transition-all flex items-center gap-2 text-lg">
            <Save size={20} /> Save Profile Changes
          </button>
        </div>
      </div>
    </div>
  );
}
