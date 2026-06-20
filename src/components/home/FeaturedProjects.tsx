'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { projects } from '@/data/projects';
import SpotlightCard from './SpotlightCard';

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 12 }
    }
  };

  return (
    <section id="featured-projects" className="py-24 border-t border-white/5 bg-slate-950/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <p className="font-space-mono text-xs text-primary uppercase tracking-widest mb-3">// Selected Archives</p>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Featured Projects</h3>
          </div>
          <Link
            href="/projects"
            className="font-space-mono text-xs uppercase tracking-widest text-slate-400 hover:text-white border-b border-transparent hover:border-white transition-all py-1"
          >
            Browse All Records &rarr;
          </Link>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {featured.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="h-full"
            >
              <SpotlightCard className="bg-secondary/40 border border-white/5 hover:border-primary/20 rounded-lg p-6 transition-all duration-300 h-full flex flex-col justify-between shadow-lg">
                <div>
                  <div className="w-full h-40 bg-slate-950/80 rounded mb-6 flex items-center justify-center text-slate-700 font-space-mono text-xs border border-white/5 relative overflow-hidden group-hover:border-primary/10 transition-colors">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover absolute inset-0 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <span className="text-[9px] text-white font-space-mono uppercase tracking-widest font-bold">
                        Target System: {project.id}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-3">
                    <span className="font-space-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">
                      {project.date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                    </span>
                    {project.metrics?.stars && (
                      <span className="font-space-mono text-[10px] text-accent flex items-center gap-1">
                        ★ {project.metrics.stars} stars
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title.split('—')[0]}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-space-mono text-[9px] px-2 py-0.5 rounded bg-slate-900 border border-white/5 text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 border-t border-white/5 pt-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="font-space-mono text-[10px] uppercase tracking-widest font-semibold text-white hover:text-primary transition-colors"
                      >
                        Code
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        className="font-space-mono text-[10px] uppercase tracking-widest font-semibold text-slate-400 hover:text-white transition-colors"
                      >
                        Telemetry
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
