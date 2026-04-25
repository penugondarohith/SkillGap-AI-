import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mic, User as UserIcon, Bot, Send, CheckCircle, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Interview() {
  const { selectedJob, requiredSkills } = useApp();
  const navigate = useNavigate();
  
  const [messages, setMessages] = useState([
    { sender: 'ai', text: `Hi there! I'm your AI Interviewer. I see you're applying for a ${selectedJob || 'Tech'} role. I will be evaluating your technical communication. Shall we begin?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [jobLevel, setJobLevel] = useState('Mid-Level');

  // Engine State
  const [interviewQuestions, setInterviewQuestions] = useState([]);
  const [qCount, setQCount] = useState(0);
  const [userResults, setUserResults] = useState([]);
  const [isFinished, setIsFinished] = useState(false);
  const [realTimeFeedback, setRealTimeFeedback] = useState(null);
  const [currentFollowUp, setCurrentFollowUp] = useState(null);
  const [conversationHistory, setConversationHistory] = useState([]);

  // Real-time feedback as user types
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    if (qCount > 0 && qCount <= interviewQuestions.length && !currentFollowUp) {
      const currentQ = interviewQuestions[qCount - 1];
      const valueLower = value.toLowerCase();
      const matchedKeywords = currentQ.expectedKeywords.filter(kw => 
        valueLower.includes(kw.toLowerCase())
      );

      if (matchedKeywords.length > 0) {
        setRealTimeFeedback({
          matched: matchedKeywords,
          total: currentQ.expectedKeywords.length,
          strength: matchedKeywords.length >= 3 ? 'strong' : matchedKeywords.length >= 1 ? 'moderate' : 'weak'
        });
      } else {
        setRealTimeFeedback(null);
      }
    } else {
      setRealTimeFeedback(null);
    }
  };

  // Generate dynamic contextual questions
  useEffect(() => {
    if (!requiredSkills || requiredSkills.length === 0) return;

    const jobSpecificScenarios = {
      "Web Developer": [
         { skill: "React Architecture", text: "You are building a SPA that needs to load heavily nested data. How do you prevent unnecessary re-renders in React?", expectedKeywords: ['usememo', 'usecallback', 'memo', 'context', 'redux', 'virtual', 'state', 'prop'] },
         { skill: "CSS Layouts", text: "Explain how CSS Grid differs from Flexbox, and provide a scenario where you would explicitly choose Grid.", expectedKeywords: ['2d', '1d', 'layout', 'row', 'column', 'responsive', 'container', 'dimensions'] },
         { skill: "API Security", text: "How do you securely handle JWT tokens and authentication in a modern web application?", expectedKeywords: ['httponly', 'cookie', 'localstorage', 'xss', 'csrf', 'header', 'auth', 'bearer'] },
         { skill: "JavaScript Fundamentals", text: "Explain the event loop in JavaScript and how it handles asynchronous operations.", expectedKeywords: ['call stack', 'callback queue', 'microtask', 'macrotask', 'promise', 'async', 'await'] },
         { skill: "Web Performance", text: "How would you optimize a slow-loading web application?", expectedKeywords: ['bundle', 'lazy', 'cache', 'cdn', 'minify', 'compress', 'tree shaking', 'code splitting'] },
         { skill: "TypeScript", text: "How does TypeScript improve JavaScript development, and what are the trade-offs of using it?", expectedKeywords: ['type safety', 'interface', 'compile', 'error', 'intellisense', 'refactor', 'learning curve', 'build time'] },
         { skill: "Testing", text: "How do you implement a comprehensive testing strategy for a React application?", expectedKeywords: ['unit', 'integration', 'e2e', 'jest', 'react testing library', 'cypress', 'coverage', 'tdd'] },
         { skill: "Version Control", text: "Explain your Git workflow for collaborative development and handling merge conflicts.", expectedKeywords: ['branch', 'merge', 'pull request', 'rebase', 'conflict', 'stash', 'commit', 'push'] },
         { skill: "Deployment", text: "How would you set up CI/CD pipeline for a modern web application?", expectedKeywords: ['github actions', 'jenkins', 'docker', 'kubernetes', 'vercel', 'netlify', 'build', 'deploy'] },
         { skill: "Behavioral", text: "Tell me about a time a critical feature broke in production. How did you handle the rollback and root cause analysis?", expectedKeywords: ['revert', 'git', 'communicate', 'post-mortem', 'log', 'monitor', 'test'] }
      ],
      "Python Developer": [
         { skill: "Framework Architecture", text: "What is the architectural difference between Django and Flask, and why would you choose one for a highly scalable microservice?", expectedKeywords: ['framework', 'orm', 'lightweight', 'batteries included', 'routing', 'fastapi', 'bloat', 'minimal'] },
         { skill: "Core Python Concepts", text: "Explain the Global Interpreter Lock (GIL) in Python and its impact on multithreading.", expectedKeywords: ['thread', 'process', 'cpu-bound', 'i/o', 'multiprocessing', 'concurrency', 'lock', 'execution'] },
         { skill: "API Optimization", text: "How do you handle rate-limiting and pagination when designing a Python REST API?", expectedKeywords: ['throttle', 'limit', 'cursor', 'offset', 'page', 'middleware', 'status code', 'redis'] },
         { skill: "Data Structures", text: "When would you choose a list vs a dictionary vs a set in Python, considering time complexity?", expectedKeywords: ['o(1)', 'o(n)', 'lookup', 'insertion', 'mutable', 'hashable', 'iteration'] },
         { skill: "Error Handling", text: "How do you implement robust error handling and logging in a Python application?", expectedKeywords: ['try', 'except', 'finally', 'logging', 'traceback', 'raise', 'custom exception'] },
         { skill: "Testing", text: "How do you structure and implement testing in a Python project?", expectedKeywords: ['unittest', 'pytest', 'mock', 'fixture', 'coverage', 'tdd', 'integration', 'unit'] },
         { skill: "Database Design", text: "Explain database normalization and when you might denormalize for performance.", expectedKeywords: ['normal form', 'redundancy', 'consistency', 'join', 'performance', 'read', 'write', 'index'] },
         { skill: "Async Programming", text: "How do you implement asynchronous programming in Python using asyncio?", expectedKeywords: ['async', 'await', 'coroutine', 'event loop', 'concurrent', 'future', 'gather', 'task'] },
         { skill: "Package Management", text: "How do you manage Python dependencies and virtual environments in a team project?", expectedKeywords: ['pip', 'requirements.txt', 'pipenv', 'poetry', 'conda', 'virtualenv', 'dependency', 'version'] },
         { skill: "Behavioral", text: "Describe a situation where your code performed poorly on a large dataset. How did you optimize it?", expectedKeywords: ['profile', 'measure', 'generator', 'vector', 'pandas', 'memory', 'complexity'] }
      ],
      "Java Developer": [
         { skill: "Spring Framework", text: "Explain Dependency Injection in Spring Boot and why Inversion of Control is beneficial for enterprise apps.", expectedKeywords: ['ioc', 'autowired', 'bean', 'testability', 'loose coupling', 'container', 'manage'] },
         { skill: "JVM Memory Management", text: "How does Garbage Collection run in the JVM, and what causes memory leaks in Java?", expectedKeywords: ['heap', 'stack', 'system.gc', 'reference', 'mark', 'sweep', 'generation', 'eden'] },
         { skill: "Microservices", text: "What is your approach to ensuring transactional integrity across multiple Java microservices?", expectedKeywords: ['saga', '2pc', 'event', 'kafka', 'rollback', 'distributed', 'acid'] },
         { skill: "Design Patterns", text: "Explain the Singleton pattern and when you would use it in Java.", expectedKeywords: ['instance', 'static', 'thread safe', 'lazy', 'eager', 'enum', 'double checked'] },
         { skill: "Concurrency", text: "How do you handle thread safety and synchronization in a Java application?", expectedKeywords: ['synchronized', 'volatile', 'atomic', 'lock', 'concurrent', 'executor', 'future'] },
         { skill: "Testing", text: "How do you implement unit testing and integration testing in a Spring Boot application?", expectedKeywords: ['junit', 'mockito', 'spring test', '@test', 'assert', 'mock', 'integration'] },
         { skill: "Database", text: "Explain JPA/Hibernate and how it simplifies database operations in Java.", expectedKeywords: ['orm', 'entity', 'annotation', '@entity', 'repository', 'transaction', 'lazy', 'eager'] },
         { skill: "Performance", text: "How do you identify and resolve performance bottlenecks in a Java application?", expectedKeywords: ['profiler', 'jvm', 'heap dump', 'thread dump', 'memory leak', 'cpu', 'optimization'] },
         { skill: "Behavioral", text: "Tell me about a time you had a significant technical disagreement with a senior engineer. How was it resolved?", expectedKeywords: ['discuss', 'evidence', 'compromise', 'respect', 'listen', 'objective', 'data'] }
      ],
      "C++ Developer": [
         { skill: "Memory Safety", text: "Explain the concept of smart pointers in C++. When exactly would you use shared_ptr versus unique_ptr?", expectedKeywords: ['memory leak', 'ownership', 'reference count', 'std::move', 'destructor', 'raii', 'exclusive'] },
         { skill: "Concurrency", text: "How do you avoid race conditions and deadlocks in a massively multithreaded C++ application?", expectedKeywords: ['mutex', 'lock', 'atomic', 'std::thread', 'semaphore', 'sync', 'order'] },
         { skill: "STL Optimization", text: "When would you prefer using a std::vector over a std::list, considering cache locality?", expectedKeywords: ['contiguous', 'cache', 'miss', 'insertion', 'traversal', 'performance', 'allocate'] },
         { skill: "Templates", text: "Explain template metaprogramming in C++ and provide a practical use case.", expectedKeywords: ['compile time', 'generic', 'typename', 'specialization', 'constexpr', 'type traits', 'sfinae'] },
         { skill: "Modern C++", text: "How do lambda expressions and auto type deduction improve C++ code?", expectedKeywords: ['lambda', 'capture', 'auto', 'decltype', 'range', 'algorithm', 'functional'] },
         { skill: "Exception Safety", text: "How do you implement exception-safe code in C++?", expectedKeywords: ['throw', 'catch', 'noexcept', 'raii', 'strong', 'basic', 'nothrow', 'exception'] },
         { skill: "Performance", text: "How do you optimize C++ code for better performance?", expectedKeywords: ['profile', 'cache', 'inline', 'const', 'reference', 'move', 'optimization', 'benchmark'] },
         { skill: "Build Systems", text: "Explain the differences between Make, CMake, and modern build systems like Bazel.", expectedKeywords: ['makefile', 'cmake', 'ninja', 'bazel', 'dependency', 'cross platform', 'build', 'compile'] }
      ],
      "Data Analyst": [
         { skill: "Data Cleaning", text: "You receive a massive dataset with 30% missing values and inconsistent datetimes. Walk me through your preprocessing steps.", expectedKeywords: ['impute', 'drop', 'mean', 'median', 'pandas', 'regex', 'format', 'normalize'] },
         { skill: "SQL Queries", text: "Write the conceptual approach to finding the top 3 highest earning employees per department using SQL.", expectedKeywords: ['select', 'window', 'dense_rank', 'row_number', 'partition by', 'group by', 'join'] },
         { skill: "Data Storytelling", text: "How do you decide between using a scatter plot and a histogram when presenting anomalies to non-technical stakeholders?", expectedKeywords: ['trend', 'distribution', 'outlier', 'audience', 'dashboard', 'clarity', 'axis'] },
         { skill: "Statistics", text: "Explain the difference between correlation and causation, and how you would test for each.", expectedKeywords: ['correlation', 'causation', 'spurious', 'experiment', 'control', 'hypothesis', 'p-value', 'confidence'] },
         { skill: "Data Visualization", text: "How do you choose the right chart type for different data scenarios?", expectedKeywords: ['bar', 'line', 'pie', 'scatter', 'histogram', 'box plot', 'heatmap', 'time series'] },
         { skill: "Python for Data", text: "How do you handle large datasets in pandas that don't fit in memory?", expectedKeywords: ['chunk', 'dask', 'iterator', 'memory', 'streaming', 'batch', 'optimize', 'efficient'] },
         { skill: "Machine Learning Basics", text: "Explain overfitting and underfitting, and how you would detect and prevent them.", expectedKeywords: ['overfit', 'underfit', 'training', 'validation', 'test', 'cross validation', 'regularization', 'bias variance'] },
         { skill: "ETL Processes", text: "Design an ETL pipeline for processing customer transaction data.", expectedKeywords: ['extract', 'transform', 'load', 'pipeline', 'schedule', 'validate', 'monitor', 'error handling'] }
      ],
      "Full Stack Developer": [
         { skill: "System Architecture", text: "How do you design a scalable full-stack application from scratch, handling both frontend state and backend databases?", expectedKeywords: ['api', 'rest', 'graphql', 'database', 'sql', 'nosql', 'react', 'node', 'deploy'] },
         { skill: "Database Optimization", text: "When would you choose MongoDB over PostgreSQL for a new feature implementation?", expectedKeywords: ['relational', 'document', 'schema', 'acid', 'json', 'join', 'scale', 'flexibility'] },
         { skill: "Component Design", text: "Explain how you engineer reusable UI components while maintaining strict separation of concerns.", expectedKeywords: ['prop', 'storybook', 'style', 'logic', 'hook', 'dumb', 'smart', 'container'] },
         { skill: "Authentication", text: "How do you implement secure user authentication and authorization in a full-stack application?", expectedKeywords: ['jwt', 'oauth', 'session', 'bcrypt', 'role', 'permission', 'middleware', 'secure'] },
         { skill: "API Design", text: "Explain RESTful API design principles and when you might choose GraphQL instead.", expectedKeywords: ['rest', 'graphql', 'endpoint', 'resource', 'http', 'status code', 'versioning', 'documentation'] },
         { skill: "DevOps", text: "How do you set up monitoring and logging for a production full-stack application?", expectedKeywords: ['monitoring', 'logging', 'alert', 'dashboard', 'metrics', 'trace', 'error', 'performance'] },
         { skill: "Testing Strategy", text: "How do you implement comprehensive testing across frontend and backend?", expectedKeywords: ['unit', 'integration', 'e2e', 'api test', 'ui test', 'coverage', 'ci/cd', 'automation'] },
         { skill: "Security", text: "What security measures do you implement to protect a full-stack web application?", expectedKeywords: ['https', 'cors', 'helmet', 'sanitize', 'validation', 'rate limit', 'encryption', 'audit'] },
         { skill: "Performance", text: "How do you optimize both frontend and backend performance in a full-stack application?", expectedKeywords: ['cache', 'cdn', 'compression', 'lazy load', 'database index', 'query optimization', 'bundle', 'minify'] }
      ],
      "DevOps Engineer": [
         { skill: "CI/CD", text: "How do you design and implement a CI/CD pipeline for a microservices architecture?", expectedKeywords: ['jenkins', 'github actions', 'gitlab ci', 'pipeline', 'build', 'test', 'deploy', 'rollback'] },
         { skill: "Containerization", text: "Explain Docker containerization and orchestration with Kubernetes.", expectedKeywords: ['docker', 'container', 'image', 'kubernetes', 'pod', 'service', 'deployment', 'orchestration'] },
         { skill: "Infrastructure as Code", text: "How do you implement Infrastructure as Code using Terraform or CloudFormation?", expectedKeywords: ['terraform', 'cloudformation', 'infrastructure', 'code', 'version control', 'state', 'module', 'plan'] },
         { skill: "Monitoring", text: "What monitoring and alerting strategies do you implement for production systems?", expectedKeywords: ['prometheus', 'grafana', 'alertmanager', 'metrics', 'logs', 'tracing', 'dashboard', 'threshold'] },
         { skill: "Cloud Platforms", text: "How do you choose between AWS, Azure, and GCP for different use cases?", expectedKeywords: ['aws', 'azure', 'gcp', 'service', 'pricing', 'region', 'compliance', 'integration'] },
         { skill: "Security", text: "How do you implement security best practices in a DevOps environment?", expectedKeywords: ['least privilege', 'secret management', 'network security', 'compliance', 'audit', 'encryption', 'access control'] }
      ],
      "Mobile Developer": [
         { skill: "React Native", text: "How do you manage state and navigation in a complex React Native application?", expectedKeywords: ['redux', 'context', 'navigation', 'stack', 'tab', 'screen', 'route', 'parameter'] },
         { skill: "Native Performance", text: "How do you optimize performance in a mobile application?", expectedKeywords: ['memory', 'battery', 'network', 'render', 'list', 'image', 'cache', 'optimization'] },
         { skill: "Platform Specific", text: "How do you handle platform-specific code and features in cross-platform development?", expectedKeywords: ['platform', 'ios', 'android', 'conditional', 'native module', 'bridge', 'permission', 'feature'] },
         { skill: "App Store", text: "What are the key considerations for publishing apps to App Store and Google Play?", expectedKeywords: ['guideline', 'review', 'metadata', 'screenshot', 'privacy', 'compliance', 'update', 'rating'] },
         { skill: "Testing", text: "How do you implement testing strategies for mobile applications?", expectedKeywords: ['unit test', 'integration', 'ui test', 'device', 'emulator', 'automation', 'beta', 'crash'] }
      ],
      "Cloud Engineer": [
         { skill: "Cloud Architecture", text: "How do you design a highly available and scalable cloud architecture?", expectedKeywords: ['availability zone', 'load balancer', 'auto scaling', 'cdn', 'database', 'cache', 'microservices'] },
         { skill: "Serverless", text: "When would you choose serverless computing over traditional servers?", expectedKeywords: ['lambda', 'function', 'event driven', 'cost', 'scale', 'maintenance', 'cold start', 'timeout'] },
         { skill: "Networking", text: "How do you design secure network architecture in the cloud?", expectedKeywords: ['vpc', 'subnet', 'security group', 'nacl', 'route table', 'vpn', 'direct connect', 'firewall'] },
         { skill: "Cost Optimization", text: "How do you optimize cloud costs while maintaining performance?", expectedKeywords: ['reserved instance', 'spot instance', 'auto scaling', 'storage class', 'monitor', 'budget', 'right size'] },
         { skill: "Disaster Recovery", text: "How do you implement disaster recovery and backup strategies in the cloud?", expectedKeywords: ['backup', 'replication', 'failover', 'recovery time', 'recovery point', 'multi region', 'test'] }
      ]
    };

    let qList = [];

    // Prioritize high-fidelity job specific questions if they exist in our database
    if (selectedJob && jobSpecificScenarios[selectedJob]) {
        qList = jobSpecificScenarios[selectedJob];
    } else {
        // Fallback procedural generation for undefined roles
        const keywordMap = {
          'react': ['component', 'state', 'props', 'hook', 'dom', 'lifecycle', 'effect'],
          'javascript': ['closure', 'promise', 'async', 'await', 'event loop', 'callback'],
          'python': ['dictionary', 'list', 'tuple', 'generator', 'django', 'flask', 'pandas'],
          'java': ['jvm', 'object', 'class', 'inheritance', 'polymorphism', 'interface'],
          'c++': ['pointer', 'memory', 'reference', 'oop', 'stl', 'vector'],
          'sql': ['join', 'index', 'select', 'where', 'group by', 'normalize'],
          'aws': ['ec2', 's3', 'lambda', 'cloud', 'iam', 'vpc'],
          'docker': ['container', 'image', 'volume', 'compose', 'network']
        };

        const targetSkills = requiredSkills.slice(0, 3);
        targetSkills.forEach(skill => {
           const lowerSkill = skill.toLowerCase();
           let expected = keywordMap[lowerSkill] || ['implement', 'optimize', 'debug', 'build', 'framework', 'data', 'deploy'];
           
           qList.push({
              skill: skill,
              text: `Can you describe a challenging scenario where you had to implement ${skill}? What technical concepts were crucial to your solution?`,
              expectedKeywords: expected
           });
        });

        qList.push({
           skill: 'Behavioral',
           text: `As a ${selectedJob}, prioritizing tasks under tight deadlines is critical. Tell me about a time you had to pivot a technical project due to changing requirements.`,
           expectedKeywords: ['agile', 'communicate', 'team', 'adapt', 'prioritize', 'scrum', 'time', 'manage']
        });
    }

    // Apply Job Level Scaling with adaptive difficulty
    // User requested long-lasting interview covering ALL main topics and skills
    let finalQuestions = qList;

    if (jobLevel === 'Senior') {
       // Senior: Full array + extra Architecture question
       finalQuestions = [...qList, {
          skill: 'System Architecture',
          text: `As a Senior ${selectedJob}, how do you evaluate and implement massive architectural refactors without breaking backward compatibility or halting feature delivery?`,
          expectedKeywords: ['strangler', 'microservices', 'backward', 'versioning', 'feature flag', 'canary', 'blue green', 'ci/cd', 'test']
       }];
    }

    // Always ensure Behavioral is at the end if it exists in the original list
    const behavioral = qList.find(q => q.skill === 'Behavioral');
    if (behavioral && !finalQuestions.some(q => q.skill === 'Behavioral')) {
        finalQuestions.push(behavioral);
    }

    // Add adaptive questions based on performance (this will be updated during interview)
    setInterviewQuestions(finalQuestions);
  }, [selectedJob, requiredSkills, jobLevel]);

  // Generate follow-up questions dynamically based on user's exact missing keywords
  const generateFollowUpQuestion = (currentQuestion, userAnswer, score, analysis) => {
    if (score >= 80) return null; // No follow-up needed for strong answers

    const missed = currentQuestion.expectedKeywords.filter(k => !analysis.found.includes(k));
    
    if (missed.length > 0) {
      const targetConcept = missed[0].toUpperCase();
      const prompts = [
        `You've captured some good points, but could you elaborate specifically on how '${targetConcept}' fits into this scenario?`,
        `That's a start. How would you incorporate the concept of '${targetConcept}' to solve this?`,
        `What role does '${targetConcept}' play in your technical approach here?`,
        `Can you specify why understanding '${targetConcept}' might be absolutely critical in this context?`,
        `If you had to strictly integrate '${targetConcept}' into your architecture/answer, how would your implementation change?`
      ];
      return prompts[Math.floor(Math.random() * prompts.length)];
    }
    
    return "Could you provide a more detailed technical example from your experience directly related to your previous point?";
  };

      // Analyze main question answers
  const analyzeMainAnswer = (question, answer) => {
    const answerText = answer.toLowerCase();
    let foundKeywords = [];
    question.expectedKeywords.forEach(kw => {
      if (answerText.includes(kw.toLowerCase())) {
        foundKeywords.push(kw);
      }
    });

    let score = (foundKeywords.length / Math.min(3, question.expectedKeywords.length)) * 100;
    if (score > 100) score = 100;

    let feedback = "";
    if (score >= 80) {
      feedback = `Excellent! You demonstrated strong technical knowledge by mentioning key concepts like ${foundKeywords.slice(0, 2).join(' and ')}. This shows you understand the core principles well.`;
    } else if (score > 0) {
      const missed = question.expectedKeywords.filter(k => !foundKeywords.includes(k));
      feedback = `Good start! You touched on ${foundKeywords[0] || 'some relevant concepts'}, but a more comprehensive answer would typically include ${missed.slice(0, 2).join(' and ')} to fully address the technical requirements.`;
    } else {
      const missed = question.expectedKeywords.slice(0, 3);
      feedback = `I see you're thinking about this differently. In technical interviews, we typically look for discussion of concepts like ${missed.join(', ')} to demonstrate deep understanding of the topic.`;
    }

    return { feedback, score, found: foundKeywords, expected: question.expectedKeywords };
  };

  // Analyze follow-up question answers
  const analyzeFollowUpAnswer = (followUp, answer) => {
    const answerText = answer.toLowerCase();
    const qualityIndicators = [
      'example', 'experience', 'challenge', 'solution', 'approach', 'implement',
      'debug', 'optimize', 'handle', 'manage', 'design', 'architecture'
    ];

    let qualityScore = 0;
    qualityIndicators.forEach(indicator => {
      if (answerText.includes(indicator)) qualityScore += 10;
    });

    const hasSpecificity = /\b\d+\b|\b[a-z]+\.[a-z]+\b|\bfunction\b|\bclass\b|\bmethod\b/i.test(answer);
    if (hasSpecificity) qualityScore += 20;

    qualityScore = Math.min(qualityScore, 100);

    let feedback = "";
    if (qualityScore >= 70) {
      feedback = "Great follow-up! Your answer shows practical understanding and specific technical knowledge. This level of detail is exactly what interviewers are looking for.";
    } else if (qualityScore >= 40) {
      feedback = "Good effort on the follow-up. Try to include more specific examples or technical details next time to strengthen your answer.";
    } else {
      feedback = "This follow-up could be more detailed. Consider providing specific examples, code snippets, or technical approaches to demonstrate your expertise.";
    }

    return { feedback, score: qualityScore };
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const currentInput = input;
    setInput('');
    // Clear real-time feedback immediately
    setRealTimeFeedback(null);

    // Add user message
    const userMsg = { sender: 'user', text: currentInput };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    let aiFeedbackText = "";
    let shouldAskFollowUp = false;
    let followUpQuestion = null;

    // Handle follow-up questions
    if (currentFollowUp) {
      // Analyze follow-up answer
      const followUpAnalysis = analyzeFollowUpAnswer(currentFollowUp, currentInput);
      aiFeedbackText = followUpAnalysis.feedback;
      
      // Update conversation history
      setConversationHistory(prev => [...prev, {
        question: currentFollowUp.question,
        answer: currentInput,
        analysis: followUpAnalysis
      }]);
      
      setCurrentFollowUp(null);
    } else {
      // Handle main question analysis
      if (qCount > 0 && qCount <= interviewQuestions.length) {
        const currentQ = interviewQuestions[qCount - 1];
        const analysis = analyzeMainAnswer(currentQ, currentInput);
        aiFeedbackText = analysis.feedback;
        
        // Check if we should ask a follow-up for deep real-time interaction
        if (analysis.score < 80) {
          followUpQuestion = generateFollowUpQuestion(currentQ, currentInput, analysis.score, analysis);
          shouldAskFollowUp = !!followUpQuestion;
        }

        setUserResults(prev => [...prev, {
          skill: currentQ.skill,
          question: currentQ.text,
          answer: currentInput,
          found: analysis.found,
          expected: analysis.expected,
          score: analysis.score
        }]);

        // Add bonus question if performing well
        if (analysis.score >= 80 && userResults.length >= 2) {
          const bonusQuestions = {
            "React Architecture": { skill: "Advanced React", text: "How would you implement a complex state management solution for a large-scale React application?", expectedKeywords: ['redux', 'context', 'zustand', 'recoil', 'mobx', 'middleware', 'selectors', 'actions'] },
            "Python Developer": { skill: "Advanced Python", text: "Explain Python's memory management and garbage collection mechanism.", expectedKeywords: ['reference counting', 'generational', 'cyclic', 'gc', 'memory', 'heap', 'stack', 'arena'] },
            "Java Developer": { skill: "Advanced Java", text: "How do you implement the Observer pattern in Java and when would you use it?", expectedKeywords: ['observable', 'observer', 'listener', 'callback', 'event', 'notify', 'update', 'pattern'] }
          };

          const bonusQ = bonusQuestions[selectedJob];
          if (bonusQ && !interviewQuestions.some(q => q.skill === bonusQ.skill)) {
            setInterviewQuestions(prev => [...prev, bonusQ]);
          }
        }
      } else {
        aiFeedbackText = "Great, let's dive right in!";
      }
    }

    const nextQCount = currentFollowUp ? qCount : qCount + 1;
    if (!currentFollowUp) setQCount(nextQCount);

    // Generate immediate AI responses without setTimeout delays
    let newMessages = [{ sender: 'ai', text: aiFeedbackText }];
    
    if (shouldAskFollowUp && followUpQuestion) {
      setCurrentFollowUp({ question: followUpQuestion, skill: interviewQuestions[qCount - 1].skill });
      newMessages.push({ sender: 'ai', text: followUpQuestion });
    } else if (nextQCount <= interviewQuestions.length && !currentFollowUp) {
      newMessages.push({ sender: 'ai', text: interviewQuestions[nextQCount - 1].text });
    } else if (!shouldAskFollowUp) {
      newMessages.push({ sender: 'ai', text: "That concludes our technical screening. Let me compile your final report..." });
      setIsFinished(true);
    }
    
    setMessages(prev => [...prev, ...newMessages]);
    setIsTyping(false);
  };

  // Compile Final Report Data
  let overallScore = 0;
  let weakAreas = [];
  let feedbackSummary = "";
  let conversationInsights = [];

  if (isFinished && userResults.length > 0) {
    const sum = userResults.reduce((acc, curr) => acc + curr.score, 0);
    const followUpBonus = conversationHistory.length * 5; // Bonus for engaging with follow-ups
    overallScore = Math.min(Math.round(sum / userResults.length + followUpBonus), 100);
    weakAreas = userResults.filter(r => r.score <= 50);

    // Generate conversation insights
    conversationInsights = conversationHistory.map(conv => ({
      skill: 'Follow-up',
      question: conv.question,
      answer: conv.answer,
      feedback: conv.analysis.feedback,
      score: conv.analysis.score
    }));

    if (overallScore >= 85) {
      feedbackSummary = `Outstanding performance! Your technical depth and ability to engage in detailed follow-up discussions demonstrate ${jobLevel} level expertise. You effectively communicated complex concepts and showed strong problem-solving skills throughout our conversation.`;
    } else if (overallScore >= 70) {
      feedbackSummary = `Strong performance with room for growth. You showed solid technical knowledge and good communication skills. The follow-up discussions revealed areas where you can provide more specific examples and technical details to reach the next level.`;
    } else if (overallScore >= 50) {
      feedbackSummary = `Good foundational knowledge, but needs development. Your answers showed basic understanding, but lacked the technical depth and specific examples expected for a ${jobLevel} ${selectedJob} role. Focus on the highlighted areas and practice providing detailed, technical responses.`;
    } else {
      feedbackSummary = `Significant gaps in technical knowledge and communication. Your responses lacked the technical terminology and detailed explanations required for a ${jobLevel} ${selectedJob} position. We strongly recommend completing your personalized roadmap and practicing technical interviews extensively.`;
    }
  }

  if (isFinished) {
    return (
      <div className="flex-grow flex flex-col p-6 max-w-5xl mx-auto w-full">
        <div className="mb-6">
          <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
            <ArrowLeft size={18} /> Back to Dashboard
          </button>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-10 rounded-3xl border border-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
            <div className="w-32 h-32 rounded-full border-8 border-slate-50 bg-white shadow-sm flex items-center justify-center shrink-0 relative overflow-hidden">
               <div className="absolute inset-0 bg-brand-500 opacity-10"></div>
               <div className="text-center relative z-10">
                  <div className="text-4xl font-black text-brand-700">{overallScore}%</div>
                  <div className="text-xs uppercase font-bold text-brand-500 tracking-wider">Score</div>
               </div>
            </div>

            <div>
              <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Interview Analysis Report</h1>
              <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                Your answers have been heuristically analyzed for deep technical terminology and structural thoroughness against industry expectations for a <span className="font-bold text-brand-600">{jobLevel} {selectedJob}</span> role.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 shadow-sm">
             <h3 className="text-lg font-bold text-slate-800 mb-2">AI Interviewer Feedback</h3>
             <p className="text-slate-700 leading-relaxed font-medium">{feedbackSummary}</p>
             {conversationHistory.length > 0 && (
               <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                 <h4 className="text-sm font-bold text-blue-800 mb-2">Follow-up Engagement</h4>
                 <p className="text-blue-700 text-sm">You engaged in {conversationHistory.length} follow-up discussion{conversationHistory.length > 1 ? 's' : ''}, demonstrating your ability to dive deeper into technical topics.</p>
               </div>
             )}
          </div>

          {weakAreas.length > 0 ? (
            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 mb-8 shadow-sm">
               <h3 className="text-xl font-bold text-rose-800 mb-4 flex items-center gap-2">
                 <AlertTriangle size={24} /> Critical Areas for Improvement
               </h3>
               <p className="text-rose-600 font-medium mb-6">
                 Your explanations lacked standard terminology and technical depth in the following areas. Review the exact concepts you missed below:
               </p>

               <div className="space-y-6">
                 {weakAreas.map((weak, i) => {
                    const missedWords = weak.expected.filter(kw => !weak.found.includes(kw));
                    return (
                      <div key={i} className="bg-white rounded-xl p-5 border border-rose-100/50 shadow-sm relative overflow-hidden group">
                         <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-rose-400 to-rose-500"></div>
                         <h4 className="font-extrabold text-slate-800 text-lg mb-2 capitalize">{weak.skill}</h4>
                         <p className="text-sm text-slate-500 mb-4 italic">"{weak.question}"</p>
                         
                         <div className="flex flex-wrap gap-4 mt-2">
                            <div className="flex-1 bg-slate-50 rounded-lg p-3 border border-slate-100">
                               <p className="text-xs font-bold text-slate-400 uppercase mb-2">You Used</p>
                               {weak.found.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {weak.found.map(w => <span key={w} className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">{w}</span>)}
                                  </div>
                               ) : <span className="text-xs text-slate-400 italic">No strong technical keywords detected.</span>}
                            </div>

                            <div className="flex-1 bg-rose-50/50 rounded-lg p-3 border border-rose-100/50">
                               <p className="text-xs font-bold text-rose-400 uppercase mb-2">You Forgot to Mention</p>
                               <div className="flex flex-wrap gap-1">
                                 {missedWords.slice(0, 5).map(w => <span key={w} className="px-2 py-1 bg-rose-100 text-rose-700 rounded text-xs font-bold">{w}</span>)}
                                 {missedWords.length > 5 && <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded text-xs font-bold">+{missedWords.length - 5} more</span>}
                               </div>
                            </div>
                         </div>
                      </div>
                    )
                 })}
               </div>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 mb-8 flex items-center gap-4 shadow-sm">
               <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle size={24} />
               </div>
               <div>
                  <h3 className="font-bold text-emerald-800 text-lg">Phenomenal Interview!</h3>
                  <p className="text-emerald-700">You successfully utilized a dense amount of technical terminology across all skill questions. You are absolutely ready for this role.</p>
               </div>
            </div>
          )}

          {conversationInsights.length > 0 && (
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8 shadow-sm">
               <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                 <Bot size={24} /> Follow-up Discussions
               </h3>
               <p className="text-blue-700 font-medium mb-6">
                 Your responses to follow-up questions showed your ability to engage in deeper technical conversations:
               </p>

               <div className="space-y-4">
                 {conversationInsights.map((conv, i) => (
                   <div key={i} className="bg-white rounded-xl p-5 border border-blue-100/50 shadow-sm">
                     <h4 className="font-bold text-slate-800 text-base mb-2">Follow-up: {conv.question}</h4>
                     <p className="text-sm text-slate-600 mb-3 italic">"{conv.answer}"</p>
                     <div className="flex items-center gap-2">
                       <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                         {conv.score}% Quality
                       </div>
                       <p className="text-sm text-blue-700">{conv.feedback}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          )}

          <div className="flex justify-center pt-4">
             <button onClick={() => navigate('/roadmap')} className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 transition-colors">
                Return to Roadmap
             </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col p-6 max-w-4xl mx-auto w-full h-[calc(100vh-80px)]">
      <div className="mb-4">
        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors font-medium">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
      </div>

      <div className="flex-grow flex flex-col glass-panel rounded-3xl overflow-hidden shadow-2xl border border-white/50 relative">
        
        {/* Chat Header */}
        <div className="bg-white/80 backdrop-blur-sm p-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white shadow-sm">
                <Bot size={24} />
              </div>
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">AI Hiring Manager</h3>
              <p className="text-sm text-green-600 font-medium tracking-wide">Online</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="hidden sm:flex bg-slate-100 rounded-lg p-1 border border-slate-200 shadow-inner">
               {['Junior', 'Mid-Level', 'Senior'].map(lvl => (
                 <button
                   key={lvl}
                   onClick={() => setJobLevel(lvl)}
                   disabled={qCount > 0}
                   className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${jobLevel === lvl ? 'bg-white text-slate-800 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-700'} disabled:opacity-50 disabled:cursor-not-allowed`}
                 >
                   {lvl}
                 </button>
               ))}
             </div>
             <div className="px-4 py-1.5 bg-brand-50 text-brand-700 rounded-lg text-sm font-bold border border-brand-100 hidden sm:block">
               {selectedJob || 'Mock Interview'}
             </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6 flex flex-col scroll-smooth">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}
              >
                <div className={`w-10 h-10 rounded-full flex shrink-0 items-center justify-center shadow-sm ${msg.sender === 'user' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  {msg.sender === 'user' ? <UserIcon size={18} /> : <Bot size={20} />}
                </div>
                
                <div className={`p-4 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-slate-800 text-white rounded-tr-sm' 
                    : 'bg-white border border-slate-100 text-slate-700 rounded-tl-sm'
                }`}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 max-w-[80%] self-start">
              <div className="w-10 h-10 rounded-full flex shrink-0 items-center justify-center bg-slate-100 text-slate-700 shadow-sm">
                <Bot size={20} />
              </div>
              <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-2">
                <div className="flex space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-white/90 backdrop-blur-md border-t border-slate-100">
          {realTimeFeedback && (
            <div className="mb-3 flex items-center gap-2 text-sm">
              <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                realTimeFeedback.strength === 'strong' ? 'bg-green-100 text-green-700' :
                realTimeFeedback.strength === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                'bg-slate-100 text-slate-600'
              }`}>
                {realTimeFeedback.matched.length}/{realTimeFeedback.total} key concepts
              </div>
              <span className="text-slate-600">
                Detected: {realTimeFeedback.matched.slice(0, 3).join(', ')}
                {realTimeFeedback.matched.length > 3 && '...'}
              </span>
            </div>
          )}
          <div className="flex gap-3 relative max-w-4xl mx-auto">
            <input 
              type="text" 
              value={input}
              onChange={handleInputChange}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Type your answer utilizing strong technical terminology..."
              className="flex-grow bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent shadow-inner text-slate-700"
              disabled={isTyping}
            />
            <button 
              onClick={handleSend}
              disabled={isTyping || !input.trim()}
              className="px-6 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white rounded-2xl transition-colors shadow-md flex items-center justify-center"
            >
              <Send size={20} className="translate-x-[-1px] translate-y-[1px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
