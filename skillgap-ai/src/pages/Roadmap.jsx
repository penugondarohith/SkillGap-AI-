import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, BookOpen, PenTool, CheckCircle, ExternalLink, CalendarDays, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Roadmap() {
  const { selectedJob, getSkillsToLearn, assessedSkills, completedItems, setCompletedItems } = useApp();
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState('30days');

  // Require assessment
  if (Object.keys(assessedSkills).length === 0) {
    return (
      <div className="flex-grow flex items-center justify-center p-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel p-10 rounded-3xl max-w-lg w-full bg-white border border-slate-200 shadow-xl">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle size={36} className="text-amber-500" />
          </div>
          <h2 className="text-2xl font-bold mb-3 text-slate-900">Assessment Required</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">We noticed you haven't completed your skill assessment test. To generate a truly personalized roadmap specifically targeting your weak and missing skills, please take the short assessment first.</p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/dashboard')} className="px-6 py-3 bg-slate-50 text-slate-700 rounded-xl font-bold shadow-sm hover:bg-slate-100">Back</button>
            <button onClick={() => navigate('/assessment')} className="px-6 py-3 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-500/20 hover:bg-brand-500">Start Assessment</button>
          </div>
        </motion.div>
      </div>
    );
  }

  const toggleItem = (idx) => {
    setCompletedItems(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
  };

  const getRoadmapData = () => {
    const rawSkillsList = getSkillsToLearn();

    const leetCodeMap = {
      "Python": [
        { num: 1, title: "Two Sum", slug: "two-sum" },
        { num: 125, title: "Valid Palindrome", slug: "valid-palindrome" },
        { num: 56, title: "Merge Intervals", slug: "merge-intervals" }
      ],
      "Java": [
        { num: 1, title: "Two Sum", slug: "two-sum" },
        { num: 206, title: "Reverse Linked List", slug: "reverse-linked-list" },
        { num: 20, title: "Valid Parentheses", slug: "valid-parentheses" }
      ],
      "C++": [
        { num: 15, title: "3Sum", slug: "3sum" },
        { num: 42, title: "Trapping Rain Water", slug: "trapping-rain-water" },
        { num: 200, title: "Number of Islands", slug: "number-of-islands" }
      ],
      "SQL": [
        { num: 175, title: "Combine Two Tables", slug: "combine-two-tables" },
        { num: 176, title: "Second Highest Salary", slug: "second-highest-salary" },
        { num: 184, title: "Department Highest Salary", slug: "department-highest-salary" }
      ],
      "JavaScript": [
        { num: 2620, title: "Counter", slug: "counter" },
        { num: 2637, title: "Promise Time Limit", slug: "promise-time-limit" },
        { num: 2623, title: "Memoize", slug: "memoize" }
      ],
      "Algorithms": [
        { num: 704, title: "Binary Search", slug: "binary-search" },
        { num: 3, title: "Longest Substring", slug: "longest-substring-without-repeating-characters" },
        { num: 53, title: "Maximum Subarray", slug: "maximum-subarray" }
      ],
      "Data Structures": [
        { num: 146, title: "LRU Cache", slug: "lru-cache" },
        { num: 208, title: "Implement Trie", slug: "implement-trie-prefix-tree" }
      ]
    };

    if (!rawSkillsList || rawSkillsList.length === 0) {
      return [{
        id: 'no-gap',
        title: "No Major Skill Gaps",
        description: "You're already highly aligned with the requirements based on your assessment! Consider building complex full-stack projects to further solidify your expertise.",
        duration: "Ongoing",
        resources: [{ type: 'project', title: 'Advanced Portfolio Ideas', url: '#' }]
      }];
    }

    // Sort basic to advanced heuristic
    const basicKeywords = ['html', 'css', 'sql', 'basic', 'excel', 'git', 'communication'];
    const advancedKeywords = ['cloud', 'system design', 'machine learning', 'architecture', 'kubernetes'];

    const sortedSkills = rawSkillsList.sort((a, b) => {
      const aLower = a.toLowerCase();
      const bLower = b.toLowerCase();

      const aBasic = basicKeywords.some(k => aLower.includes(k));
      const bBasic = basicKeywords.some(k => bLower.includes(k));
      if (aBasic && !bBasic) return -1;
      if (!aBasic && bBasic) return 1;

      const aAdv = advancedKeywords.some(k => aLower.includes(k));
      const bAdv = advancedKeywords.some(k => bLower.includes(k));
      if (!aAdv && bAdv) return -1;
      if (aAdv && !bAdv) return 1;

      // Fallback: alphabetical length or standard
      return a.localeCompare(b);
    });

    const N = sortedSkills.length;
    let totalDays = 30;
    let label = "Day";

    if (timeframe === '7days') {
      totalDays = 7;
    } else if (timeframe === '3months') {
      totalDays = 12; // Display as 12 weeks
      label = "Week";
    }

    return sortedSkills.map((skill, index) => {
      // Mathematically distribute the days/weeks so they fill the timeframe limits perfectly
      let start = Math.floor(index * (totalDays / N)) + 1;
      let end = Math.floor((index + 1) * (totalDays / N));
      if (index === N - 1) end = totalDays; // Last skill finishes the timeframe perfectly
      if (end < start) end = start;
      const durationStr = start === end ? `${label} ${start}` : `${label} ${start} - ${end}`;

      let resourcesList = [
        { type: 'video', title: `YouTube: FreeCodeCamp ${skill} Masterclass`, url: `https://www.youtube.com/watch?v=${btoa(skill).replace(/[^a-zA-Z0-9]/g, '').padEnd(11, 'x').substring(0, 11)}&ref=skillgapai_affiliate` }
      ];

      if (timeframe === '7days') {
        resourcesList.push({ type: 'course', title: `Coursera: Crash Course in ${skill}`, url: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}+crash+course&ref=skillgapai_partner` });
      } else if (timeframe === '30days') {
        resourcesList.push(
          { type: 'course', title: `Coursera: ${skill} for ${selectedJob}`, url: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}+${encodeURIComponent(selectedJob)}&ref=skillgapai_partner` },
          { type: 'course', title: `Udemy: The Complete ${skill} Bootcamp`, url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(skill)}&ranMID=39197_skillgapai` },
          { type: 'course', title: `Codecademy: Learn ${skill} Interactive Track`, url: `https://www.codecademy.com/catalog/subject/${skill.toLowerCase()}` }
        );
      } else {
        resourcesList.push(
          { type: 'course', title: `Coursera: Specialization in ${skill}`, url: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}+specialization&ref=skillgapai_partner` },
          { type: 'course', title: `Udemy: Advanced ${skill} Masterclass`, url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(skill)}&ranMID=39197_skillgapai` },
          { type: 'course', title: `edX: Professional Certificate in ${skill}`, url: `https://www.edx.org/search?q=${encodeURIComponent(skill)}` },
          { type: 'course', title: `Pluralsight: ${skill} Architect Path`, url: `https://www.pluralsight.com/search?q=${encodeURIComponent(skill)}` },
          { type: 'course', title: `O'Reilly: Deep Dive Technical Documentation`, url: `https://www.oreilly.com/search/?query=${encodeURIComponent(skill)}` }
        );
      }

      // Practice platforms
      const platforms = [
        { name: 'LeetCode', url: `https://leetcode.com/problemset/all/?search=${encodeURIComponent(skill)}` },
        { name: 'GeeksforGeeks', url: `https://practice.geeksforgeeks.org/explore?page=1&category[]=${encodeURIComponent(skill)}` },
        { name: 'HackerRank', url: `https://www.hackerrank.com/search?q=${encodeURIComponent(skill)}` },
        { name: 'CodeChef', url: `https://www.codechef.com/practice?search=${encodeURIComponent(skill)}` },
        { name: 'Codeforces', url: `https://codeforces.com/problemset?tags=${encodeURIComponent(skill)}` }
      ];

      const lcMapping = Object.entries(leetCodeMap).find(([key]) => skill.toLowerCase().includes(key.toLowerCase()));

      let numExercises = 1; // Small time limit (7days)
      if (timeframe === '30days' || timeframe === '3months') {
        numExercises = 5; // At least 5 questions for longer times
      }

      // Add specific LeetCode problems if they exist in our curated map
      let addedExercises = 0;
      if (lcMapping) {
        const specificQs = lcMapping[1];
        for (let i = 0; i < Math.min(specificQs.length, numExercises); i++) {
          const q = specificQs[(index + i) % specificQs.length];
          resourcesList.push({
            type: 'exercise',
            title: `LeetCode #${q.num}: ${q.title}`,
            url: `https://leetcode.com/problems/${q.slug}/`
          });
          addedExercises++;
        }
      }

      // Fill in remaining practice questions to meet the quota with top platforms
      let platformIdx = 0;
      while (addedExercises < numExercises) {
        const p = platforms[platformIdx % platforms.length];
        resourcesList.push({
          type: 'exercise',
          title: `${p.name}: Practice Top ${skill} Problems`,
          url: p.url
        });
        addedExercises++;
        platformIdx++;
      }

      // Generate dynamic questions based on timeframe density
      let questionsToGenerate = [];
      let assignmentLabel = "Daily Assignment";

      if (timeframe === '7days') {
        assignmentLabel = "Daily Assignment";
        questionsToGenerate = [
          `IMPORTANT: What are the absolute core fundamentals of ${skill} for a ${selectedJob}?`,
          `IMPORTANT: Describe a scenario where you trace and solve a critical bug involving ${skill}.`
        ];
      } else if (timeframe === '30days') {
        assignmentLabel = "Weekly Assignment";
        questionsToGenerate = [
          `Concept Check: How is ${skill} typically utilized in the day-to-day workflow of a ${selectedJob}?`,
          `Practical Example: Write a basic implementation showing a primary use-case of ${skill}.`,
          `Optimization Check: What are the performance limits and trade-offs of using ${skill}?`,
          `Debugging: What are the most common error codes or faults associated with ${skill}?`
        ];
      } else {
        assignmentLabel = "Weekly Assignment";
        questionsToGenerate = [
          `Deep Dive: Explain the underlying architecture and theoretical foundation of ${skill}.`,
          `Practical Example 1: Outline a mini-project heavily incorporating ${skill}.`,
          `Practical Example 2: How would you integrate ${skill} seamlessly with another framework?`,
          `Advanced Optimization: What are the extreme edge cases and scaling considerations for ${skill}?`,
          `System Design: Architect a large-scale enterprise system utilizing ${skill} as a core pillar.`,
          `Interview Prep: Formulate the 3 most difficult technical questions asked regarding ${skill}.`
        ];
      }

      return {
        id: `skill-${index}`,
        title: `${skill} Implementation`,
        description: `Intensive allocated sprint focusing on building out and solidifying your proficiency in ${skill}.`,
        duration: durationStr,
        resources: resourcesList,
        assignmentLabel: assignmentLabel,
        dailyQuestions: questionsToGenerate
      };
    });
  };

  const roadmapData = getRoadmapData();
  const progress = roadmapData.length > 0 && Array.isArray(getSkillsToLearn()) && getSkillsToLearn().length > 0
    ? Math.round((completedItems.length / roadmapData.length) * 100)
    : 100;

  const ResourceIcon = ({ type }) => {
    if (type === 'video') return <Play size={14} className="text-red-500" />;
    if (type === 'course') return <BookOpen size={14} className="text-blue-500" />;
    return <PenTool size={14} className="text-green-500" />;
  };

  return (
    <div className="flex-grow flex flex-col p-6 max-w-5xl mx-auto w-full">
      <div className="mb-6">
        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
      </div>

      <div className="flex flex-col md:flex-row justify-between md:items-end mb-8 gap-6">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">Targeted Learning Plan</h1>
          <p className="text-slate-500 text-lg">Curated sprint focusing squarely on your <span className="font-bold text-rose-500">missing</span> and <span className="font-bold text-brand-500">weak</span> skills.</p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          {[
            { id: '7days', label: '7-Day Plan' },
            { id: '30days', label: '30-Day Plan' },
            { id: '3months', label: '3-Month Plan' }
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setTimeframe(opt.id)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${timeframe === opt.id ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-slate-700">Roadmap Progress</h3>
          <span className="font-bold text-brand-600">{progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="bg-gradient-to-r from-brand-400 to-indigo-500 h-full rounded-full"
          />
        </div>
      </div>

      {/* Roadmap Timeline */}
      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:ml-[8.5rem] md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-200 before:to-transparent">
        {roadmapData.map((item, index) => {
          const isCompleted = completedItems.includes(item.id);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className={`flex items-center justify-center w-12 h-12 rounded-full border-4 border-slate-50 bg-white shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 left-0 md:left-1/2 absolute top-0 z-10 transition-colors ${isCompleted ? 'text-green-500 border-green-50' : 'text-brand-500'}`}>
                {isCompleted ? <CheckCircle className="fill-green-100" size={24} /> : <CalendarDays size={20} />}
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] ml-auto md:ml-0 md:group-odd:pl-0 md:group-even:pr-0 pl-4 py-1">
                <div
                  className={`glass-panel p-6 rounded-3xl border-2 transition-all ${isCompleted ? 'border-green-300 bg-green-50/50 opacity-75' : 'border-slate-100 hover:border-brand-300 hover:shadow-md'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 bg-brand-100 text-brand-700 font-bold text-xs rounded-lg uppercase tracking-wider mb-2 inline-block">
                      {item.duration}
                    </span>
                    <button
                      onClick={() => toggleItem(item.id)}
                      className={`text-sm font-semibold px-3 py-1.5 rounded-lg border flex items-center gap-1 transition-colors ${isCompleted ? 'bg-white text-green-600 border-green-200 hover:bg-green-50 shadow-sm' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                    >
                      {isCompleted ? 'Completed' : 'Mark Done'}
                    </button>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-500 mb-6 text-sm leading-relaxed">{item.description}</p>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase">Recommended Resources & Practice Platforms</p>
                    {item.resources.map((res, rIdx) => (
                      <a key={rIdx} href={res.url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100/50 hover:bg-white hover:border-brand-200 hover:shadow-sm transition-all group/link">
                        <div className="flex items-center gap-3">
                          <ResourceIcon type={res.type} />
                          <span className="font-medium text-slate-700 text-sm group-hover/link:text-brand-600 transition-colors">{res.title}</span>
                        </div>
                        <ExternalLink size={14} className="text-slate-300 group-hover/link:text-brand-400" />
                      </a>
                    ))}
                  </div>

                  {item.dailyQuestions && (
                    <div className="mt-6 p-4 rounded-xl bg-indigo-50/50 border border-indigo-100/50 shadow-sm">
                      <p className="text-xs font-bold text-indigo-600 uppercase mb-3 flex items-center gap-2">
                        <PenTool size={14} /> {item.assignmentLabel || "Assignment"}
                      </p>
                      <ul className="space-y-2">
                        {item.dailyQuestions.map((q, qIdx) => (
                          <li key={qIdx} className="text-sm text-slate-700 flex gap-2 items-start leading-relaxed">
                            <span className="text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
