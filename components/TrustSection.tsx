'use client';

import { motion } from 'framer-motion';
import { Target, TrendingUp, Briefcase, GraduationCap } from 'lucide-react';

export default function TrustSection() {
  const painPoints = [
    {
      icon: Target,
      title: 'No Interview Calls',
      problem: 'You apply to 50+ internships but hear nothing back',
      solution: 'Identify exactly what recruiters are looking for'
    },
    {
      icon: TrendingUp,
      title: 'Skill Confusion',
      problem: 'You don\'t know which technologies to learn next',
      solution: 'Get a prioritized, role-specific learning path'
    },
    {
      icon: Briefcase,
      title: 'Weak Portfolio',
      problem: 'Your projects don\'t stand out or show real skills',
      solution: 'Build projects that directly impress recruiters'
    },
    {
      icon: GraduationCap,
      title: 'Wasted Effort',
      problem: 'You learn random things without clear direction',
      solution: 'Focus only on internship-critical skills'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Final-Year Students Struggle
          </h2>
          <p className="text-xl text-[var(--text-muted)] max-w-3xl mx-auto">
            It's not about intelligence or effort. It's about having the right strategy
            and knowing exactly where to focus your energy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-card border border-[var(--border)] rounded-2xl p-8 hover:border-indigo-500/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <point.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                  <p className="text-red-400 mb-3 text-sm">❌ {point.problem}</p>
                  <p className="text-green-400 text-sm">✓ {point.solution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center bg-gradient-card border border-[var(--border)] rounded-2xl p-12"
        >
          <h3 className="text-3xl font-bold mb-4">
            Built by Engineers, For Engineers
          </h3>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
            We've been in your shoes. We know the confusion, the rejections, and the frustration
            of not knowing what to learn. This tool gives you what we wish we had: clear direction,
            personalized guidance, and a concrete plan to land your dream internship.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
