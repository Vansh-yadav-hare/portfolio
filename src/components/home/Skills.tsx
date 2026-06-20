'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { skills } from '@/data/skills';
import SpotlightCard from './SpotlightCard';

export default function Skills() {
  // Get all unique categories
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 12 }
    }
  };

  return (
    <section id="skills" className="py-24 border-t border-white/5 bg-transparent">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="font-space-mono text-xs text-primary uppercase tracking-widest mb-3">// Capability Matrices</p>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">Skills &amp; Expertise</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Operational capabilities across languages, frontend frameworks, backend engines, database integrations, and Generative AI pipelines.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category) => {
            const items = skills.filter((s) => s.category === category);
            return (
              <motion.div
                key={category}
                variants={itemVariants}
                className="h-full"
              >
                <SpotlightCard className="bg-secondary/20 border border-white/5 hover:border-primary/20 rounded-lg p-6 transition-all duration-300 h-full flex flex-col shadow-md">
                  <h4 className="font-space-mono text-xs uppercase tracking-widest text-primary font-bold mb-4 border-b border-white/5 pb-2 w-full">
                    {category}
                  </h4>
                  
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill.name}
                        className="text-xs px-3 py-1.5 rounded bg-slate-900 border border-white/5 text-slate-300 hover:text-white hover:border-slate-700 transition-colors flex items-center gap-1.5"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          skill.level === 'expert' ? 'bg-accent' :
                          skill.level === 'advanced' ? 'bg-primary' :
                          'bg-slate-500'
                        }`} />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
