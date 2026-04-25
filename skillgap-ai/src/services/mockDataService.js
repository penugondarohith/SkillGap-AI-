export const jobRoles = [
  "Data Analyst",
  "Web Developer",
  "AI Engineer",
  "Software Developer",
  "Cloud Engineer",
  "Product Manager",
  "UX/UI Designer",
  "Cybersecurity Analyst",
  "DevOps Engineer",
  "Full Stack Developer",
  "Mobile App Developer",
  "Python Developer",
  "Java Developer",
  "C++ Developer",
  "JavaScript Developer",
  "PHP Developer",
  ".NET Developer"
];

export const jobRequirements = {
  "Data Analyst": ["Python", "SQL", "Excel", "Statistics", "Data Cleaning", "Power BI", "Visualization"],
  "Web Developer": ["HTML", "CSS", "JavaScript", "React", "API", "Git"],
  "AI Engineer": ["Python", "PyTorch", "TensorFlow", "Math", "Machine Learning", "NLP"],
  "Software Developer": ["Java", "C++", "Data Structures", "Algorithms", "Git", "System Design"],
  "Cloud Engineer": ["AWS", "Azure", "Linux", "Networking", "Docker", "Kubernetes"],
  "Product Manager": ["Agile", "Scrum", "Market Research", "Wireframing", "Jira", "A/B Testing", "Communication"],
  "UX/UI Designer": ["Figma", "Sketch", "Prototyping", "User Research", "Wireframing", "Design Systems", "HTML/CSS"],
  "Cybersecurity Analyst": ["Network Security", "Cryptography", "Linux", "Firewalls", "Information Assurance", "SIEM"],
  "DevOps Engineer": ["CI/CD", "Docker", "Kubernetes", "Jenkins", "AWS", "Terraform", "Linux"],
  "Full Stack Developer": ["React", "Node.js", "Express", "MongoDB", "SQL", "TypeScript", "System Architecture"],
  "Mobile App Developer": ["Swift", "Kotlin", "React Native", "Flutter", "Mobile UI", "APIs", "App Store Deployment"],
  "Python Developer": ["Python", "Django", "Flask", "SQL", "REST APIs", "Docker", "Git"],
  "Java Developer": ["Java", "Spring Boot", "Hibernate", "Microservices", "JUNIT", "SQL", "Git"],
  "C++ Developer": ["C++", "STL", "Memory Management", "Multithreading", "Boost", "CMake", "Git"],
  "JavaScript Developer": ["JavaScript", "TypeScript", "React", "Node.js", "DOM Manipulation", "REST APIs", "Webpack"],
  "PHP Developer": ["PHP", "Laravel", "MySQL", "Composer", "HTML", "CSS", "REST APIs"],
  ".NET Developer": ["C#", ".NET Core", "Entity Framework", "SQL Server", "ASP.NET", "Azure", "Git"]
};

// Return a simulated subset of job skills + some random to make the gap realistic
export const simulateSkillExtraction = async (jobRole) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!jobRole) {
        resolve(["HTML", "Basic Math", "Communication"]);
        return;
      }
      
      const reqs = jobRequirements[jobRole];
      // Pick 2-3 skills they "have" from the requirements
      const userHasFromReqs = reqs.slice(0, 2); 
      // Pick some random baseline skills they have
      const baseline = ["Communication", "Microsoft Office"];
      
      resolve([...userHasFromReqs, ...baseline]);
    }, 3000); 
  });
};
