'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Target } from 'lucide-react';

interface HeroProps {
  onStartAnalysis: () => void;
}

export default function Hero({ onStartAnalysis }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-teal-500/20 via-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-card border border-[var(--border)] mb-8"
        >
          <Sparkles className="w-4 h-4 text-[var(--accent)]" />
          <span className="text-sm text-[var(--text-muted)]">AI-Powered Career Intelligence</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          Not Getting{' '}
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Internship Calls?
          </span>
          <br />
          Let AI Fix Your Skill Gap.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-[var(--text-muted)] mb-12 max-w-3xl mx-auto"
        >
          Get a personalized learning roadmap, portfolio-ready projects, and clear direction to land your dream internship.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <button
            onClick={onStartAnalysis}
            className="group relative px-8 py-4 bg-gradient-primary rounded-lg font-semibold text-lg flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
          >
            Analyze My CV
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg font-semibold text-lg hover:border-indigo-500/50 transition-all"
          >
            How It Works
          </button>
        </motion.div>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 px-6 py-4 bg-gradient-card border border-[var(--border)] rounded-lg">
            <Target className="w-6 h-6 text-[var(--primary)]" />
            <div className="text-left">
              <h3 className="font-semibold">Skill Gap Analysis</h3>
              <p className="text-sm text-[var(--text-muted)]">Know what you're missing</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-4 bg-gradient-card border border-[var(--border)] rounded-lg">
            <TrendingUp className="w-6 h-6 text-[var(--secondary)]" />
            <div className="text-left">
              <h3 className="font-semibold">30/60/90 Day Plan</h3>
              <p className="text-sm text-[var(--text-muted)]">Structured roadmap</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-4 bg-gradient-card border border-[var(--border)] rounded-lg">
            <Sparkles className="w-6 h-6 text-[var(--accent)]" />
            <div className="text-left">
              <h3 className="font-semibold">Project Ideas</h3>
              <p className="text-sm text-[var(--text-muted)]">Portfolio-ready work</p>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-20"
        >
          <div className="w-6 h-10 border-2 border-[var(--border)] rounded-full mx-auto flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full"
            ></motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
