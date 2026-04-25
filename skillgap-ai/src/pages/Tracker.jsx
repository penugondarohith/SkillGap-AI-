import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Award, Target, Flame, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useApp } from '../context/AppContext';

export default function Tracker() {
  const navigate = useNavigate();

  const { matchPercentage, completedItems, getSkillsToLearn } = useApp();

  const initialData = useMemo(() => {
    const totalTasks = getSkillsToLearn().length || 1;
    
    // As explicitly requested, every user's tracker starts strictly at 0
    if (!completedItems || completedItems.length === 0) {
      return [{ name: 'Start', score: 0 }];
    }

    const data = [{ name: 'Start', score: 0 }];
    completedItems.forEach((_, idx) => {
      // Calculate growth from 0 to 100 based entirely on task completion
      let stepScore = Math.round((100 / totalTasks) * (idx + 1));
      if (stepScore > 100) stepScore = 100;
      data.push({ name: `Task ${idx + 1}`, score: stepScore });
    });

    return data;
  }, [completedItems, getSkillsToLearn]);

  const [weeklyData, setWeeklyData] = useState(initialData);

  useEffect(() => {
    setWeeklyData(initialData);
  }, [initialData]);

  const totalGoals = getSkillsToLearn().length || 0;
  const rankPercent = Math.max(1, 100 - initialData[initialData.length - 1].score);

  return (
    <div className="flex-grow flex flex-col p-6 max-w-5xl mx-auto w-full">
      <div className="mb-6">
        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
      </div>

      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">Progress Tracker</h1>
          <p className="text-slate-500 text-lg">Visualize your skill growth over time.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { icon: TrendingUp, label: "Current Score", value: `${weeklyData[weeklyData.length - 1]?.score || 0}%`, color: "text-green-500" },
          { icon: Flame, label: "Current Streak", value: `${completedItems.length > 0 ? completedItems.length : 0} Days`, color: "text-orange-500" },
          { icon: Target, label: "Goals Met", value: `${completedItems.length}/${totalGoals}`, color: "text-indigo-500" },
          { icon: Award, label: "Rank", value: `Top ${rankPercent}%`, color: "text-amber-500" }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-6 rounded-2xl flex items-center justify-between"
          >
            <div>
              <p className="text-slate-500 text-sm font-semibold mb-1">{stat.label}</p>
              <h3 className={`text-2xl font-bold ${stat.color}`}>{stat.value}</h3>
            </div>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-slate-50 border border-slate-100 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel p-8 rounded-3xl h-96 w-full relative">
        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
          Weekly Job Readiness Score
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={weeklyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
            <Tooltip
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Area type="monotone" dataKey="score" stroke="#0ea5e9" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
