'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

interface FinalCTAProps {
  onStartAnalysis: () => void;
}

export default function FinalCTA({ onStartAnalysis }: FinalCTAProps) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-gradient-card border border-[var(--border)] rounded-3xl p-12 md:p-16 text-center"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-primary mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">Free Analysis • No Credit Card</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Degree Isn't the Problem.
              <br />
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Your Skill Strategy Is.
              </span>
            </h2>

            {/* Description */}
            <p className="text-xl text-[var(--text-muted)] mb-10 max-w-2xl mx-auto">
              Stop guessing. Stop wasting time on irrelevant tutorials. Get a clear,
              AI-powered roadmap tailored to your skills and target role.
            </p>

            {/* CTA Button */}
            <button
              onClick={onStartAnalysis}
              className="group px-10 py-5 bg-gradient-primary rounded-xl font-bold text-xl flex items-center gap-3 mx-auto hover:opacity-90 transition-all shadow-2xl shadow-indigo-500/40 hover:shadow-indigo-500/60"
            >
              Start Skill Gap Analysis
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Social Proof / Trust */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span>Instant Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span>Privacy Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span>Role-Specific Guidance</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
