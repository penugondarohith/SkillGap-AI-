import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Assessment() {
  const { requiredSkills, missingSkills, matchedSkills, setAssessedSkills } = useApp();
  const navigate = useNavigate();

  const testSkills = matchedSkills && matchedSkills.length > 0 ? matchedSkills : requiredSkills;

  // Mock quiz generator evaluating matched skills
  const generateQuestions = () => {
    if (!testSkills || testSkills.length === 0) return [
      { question: "General Tech: What does API stand for?", options: ["Application Programming Interface", "Auto Processing Integration", "Apple Pie Ingredients"], answer: 0, skill: "General" }
    ];
    
    let genQ = [];
    testSkills.forEach(skill => {
      genQ.push({
        question: `What is the primary architectural benefit of utilizing ${skill} in a production environment?`,
        options: [
          `It offers the fastest compilation times regardless of use case.`,
          `It follows established paradigms to resolve domain-specific problems scalably.`,
          `It is primarily used to bypass security rules.`
        ],
        answer: 1,
        skill: skill
      });
      genQ.push({
        question: `When debugging a complex performance bottleneck in ${skill}, what is the recommended approach?`,
        options: [
          `Restart the server until the issue disappears.`,
          `Rewrite the problematic module from scratch immediately.`,
          `Analyze telemetry, consult documentation, and isolate the bottleneck.`
        ],
        answer: 2,
        skill: skill
      });
      genQ.push({
        question: `Which of the following is a common anti-pattern when using ${skill}?`,
        options: [
           `Using it exactly according to the official documentation.`,
           `Tightly coupling it to unrelated components.`,
           `Implementing unit tests alongside it.`
        ],
        answer: 1,
        skill: skill
      });
      genQ.push({
        question: `How does a team effectively handle technical debt related to ${skill}?`,
        options: [
           `Ignoring it until the system completely fails.`,
           `Dedicating specific sprint time for refactoring and maintenance.`,
           `Blaming the previous developers who implemented it.`
        ],
        answer: 1,
        skill: skill
      });
      genQ.push({
         question: `What is a common prerequisite for effectively mastering ${skill}?`,
         options: [
            `Understanding the underlying paradigms it abstracts.`,
            `Memorizing all top-level API methods flawlessly.`,
            `Using it exclusively for simple, generic applications.`
         ],
         answer: 0,
         skill: skill
      });
    });
    
    // Shuffle and cap at roughly 10-20 questions
    return genQ.sort(() => 0.5 - Math.random()).slice(0, 15);
  };

  const [questions] = useState(generateQuestions());
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  
  const [skillScores, setSkillScores] = useState({});
  const [finalLevels, setFinalLevels] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const handleNext = () => {
    const qSkill = questions[currentQ].skill;
    const isCorrect = selectedOption === questions[currentQ].answer;

    let updatedScores = { ...skillScores };
    if (isCorrect) {
      updatedScores[qSkill] = (updatedScores[qSkill] || 0) + 1;
      setSkillScores(updatedScores);
    }

    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setSelectedOption(null);
    } else {
      finalizeAssessment(updatedScores);
    }
  };

  const finalizeAssessment = (scores) => {
    const calculatedLevels = {};
    
    testSkills.forEach(skill => {
      const totalForSkill = questions.filter(q => q.skill === skill).length;
      if (totalForSkill === 0) return; // if it got clipped during shuffle slice
      
      const correct = scores[skill] || 0;
      const percentage = (correct / totalForSkill) * 100;
      
      let level = 'Beginner'; // 0-39%
      if (percentage >= 70) level = 'Advanced'; // 70-100%
      else if (percentage >= 40) level = 'Intermediate'; // 40-69%
      
      calculatedLevels[skill] = level;
    });

    setFinalLevels(calculatedLevels);
    setAssessedSkills(calculatedLevels);
    setIsFinished(true);
  };

  if (isFinished) {
    const totalCorrect = Object.values(skillScores).reduce((a, b) => a + b, 0);
    const passed = (totalCorrect / questions.length) > 0.6;

    return (
      <div className="flex-grow flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel p-10 rounded-3xl text-center max-w-xl w-full">
          <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6 shadow-sm ${passed ? 'bg-green-100 text-green-600' : 'bg-brand-100 text-brand-600'}`}>
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-extrabold mb-2 text-slate-900 border-b pb-4 border-slate-100">Assessment Complete</h2>
          <p className="text-slate-500 text-lg pt-4 mb-2">You scored <span className="font-bold text-slate-800">{totalCorrect}</span> out of {questions.length}.</p>
          <p className="text-sm text-slate-400 mb-8">We've identified your strong and weak endpoints.</p>
          
          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl mb-8 border border-slate-200 text-left shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4">Evaluated Skill Levels</h4>
            <div className="space-y-3">
              {Object.entries(finalLevels).map(([skill, level], i) => {
                let badgeColor = "bg-rose-50 text-rose-700"; // Beginner (Weak)
                if (level === 'Intermediate') badgeColor = "bg-brand-50 text-brand-700";
                if (level === 'Advanced') badgeColor = "bg-indigo-50 text-indigo-700"; // Strong
                
                return (
                  <div key={i} className="flex justify-between items-center text-sm border-b border-slate-100 last:border-0 pb-2 last:pb-0">
                    <span className="font-semibold text-slate-700">{skill}</span>
                    <span className={`px-3 py-1 rounded-md font-bold text-xs uppercase tracking-wider ${badgeColor}`}>
                      {level}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/dashboard')} className="px-6 py-3 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 shadow-sm">
              Dashboard
            </button>
            <button onClick={() => navigate('/roadmap')} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold shadow-lg hover:bg-slate-800 transition-colors">
              Generate Personalized Roadmap
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col p-6 max-w-3xl mx-auto w-full">
      <div className="mb-8">
        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
      </div>

      <div className="flex-grow flex flex-col">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Comprehensive Assessment</h1>
            <p className="text-slate-500">Testing your knowledge on: <span className="font-bold text-brand-600 px-2 py-1 bg-brand-50 rounded-md">{questions[currentQ]?.skill}</span></p>
          </div>
          <div className="text-slate-600 font-bold bg-white border border-slate-200 px-4 py-2 rounded-xl text-center shadow-sm">
            Question {currentQ + 1} <span className="text-slate-400 font-medium">of {questions.length}</span>
          </div>
        </div>

        <motion.div 
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-8 rounded-3xl"
        >
          <h2 className="text-xl font-semibold text-slate-800 mb-8 leading-relaxed">
            {questions[currentQ]?.question}
          </h2>

          <div className="space-y-4 mb-8">
            {questions[currentQ]?.options.map((opt, i) => (
              <div 
                key={i} 
                className={`p-5 rounded-2xl border-2 flex items-center gap-4 cursor-pointer transition-all ${selectedOption === i ? 'border-brand-500 bg-brand-50 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}
                onClick={() => setSelectedOption(i)}
              >
                {selectedOption === i ? <CheckCircle2 className="text-brand-500 flex-shrink-0" size={24} /> : <Circle className="text-slate-300 flex-shrink-0" size={24} />}
                <span className={`font-medium ${selectedOption === i ? 'text-brand-900' : 'text-slate-700'}`}>{opt}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={handleNext}
            disabled={selectedOption === null}
            className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {currentQ < questions.length - 1 ? 'Next Question' : 'Finish Assessment'}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
