'use client';

import React, { useState } from 'react';
import { projects } from '@/data/projects';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [selectedTech, setSelectedTech] = useState<string>('All');

  // Extract all unique technologies
  const allTechs = ['All', ...Array.from(new Set(projects.flatMap((p) => p.technologies)))];

  const filtered = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase());

    const matchesTech =
      selectedTech === 'All' || project.technologies.includes(selectedTech);

    return matchesSearch && matchesTech;
  });

  return (
    <main className="min-h-screen bg-transparent pt-32 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_20%,rgba(139,92,246,0.05),transparent_50%)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="mb-12">
          <p className="font-space-mono text-xs text-primary uppercase tracking-widest mb-3">// Missions Database</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">All Projects</h1>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center mb-12 border-b border-white/5 pb-8">
          {/* Search Box */}
          <div className="w-full md:w-80">
            <input
              type="text"
              placeholder="Search missions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-secondary/30 border border-white/5 focus:border-primary rounded px-4 py-2.5 text-xs text-white placeholder-slate-600 outline-none transition-colors font-space-mono focus:shadow-[0_0_15px_rgba(139,92,246,0.15)]"
            />
          </div>

          {/* Tech Filters */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {allTechs.slice(0, 8).map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`font-space-mono text-[10px] uppercase tracking-wider px-3 py-1.5 border rounded transition-all ${
                  selectedTech === tech
                    ? 'bg-primary border-primary text-white shadow-[0_2px_10px_rgba(139,92,246,0.3)]'
                    : 'bg-secondary/15 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center py-20 border border-dashed border-white/5 rounded-lg bg-secondary/5"
            >
              <p className="font-space-mono text-xs text-slate-500 uppercase tracking-widest">
                No active logs found matching query telemetry.
              </p>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filtered.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    whileHover={{ y: -6, borderColor: 'rgba(139, 92, 246, 0.4)' }}
                    className="bg-secondary/20 border border-white/5 rounded-lg p-6 flex flex-col justify-between transition-all duration-300 group shadow-lg hover:shadow-[0_10px_20px_rgba(139,92,246,0.05)]"
                  >
                    <div>
                      <div className="w-full h-40 bg-slate-950/80 rounded mb-6 flex items-center justify-center text-slate-700 font-space-mono text-xs border border-white/5 relative overflow-hidden group-hover:border-primary/20 transition-colors">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover absolute inset-0 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                          <span className="text-[9px] text-white font-space-mono uppercase tracking-widest font-bold">
                            Orbit Code: {project.id}
                          </span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mb-3">
                        <span className="font-space-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">
                          {project.date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                        </span>
                      </div>

                      <Link href={`/projects/${project.id}`}>
                        <h2 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors cursor-pointer">
                          {project.title.split('—')[0]}
                        </h2>
                      </Link>
                      <p className="text-slate-400 text-xs leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-space-mono text-[9px] px-2 py-0.5 rounded bg-slate-900/80 border border-white/5 text-slate-400 group-hover:text-slate-300 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-4 border-t border-white/5 pt-4">
                        <Link
                          href={`/projects/${project.id}`}
                          className="font-space-mono text-[10px] uppercase tracking-widest font-bold text-primary hover:underline hover:text-accent transition-colors"
                        >
                          Read Logs &rarr;
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
