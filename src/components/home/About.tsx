'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import SpotlightCard from './SpotlightCard';

export default function About() {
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
    <section id="about" className="py-24 border-t border-white/5 bg-transparent relative overflow-hidden">
      {/* Subtle theme background glows */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Portrait Card (Refined & Minimal) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center w-full"
          >
            <SpotlightCard className="bg-secondary/20 border border-white/5 hover:border-primary/20 rounded-xl p-3.5 transition-all duration-300 shadow-2xl relative max-w-[340px] w-full group/avatar-card">
              {/* Profile Image Container */}
              <div className="w-full aspect-square rounded-lg overflow-hidden relative bg-slate-900">
                <img
                  src="/images/space_traveler_avatar.jpg"
                  alt="Vansh Yadav Space Traveler Portrait"
                  className="w-full h-full object-cover rounded-lg filter grayscale-[15%] contrast-[102%] group-hover/avatar-card:grayscale-0 transition-all duration-500"
                />
                
                {/* Subtle gradient shadow for readability on text */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent opacity-50 pointer-events-none" />
              </div>

              {/* Technical Telemetry Specs */}
              <div className="mt-4 font-space-mono text-[10px] text-slate-400 bg-slate-950/40 p-3 border border-white/5 rounded-lg backdrop-blur-sm flex flex-col gap-1.5 w-full">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-slate-500">OPERATOR:</span>
                  <span className="text-slate-200 font-bold">VANSH YADAV</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-slate-500">COORDINATES:</span>
                  <span className="text-slate-200">28.6139° N, 77.2090° E</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">STATUS:</span>
                  <span className="text-accent font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    ONLINE
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Bio Narrative */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <motion.p
              variants={itemVariants}
              className="font-space-mono text-xs text-primary uppercase tracking-widest mb-3"
            >
              // Profile Summary
            </motion.p>
            <motion.h3
              variants={itemVariants}
              className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6"
            >
              About the Developer
            </motion.h3>
            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-sm md:text-base leading-relaxed mb-5"
            >
              I am a software engineer focused on developing robust full stack architectures and design patterns. Using modern web frameworks and modular code styling, I create interfaces that aim to be clean, intuitive, and highly responsive.
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-xs md:text-sm leading-relaxed mb-8"
            >
              My development expertise balances performant frontend applications with modular backend systems. I focus on creating clean codebase layouts, integrating robust API routing, and deploying optimizations that ensure fast page loads and smooth user flows.
            </motion.p>

            {/* Core Values Grid */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/5 pt-6 font-space-mono text-xs text-slate-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-primary font-bold">// 01</span>
                <div>
                  <h5 className="font-bold text-white uppercase tracking-wider mb-1">Clean Architecture</h5>
                  <p className="text-[11px] text-slate-500 leading-normal">Focused on writing type-safe, modular, and maintainable systems.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent font-bold">// 02</span>
                <div>
                  <h5 className="font-bold text-white uppercase tracking-wider mb-1">System Optimization</h5>
                  <p className="text-[11px] text-slate-500 leading-normal">Optimizing assets, caching layers, and database queries for maximum speed.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
