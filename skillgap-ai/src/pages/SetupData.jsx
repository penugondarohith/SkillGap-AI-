import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UploadCloud, CheckCircle2, ChevronDown, FileText, Loader2, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { jobRoles } from '../services/mockDataService';
import { extractSkillsFromFile } from '../services/skillExtractionService';

export default function SetupData() {
  const { selectedJob, setSelectedJob, setUserSkills, setResumeAnalysis } = useApp();
  const [fileStatus, setFileStatus] = useState('idle'); // idle, uploading, complete
  const [fileName, setFileName] = useState("");
  const navigate = useNavigate();

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setFileName(file.name);
    setFileStatus('uploading');
    
    // Actual local file parsing
    const extractionResult = await extractSkillsFromFile(file);
    setUserSkills(extractionResult.skills);
    setResumeAnalysis(extractionResult.analysis);
    
    setFileStatus('complete');
  };

  const handleContinue = () => {
    if (selectedJob && fileStatus === 'complete') {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex-grow flex flex-col p-6 max-w-4xl mx-auto w-full">
      <div className="mb-4">
        <button onClick={() => navigate('/')} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      <div className="flex-grow flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="glass-panel w-full p-8 md:p-12 rounded-3xl relative overflow-hidden"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Let's map your future</h2>
            <p className="text-slate-500">Select your target role and drop your resume below.</p>
          </div>

          <div className="space-y-8 max-w-xl mx-auto">
            {/* Job Role Selection */}
            <div className="space-y-3 relative">
              <label className="font-semibold text-slate-700 block">1. Select Target Job Role</label>
              <div className="relative group">
                <select 
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                  className="w-full appearance-none bg-white border border-slate-200 text-slate-800 py-4 pl-4 pr-12 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm transition-all font-medium cursor-pointer"
                >
                  <option value="" disabled>Choose your desired role...</option>
                  {jobRoles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-brand-500 transition-colors">
                  <ChevronDown size={20} />
                </div>
              </div>
            </div>

            {/* Resume Upload Box */}
            <div className={`space-y-3 transition-opacity duration-300 ${!selectedJob ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              <label className="font-semibold text-slate-700 block">2. Upload Your Resume (PDF/DOCX)</label>
              
              <div 
                className="relative border-2 border-dashed border-slate-300 rounded-2xl p-8 hover:bg-brand-50/50 hover:border-brand-300 transition-all bg-white/70 group cursor-pointer text-center"
              >
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  disabled={fileStatus === 'uploading'}
                />
                
                <div className="flex flex-col items-center justify-center space-y-4">
                  {fileStatus === 'idle' && (
                    <>
                      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                        <UploadCloud size={32} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-700">Drag and drop or click to browse</p>
                        <p className="text-sm text-slate-500 mt-1">Supported formats: PDF, DOCX (Max 5MB)</p>
                      </div>
                    </>
                  )}
                  
                  {fileStatus === 'uploading' && (
                    <div className="flex flex-col items-center space-y-3 animate-fade-in">
                      <Loader2 size={36} className="text-brand-500 animate-spin" />
                      <p className="font-medium text-brand-600 animate-pulse">Extracting skills via AI...</p>
                    </div>
                  )}
                  
                  {fileStatus === 'complete' && (
                    <div className="flex flex-col items-center space-y-3 animate-fade-in">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <CheckCircle2 size={32} />
                      </div>
                      <div className="font-medium text-slate-800 flex items-center gap-2">
                        <FileText size={18} className="text-slate-400"/>
                        {fileName}
                      </div>
                      <p className="text-sm text-green-600 font-semibold mt-1">Extraction Complete!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={handleContinue}
                disabled={!selectedJob || fileStatus !== 'complete'}
                className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Analyze Skill Gap 
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
