'use client';

import { motion } from 'framer-motion';
import { Database, Globe, Brain, CheckCircle2, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Role } from '@/app/page';

interface RoleSelectorProps {
  onSelectRole: (role: Role) => void;
}

const roles = [
  {
    id: 'backend' as Role,
    title: 'Backend Developer',
    icon: Database,
    description: 'Build scalable server-side applications and APIs',
    techStack: ['Node.js', 'Python', 'Go', 'SQL', 'Redis', 'Docker'],
    demand: 'High Demand',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'web' as Role,
    title: 'Web Developer',
    icon: Globe,
    description: 'Create modern, responsive web applications',
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'REST APIs'],
    demand: 'Very High Demand',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'ml-ai' as Role,
    title: 'Machine Learning / AI',
    icon: Brain,
    description: 'Develop intelligent systems and ML models',
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP'],
    demand: 'Growing Rapidly',
    color: 'from-emerald-500 to-teal-500'
  }
];

export default function RoleSelector({ onSelectRole }: RoleSelectorProps) {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [hoveredRole, setHoveredRole] = useState<Role>(null);

  const handleConfirm = () => {
    if (selectedRole) {
      onSelectRole(selectedRole);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your Target Role
          </h2>
          <p className="text-xl text-[var(--text-muted)]">
            We'll analyze your skills against industry requirements for this role
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedRole(role.id)}
              onMouseEnter={() => setHoveredRole(role.id)}
              onMouseLeave={() => setHoveredRole(null)}
              className={`relative cursor-pointer rounded-2xl p-8 border-2 transition-all ${
                selectedRole === role.id
                  ? 'border-transparent bg-gradient-card shadow-lg shadow-indigo-500/20'
                  : 'border-[var(--border)] hover:border-indigo-500/50'
              }`}
            >
              {/* Selected indicator */}
              {selectedRole === role.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center"
                >
                  <CheckCircle2 className="w-5 h-5" />
                </motion.div>
              )}

              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-6`}>
                <role.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold mb-2">{role.title}</h3>
              <p className="text-[var(--text-muted)] mb-4">{role.description}</p>

              {/* Demand Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card-bg)] border border-[var(--border)] text-sm mb-6">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                {role.demand}
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                  Core Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {role.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Effect */}
              {hoveredRole === role.id && selectedRole !== role.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 pointer-events-none"
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Confirm Button */}
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <button
              onClick={handleConfirm}
              className="group px-8 py-4 bg-gradient-primary rounded-lg font-semibold text-lg flex items-center gap-2 mx-auto hover:opacity-90 transition-all shadow-lg shadow-indigo-500/30"
            >
              Start Analysis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
