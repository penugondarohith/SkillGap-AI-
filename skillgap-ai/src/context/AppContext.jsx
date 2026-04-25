import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { jobRequirements } from '../services/mockDataService';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [selectedJob, setSelectedJob] = useState("");
  const [userSkills, setUserSkills] = useState([]);
  const [assessedSkills, setAssessedSkills] = useState({});
  const [resumeAnalysis, setResumeAnalysis] = useState(null); // Stores evaluated level e.g. { "Python": "Beginner" }
  const [user, setUser] = useState(null);
  const [completedItems, setCompletedItems] = useState([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load user-specific state when user logs in
  useEffect(() => {
    if (user) {
      const stored = localStorage.getItem(`skillgap_data_${user.id}`);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setSelectedJob(parsed.selectedJob || "");
          setUserSkills(parsed.userSkills || []);
          setAssessedSkills(parsed.assessedSkills || {});
          setResumeAnalysis(parsed.resumeAnalysis || null);
          setCompletedItems(parsed.completedItems || []);
        } catch (e) {
          console.error("Error parsing user data", e);
        }
      } else {
        // Reset if new user
        setSelectedJob("");
        setUserSkills([]);
        setAssessedSkills({});
        setResumeAnalysis(null);
        setCompletedItems([]);
      }
    }
  }, [user]);

  // Save state when it changes
  useEffect(() => {
    if (user) {
      const dataToSave = {
        selectedJob,
        userSkills,
        assessedSkills,
        resumeAnalysis,
        completedItems
      };
      localStorage.setItem(`skillgap_data_${user.id}`, JSON.stringify(dataToSave));
    }
  }, [user, selectedJob, userSkills, assessedSkills, resumeAnalysis, completedItems]);


  const requiredSkills = selectedJob && jobRequirements[selectedJob] ? jobRequirements[selectedJob] : [];

  // Calculate gap
  const missingSkills = requiredSkills.filter(reqSkill =>
    !userSkills.some(userSkill => userSkill.toLowerCase() === reqSkill.toLowerCase())
  );

  const matchedSkills = requiredSkills.filter(reqSkill =>
    userSkills.some(userSkill => userSkill.toLowerCase() === reqSkill.toLowerCase())
  );

  const matchPercentage = requiredSkills.length > 0
    ? Math.round(((requiredSkills.length - missingSkills.length) / requiredSkills.length) * 100)
    : 0;

  const getSkillsToLearn = () => {
    let toLearn = [...missingSkills];

    // Supplement with Weak Skills from Assessment
    Object.keys(assessedSkills).forEach(skill => {
      if (assessedSkills[skill] === 'Beginner' && !toLearn.includes(skill)) {
        toLearn.push(skill);
      }
    });

    return toLearn;
  };

  return (
    <AppContext.Provider value={{
      selectedJob, setSelectedJob,
      userSkills, setUserSkills,
      requiredSkills, missingSkills, matchedSkills,
      matchPercentage,
      assessedSkills, setAssessedSkills,
      getSkillsToLearn,
      resumeAnalysis, setResumeAnalysis,
      user,
      completedItems, setCompletedItems

    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
