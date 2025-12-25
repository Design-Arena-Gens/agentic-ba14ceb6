'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle2, Calendar, Lightbulb, ArrowRight, RefreshCw } from 'lucide-react';
import { Role } from '@/app/page';

interface ResultsDashboardProps {
  data: any;
  role: Role;
  onRestart: () => void;
}

export default function ResultsDashboard({ data, role, onRestart }: ResultsDashboardProps) {
  const roleNames = {
    backend: 'Backend Developer',
    web: 'Web Developer',
    'ml-ai': 'Machine Learning / AI Engineer'
  };

  return (
    <section className="min-h-screen px-4 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Your Skill Analysis
          </h2>
          <p className="text-xl text-[var(--text-muted)] mb-8">
            For {roleNames[role as keyof typeof roleNames]} Role
          </p>
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg hover:border-indigo-500/50 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Start New Analysis
          </button>
        </motion.div>

        {/* Readiness Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <div className="bg-gradient-card border border-[var(--border)] rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Internship Readiness Score</h3>
                <p className="text-[var(--text-muted)] mb-4">
                  Based on industry expectations for entry-level positions
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-4 bg-[var(--card-bg)] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.score}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full ${
                        data.score >= 70 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        data.score >= 50 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                        'bg-gradient-to-r from-red-500 to-pink-500'
                      }`}
                    ></motion.div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="var(--card-bg)"
                    strokeWidth="12"
                    fill="none"
                  />
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: '440', strokeDashoffset: '440' }}
                    animate={{ strokeDashoffset: `${440 - (440 * data.score) / 100}` }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold">{data.score}%</div>
                    <div className="text-sm text-[var(--text-muted)]">Ready</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skills Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {/* Strong Skills */}
          <div className="bg-gradient-card border border-[var(--border)] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-xl font-bold">Strong Skills</h3>
            </div>
            <div className="space-y-2">
              {data.strongSkills.map((skill: string) => (
                <div key={skill} className="flex items-center gap-2 text-[var(--text-muted)]">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weak Skills */}
          <div className="bg-gradient-card border border-[var(--border)] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold">Needs Improvement</h3>
            </div>
            <div className="space-y-2">
              {data.weakSkills.map((skill: string) => (
                <div key={skill} className="flex items-center gap-2 text-[var(--text-muted)]">
                  <TrendingDown className="w-4 h-4 text-yellow-400" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="bg-gradient-card border border-[var(--border)] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-xl font-bold">Missing Skills</h3>
            </div>
            <div className="space-y-2">
              {data.missingSkills.slice(0, 4).map((skill: string) => (
                <div key={skill} className="flex items-center gap-2 text-[var(--text-muted)]">
                  <div className="w-4 h-4 rounded-full border-2 border-red-400"></div>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Learning Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-6 h-6 text-[var(--primary)]" />
            <h3 className="text-3xl font-bold">Your Learning Roadmap</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 30 Days */}
            <div className="bg-gradient-card border border-[var(--border)] rounded-2xl p-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  30 Days
                </div>
                <p className="text-[var(--text-muted)]">Foundation Building</p>
              </div>
              <div className="space-y-4">
                {data.roadmap['30days'].map((week: any) => (
                  <div key={week.week} className="border-l-2 border-[var(--primary)] pl-4">
                    <div className="font-semibold text-sm text-[var(--primary)] mb-1">Week {week.week}</div>
                    <div className="font-bold mb-2">{week.focus}</div>
                    <ul className="space-y-1 text-sm text-[var(--text-muted)]">
                      {week.tasks.map((task: string, i: number) => (
                        <li key={i}>• {task}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 60 Days */}
            <div className="bg-gradient-card border border-[var(--border)] rounded-2xl p-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  60 Days
                </div>
                <p className="text-[var(--text-muted)]">Skill Advancement</p>
              </div>
              <div className="space-y-4">
                {data.roadmap['60days'].map((week: any) => (
                  <div key={week.week} className="border-l-2 border-[var(--secondary)] pl-4">
                    <div className="font-semibold text-sm text-[var(--secondary)] mb-1">Week {week.week}</div>
                    <div className="font-bold mb-2">{week.focus}</div>
                    <ul className="space-y-1 text-sm text-[var(--text-muted)]">
                      {week.tasks.map((task: string, i: number) => (
                        <li key={i}>• {task}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 90 Days */}
            <div className="bg-gradient-card border border-[var(--border)] rounded-2xl p-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">
                  90 Days
                </div>
                <p className="text-[var(--text-muted)]">Internship Ready</p>
              </div>
              <div className="space-y-4">
                {data.roadmap['90days'].map((week: any) => (
                  <div key={week.week} className="border-l-2 border-[var(--accent)] pl-4">
                    <div className="font-semibold text-sm text-[var(--accent)] mb-1">Week {week.week}</div>
                    <div className="font-bold mb-2">{week.focus}</div>
                    <ul className="space-y-1 text-sm text-[var(--text-muted)]">
                      {week.tasks.map((task: string, i: number) => (
                        <li key={i}>• {task}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Project Ideas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="w-6 h-6 text-[var(--accent)]" />
            <h3 className="text-3xl font-bold">Portfolio-Ready Projects</h3>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {data.projects.map((project: any, index: number) => (
              <div
                key={index}
                className="bg-gradient-card border border-[var(--border)] rounded-2xl p-8 hover:border-indigo-500/50 transition-all"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h4 className="text-2xl font-bold">{project.title}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        project.difficulty === 'Advanced'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {project.difficulty}
                      </span>
                    </div>
                    <p className="text-[var(--text-muted)] mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech: string) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-start gap-2 p-4 bg-[var(--card-bg)] rounded-lg border border-green-500/20">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-sm mb-1 text-green-400">Portfolio Impact</div>
                        <p className="text-sm text-[var(--text-muted)]">{project.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center bg-gradient-card border border-[var(--border)] rounded-2xl p-12"
        >
          <h3 className="text-3xl font-bold mb-4">
            Ready to Execute Your Plan?
          </h3>
          <p className="text-xl text-[var(--text-muted)] mb-8 max-w-2xl mx-auto">
            You now have a clear roadmap to internship success. Start with Week 1 and build consistently.
            Your future self will thank you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-gradient-primary rounded-lg font-semibold text-lg flex items-center gap-2 mx-auto hover:opacity-90 transition-all shadow-lg shadow-indigo-500/30">
              Save My Roadmap
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onRestart}
              className="px-8 py-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg font-semibold text-lg hover:border-indigo-500/50 transition-all"
            >
              Analyze Another Role
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
