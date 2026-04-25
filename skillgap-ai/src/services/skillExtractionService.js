import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Configure the worker for pdfjs-dist via CDN
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// Massive dictionary of tech keywords
export const masterSkillList = [
  "Python", "SQL", "Excel", "Statistics", "Data Cleaning", "Power BI", "Visualization",
  "HTML", "CSS", "JavaScript", "React", "API", "Git", "PyTorch", "TensorFlow", "Math",
  "Machine Learning", "NLP", "Java", "C++", "Data Structures", "Algorithms", "System Design",
  "AWS", "Azure", "Linux", "Networking", "Docker", "Kubernetes", "Agile", "Scrum",
  "Market Research", "Wireframing", "Jira", "A/B Testing", "Communication",
  "Figma", "Sketch", "Prototyping", "User Research", "Design Systems",
  "Network Security", "Cryptography", "Firewalls", "Information Assurance", "SIEM",
  "CI/CD", "Jenkins", "Terraform", "Node.js", "Express", "MongoDB", "TypeScript",
  "System Architecture", "Swift", "Kotlin", "React Native", "Flutter", "Mobile UI",
  "App Store Deployment", "Django", "Flask", "REST APIs", "Spring Boot", "Hibernate",
  "Microservices", "JUNIT", "STL", "Memory Management", "Multithreading", "Boost", "CMake",
  "DOM Manipulation", "Webpack", "PHP", "Laravel", "MySQL", "Composer", "C#", ".NET Core",
  "Entity Framework", "SQL Server", "ASP.NET", "APIs"
];

const actionVerbsList = [
  "architected", "spearheaded", "engineered", "designed", "developed", 
  "managed", "led", "created", "built", "implemented", "optimized", 
  "increased", "decreased", "reduced", "delivered", "launched", 
  "automated", "integrated", "transformed", "directed", "coordinated",
  "superhead", "orchestrated", "navigated", "maximized"
];

const extractPDFText = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
  let text = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    text += strings.join(" ") + " ";
  }
  return text;
};

const extractDOCXText = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value || "";
};

const extractPlainText = async (file) => {
  return await file.text();
};

export const extractSkillsFromFile = async (file) => {
  let fileText = "";
  const name = file.name.toLowerCase();

  try {
    if (name.endsWith('.pdf')) {
      fileText = await extractPDFText(file);
    } else if (name.endsWith('.docx') || name.endsWith('.doc')) {
      fileText = await extractDOCXText(file);
    } else {
      fileText = await extractPlainText(file);
    }
    
    const textTarget = fileText.toLowerCase().replace(/[^a-z0-9+#$%\.]/g, ' ');
    const paddedTarget = " " + textTarget + " ";

    // --- SKILL EXTRACTION ---
    let foundSkills = [];
    
    // Map base skills to common variations to ensure advanced versions trigger the base skill
    const skillAliases = {
      "html": ["html5", "html 5"],
      "css": ["css3", "css 3"],
      "react": ["reactjs", "react.js"],
      "node.js": ["nodejs", "node"],
      "express": ["expressjs", "express.js"]
    };

    masterSkillList.forEach(skill => {
      const skillLower = skill.toLowerCase();
      let isFound = paddedTarget.includes(" " + skillLower + " ");

      if (!isFound && skillAliases[skillLower]) {
        isFound = skillAliases[skillLower].some(alias => paddedTarget.includes(" " + alias + " "));
      }

      if (isFound) {
         foundSkills.push(skill);
      }
    });

    // --- HOLISTIC RESUME VERIFICATION ---
    let detectedVerbs = new Set();
    let detectedMetrics = 0;
    
    // Heuristic string match for quantifiable numbers (e.g. 50%, $10k, 10x)
    const metricMatches = fileText.match(/\b\d+[%x]\b|\$\d+|\b\d+\s?(million|billion|k|m)\b/gi);
    if (metricMatches) {
        detectedMetrics = metricMatches.length;
    }

    actionVerbsList.forEach(verb => {
      if (paddedTarget.includes(" " + verb.toLowerCase() + " ") || paddedTarget.includes(" " + verb.toLowerCase() + "d ")) {
        detectedVerbs.add(verb);
      }
    });

    const wordCount = fileText.split(/\s+/).filter(w => w.length > 0).length;
    
    let score = 50; 
    
    if (wordCount > 200 && wordCount < 650) score += 15; 
    else if (wordCount >= 650) score += 5; 
    else score -= 10; 

    if (detectedVerbs.size > 8) score += 20;
    else if (detectedVerbs.size > 4) score += 10;
    
    if (detectedMetrics > 4) score += 15;
    else if (detectedMetrics > 0) score += 5;

    score = Math.min(100, Math.max(0, score));

    return {
      skills: foundSkills,
      analysis: {
        score,
        wordCount,
        verbCount: detectedVerbs.size,
        strongVerbs: Array.from(detectedVerbs).slice(0, 5),
        metricsCount: detectedMetrics
      }
    };

  } catch (err) {
    console.error("Failed to parse file", err);
    return { skills: [], analysis: { score: 0, wordCount: 0, verbCount: 0, strongVerbs: [], metricsCount: 0 }}; 
  }
};
