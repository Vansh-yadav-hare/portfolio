'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { experience } from '@/data/experience';
import { education } from '@/data/education';

export default function Experience() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 90, damping: 12 }
    }
  };

  return (
    <section id="experience" className="py-24 border-t border-white/5 bg-slate-950/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Work Experience */}
          <div className="lg:col-span-7">
            <div className="mb-12">
              <p className="font-space-mono text-xs text-primary uppercase tracking-widest mb-3">// Career Logs</p>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Work History</h3>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative border-l border-white/10 pl-6 flex flex-col gap-12"
            >
              {experience.map((job) => (
                <motion.div key={job.id} variants={itemVariants} className="relative group">
                  {/* Timeline indicator node */}
                  <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border border-primary bg-dark flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="font-space-mono text-[10px] text-primary px-2.5 py-0.5 border border-primary/20 bg-primary/5 rounded-full font-bold uppercase tracking-wider">
                      {job.startDate} — {job.endDate || 'Present'}
                    </span>
                    <span className="font-space-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">
                      {job.location.split('(')[0]}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-0.5 group-hover:text-primary transition-colors">
                    {job.role}
                  </h4>
                  <h5 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider font-space-mono">
                    {job.company}
                  </h5>

                  <ul className="flex flex-col gap-2.5">
                    {job.achievements.map((bullet, idx) => (
                      <li key={idx} className="text-slate-400 text-xs md:text-sm leading-relaxed flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mt-2 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Educational Trajectory */}
          <div className="lg:col-span-5">
            <div className="mb-12">
              <p className="font-space-mono text-xs text-accent uppercase tracking-widest mb-3">// Academic Track</p>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Education</h3>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative border-l border-white/10 pl-6 flex flex-col gap-10"
            >
              {education.map((edu) => (
                <motion.div key={edu.id} variants={itemVariants} className="relative group">
                  {/* Timeline indicator node */}
                  <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border border-accent bg-dark flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="font-space-mono text-[9px] text-accent px-2 py-0.5 border border-accent/20 bg-accent/5 rounded-full font-bold uppercase tracking-wider">
                      {edu.startDate} {edu.endDate ? `— ${edu.endDate}` : ''}
                    </span>
                    {edu.score && (
                      <span className="font-space-mono text-[10px] text-slate-300 font-bold">
                        {edu.score}
                      </span>
                    )}
                  </div>

                  <h4 className="text-base font-bold text-white mb-0.5 group-hover:text-accent transition-colors">
                    {edu.degree}
                  </h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-space-mono mb-2">
                    {edu.institution}
                  </p>
                  {edu.description && (
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
