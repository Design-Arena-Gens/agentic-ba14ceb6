'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, CheckCircle2 } from 'lucide-react';
import { Role } from '@/app/page';

interface AnalysisFlowProps {
  cvFile: File;
  role: Role;
  onComplete: (data: any) => void;
}

const analysisSteps = [
  { id: 1, message: 'Parsing CV content...', duration: 2000 },
  { id: 2, message: 'Extracting skills and experience...', duration: 2500 },
  { id: 3, message: 'Comparing with industry requirements...', duration: 2000 },
  { id: 4, message: 'Identifying skill gaps...', duration: 2500 },
  { id: 5, message: 'Generating personalized roadmap...', duration: 2000 },
  { id: 6, message: 'Preparing project recommendations...', duration: 1500 }
];

export default function AnalysisFlow({ cvFile, role, onComplete }: AnalysisFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    if (currentStep < analysisSteps.length) {
      const timer = setTimeout(() => {
        setCompletedSteps([...completedSteps, currentStep]);
        setCurrentStep(currentStep + 1);
      }, analysisSteps[currentStep].duration);

      return () => clearTimeout(timer);
    } else {
      // Analysis complete, generate mock data
      setTimeout(() => {
        const mockData = generateMockAnalysisData(role);
        onComplete(mockData);
      }, 1000);
    }
  }, [currentStep]);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-3xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-primary flex items-center justify-center">
            <Terminal className="w-10 h-10 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Analyzing Your Profile
          </h2>
          <p className="text-xl text-[var(--text-muted)]">
            Our AI is processing your CV against industry standards...
          </p>
        </motion.div>

        {/* Terminal-style output */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-[#0d1117] border border-[var(--border)] rounded-xl p-8 font-mono text-sm shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[var(--border)]">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-[var(--text-muted)]">analysis_engine.exe</span>
          </div>

          <div className="space-y-3">
            <AnimatePresence>
              {analysisSteps.map((step, index) => (
                index <= currentStep && (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3"
                  >
                    {completedSteps.includes(index) ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin flex-shrink-0"></div>
                    )}
                    <span className={completedSteps.includes(index) ? 'text-green-400' : 'text-[var(--primary)]'}>
                      {step.message}
                    </span>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>

          {/* Progress Bar */}
          <div className="mt-8 pt-6 border-t border-[var(--border)]">
            <div className="flex justify-between text-xs text-[var(--text-muted)] mb-2">
              <span>Progress</span>
              <span>{Math.round((completedSteps.length / analysisSteps.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-[var(--card-bg)] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(completedSteps.length / analysisSteps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]"
              ></motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center text-sm text-[var(--text-muted)]"
        >
          This usually takes 15-20 seconds...
        </motion.div>
      </div>
    </section>
  );
}

// Generate mock analysis data based on role
function generateMockAnalysisData(role: Role) {
  const roleData = {
    backend: {
      score: 62,
      strongSkills: ['JavaScript', 'Node.js', 'Git', 'REST APIs'],
      weakSkills: ['Database Design', 'System Architecture', 'Testing'],
      missingSkills: ['Docker', 'Kubernetes', 'Redis', 'Message Queues', 'Microservices'],
      roadmap: {
        '30days': [
          { week: 1, focus: 'Docker Fundamentals', tasks: ['Learn containerization basics', 'Build and run containers', 'Docker Compose'] },
          { week: 2, focus: 'Database Deep Dive', tasks: ['PostgreSQL advanced queries', 'Database indexing', 'Query optimization'] },
          { week: 3, focus: 'Testing & TDD', tasks: ['Unit testing with Jest', 'Integration tests', 'Test coverage'] },
          { week: 4, focus: 'Redis & Caching', tasks: ['Redis basics', 'Caching strategies', 'Session management'] }
        ],
        '60days': [
          { week: 5, focus: 'System Design Basics', tasks: ['Scalability patterns', 'Load balancing', 'Database sharding'] },
          { week: 6, focus: 'Message Queues', tasks: ['RabbitMQ/Kafka basics', 'Pub/Sub patterns', 'Event-driven architecture'] },
          { week: 7, focus: 'Microservices', tasks: ['Service decomposition', 'API Gateway', 'Service communication'] },
          { week: 8, focus: 'CI/CD Pipeline', tasks: ['GitHub Actions', 'Automated testing', 'Deployment strategies'] }
        ],
        '90days': [
          { week: 9, focus: 'Advanced Architecture', tasks: ['CQRS pattern', 'Event sourcing', 'Distributed systems'] },
          { week: 10, focus: 'Kubernetes Basics', tasks: ['K8s fundamentals', 'Deployments & services', 'Scaling'] },
          { week: 11, focus: 'Monitoring & Logging', tasks: ['Prometheus/Grafana', 'Centralized logging', 'Error tracking'] },
          { week: 12, focus: 'Security Best Practices', tasks: ['Authentication/Authorization', 'API security', 'OWASP Top 10'] }
        ]
      },
      projects: [
        {
          title: 'Real-time Chat Application with Microservices',
          description: 'Build a scalable chat system using Node.js microservices, Redis for caching, and message queues for real-time communication',
          techStack: ['Node.js', 'Redis', 'RabbitMQ', 'Docker', 'PostgreSQL'],
          difficulty: 'Intermediate',
          impact: 'Demonstrates microservices architecture, real-time systems, and scalability - highly valued by backend recruiters'
        },
        {
          title: 'E-commerce API with Payment Integration',
          description: 'Create a RESTful API for an e-commerce platform with payment processing, inventory management, and order tracking',
          techStack: ['Node.js', 'PostgreSQL', 'Stripe API', 'Docker', 'Jest'],
          difficulty: 'Intermediate',
          impact: 'Shows business logic implementation, third-party integrations, and production-ready code quality'
        },
        {
          title: 'Task Queue System with Monitoring',
          description: 'Build a distributed task queue system with job scheduling, retry logic, and real-time monitoring dashboard',
          techStack: ['Node.js', 'Redis', 'Bull Queue', 'Prometheus', 'Grafana'],
          difficulty: 'Advanced',
          impact: 'Demonstrates system design skills, async processing, and observability - key for senior-level consideration'
        }
      ]
    },
    web: {
      score: 58,
      strongSkills: ['HTML', 'CSS', 'JavaScript', 'React Basics'],
      weakSkills: ['TypeScript', 'State Management', 'Performance Optimization'],
      missingSkills: ['Next.js', 'Server Components', 'Testing (Jest/Cypress)', 'Accessibility', 'SEO'],
      roadmap: {
        '30days': [
          { week: 1, focus: 'TypeScript Fundamentals', tasks: ['Type system basics', 'Interfaces & Types', 'Generics'] },
          { week: 2, focus: 'Next.js Essentials', tasks: ['App Router', 'Server/Client components', 'Routing & layouts'] },
          { week: 3, focus: 'State Management', tasks: ['Context API deep dive', 'Zustand/Redux basics', 'State patterns'] },
          { week: 4, focus: 'Styling at Scale', tasks: ['Tailwind CSS mastery', 'CSS-in-JS', 'Responsive design'] }
        ],
        '60days': [
          { week: 5, focus: 'Advanced Next.js', tasks: ['Server actions', 'API routes', 'Middleware'] },
          { week: 6, focus: 'Testing Fundamentals', tasks: ['Jest unit tests', 'React Testing Library', 'Component testing'] },
          { week: 7, focus: 'Performance Optimization', tasks: ['Code splitting', 'Lazy loading', 'Image optimization'] },
          { week: 8, focus: 'API Integration', tasks: ['REST API integration', 'Error handling', 'Loading states'] }
        ],
        '90days': [
          { week: 9, focus: 'E2E Testing', tasks: ['Cypress basics', 'Test scenarios', 'CI integration'] },
          { week: 10, focus: 'Accessibility (a11y)', tasks: ['WCAG guidelines', 'Screen readers', 'Keyboard navigation'] },
          { week: 11, focus: 'SEO & Meta Tags', tasks: ['Next.js metadata', 'Open Graph', 'Schema markup'] },
          { week: 12, focus: 'Deployment & Analytics', tasks: ['Vercel deployment', 'Google Analytics', 'Performance monitoring'] }
        ]
      },
      projects: [
        {
          title: 'SaaS Dashboard with Authentication',
          description: 'Build a complete SaaS dashboard with user auth, role-based access, and data visualization',
          techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'NextAuth.js', 'Prisma'],
          difficulty: 'Intermediate',
          impact: 'Shows full-stack capabilities, authentication flows, and modern React patterns - essential for web dev roles'
        },
        {
          title: 'Real-time Collaboration Tool',
          description: 'Create a collaborative workspace (like Notion/Figma) with real-time updates and rich text editing',
          techStack: ['Next.js', 'TypeScript', 'WebSockets', 'TipTap', 'Zustand'],
          difficulty: 'Advanced',
          impact: 'Demonstrates complex state management, real-time features, and advanced UI/UX - highly impressive to recruiters'
        },
        {
          title: 'E-commerce Storefront with CMS',
          description: 'Build a performant e-commerce site with headless CMS, payment integration, and admin panel',
          techStack: ['Next.js', 'Stripe', 'Sanity CMS', 'TypeScript', 'Tailwind'],
          difficulty: 'Intermediate',
          impact: 'Covers full e-commerce flow, CMS integration, and payments - directly applicable to many job openings'
        }
      ]
    },
    'ml-ai': {
      score: 55,
      strongSkills: ['Python', 'NumPy', 'Pandas', 'Basic ML concepts'],
      weakSkills: ['Deep Learning', 'Model Deployment', 'MLOps'],
      missingSkills: ['TensorFlow/PyTorch', 'NLP', 'Computer Vision', 'Model Serving', 'Cloud ML'],
      roadmap: {
        '30days': [
          { week: 1, focus: 'Python for ML', tasks: ['Advanced NumPy', 'Pandas optimization', 'Data preprocessing'] },
          { week: 2, focus: 'Scikit-learn Mastery', tasks: ['Classification algorithms', 'Feature engineering', 'Model evaluation'] },
          { week: 3, focus: 'TensorFlow Basics', tasks: ['Neural networks', 'Training loops', 'Keras API'] },
          { week: 4, focus: 'Deep Learning Foundations', tasks: ['CNNs basics', 'RNNs intro', 'Transfer learning'] }
        ],
        '60days': [
          { week: 5, focus: 'Computer Vision', tasks: ['Image classification', 'Object detection', 'OpenCV'] },
          { week: 6, focus: 'NLP Fundamentals', tasks: ['Text processing', 'Word embeddings', 'Transformers intro'] },
          { week: 7, focus: 'PyTorch Deep Dive', tasks: ['PyTorch tensors', 'Custom datasets', 'Training pipelines'] },
          { week: 8, focus: 'Model Optimization', tasks: ['Hyperparameter tuning', 'Model compression', 'Quantization'] }
        ],
        '90days': [
          { week: 9, focus: 'Advanced NLP', tasks: ['Hugging Face', 'Fine-tuning LLMs', 'RAG systems'] },
          { week: 10, focus: 'MLOps Basics', tasks: ['Model versioning', 'Experiment tracking (MLflow)', 'Model registry'] },
          { week: 11, focus: 'Model Deployment', tasks: ['FastAPI for ML', 'Docker containers', 'REST API serving'] },
          { week: 12, focus: 'Cloud ML', tasks: ['AWS SageMaker/GCP Vertex', 'Batch inference', 'Model monitoring'] }
        ]
      },
      projects: [
        {
          title: 'Document Intelligence System',
          description: 'Build an AI system that extracts, classifies, and summarizes information from documents using NLP',
          techStack: ['Python', 'Hugging Face', 'FastAPI', 'PostgreSQL', 'Docker'],
          difficulty: 'Advanced',
          impact: 'Shows practical NLP skills, API development, and production deployment - highly relevant for AI roles'
        },
        {
          title: 'Computer Vision Defect Detection',
          description: 'Create a CNN-based system for manufacturing defect detection with real-time inference',
          techStack: ['PyTorch', 'OpenCV', 'FastAPI', 'Docker', 'React'],
          difficulty: 'Intermediate',
          impact: 'Demonstrates CV expertise, model optimization, and full-stack AI deployment - valued in industry applications'
        },
        {
          title: 'Personalized Recommendation Engine',
          description: 'Build a scalable recommendation system using collaborative filtering and deep learning',
          techStack: ['Python', 'TensorFlow', 'Redis', 'FastAPI', 'PostgreSQL'],
          difficulty: 'Advanced',
          impact: 'Shows ML system design, scalability considerations, and business impact - critical for ML engineering roles'
        }
      ]
    }
  };

  return roleData[role as keyof typeof roleData] || roleData.backend;
}
