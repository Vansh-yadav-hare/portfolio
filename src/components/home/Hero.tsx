'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import TextScramble from '@/components/ui/TextScramble';

export default function Hero() {
  const [history, setHistory] = useState<string[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdIndex, setCmdIndex] = useState(-1);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const bootLogs = [
      'Welcome to PortfolioOS v1.0.2 (Node-Server Terminal Cluster).',
      'Initialization success. Security clearance: GUEST.',
      'Type "help" for a list of available system commands.',
      '',
    ];
    let index = 0;
    const interval = setInterval(() => {
      if (index < bootLogs.length) {
        const nextLine = bootLogs[index];
        setHistory((prev) => [...prev, nextLine]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) {
      setHistory((prev) => [...prev, 'visitor@vansh-dev:~$ ']);
      return;
    }

    const commandArgs = trimmed.split(' ');
    const primaryCmd = commandArgs[0].toLowerCase();
    const arg = commandArgs[1]?.toLowerCase();
    let response: string[] = [];

    switch (primaryCmd) {
      case 'help':
        response = [
          'visitor@vansh-dev:~$ ' + trimmed,
          'Available Commands:',
          '  help     - List all operations',
          '  theme    - Configure visual styling interface',
          '  neofetch - Display hardware & system specs telemetry',
          '  skills   - List engineering stacks & competencies',
          '  projects - Enumerate featured portfolio projects',
          '  contact  - Display signal coordinates (email, socials)',
          '  clear    - Clear screen records',
        ];
        break;
      case 'theme':
        if (arg === 'default' || arg === 'cyber' || arg === 'matrix') {
          const nextTheme = arg;
          const root = document.documentElement;
          root.classList.remove('theme-cyber', 'theme-matrix');
          if (nextTheme === 'cyber') root.classList.add('theme-cyber');
          if (nextTheme === 'matrix') root.classList.add('theme-matrix');
          localStorage.setItem('portfolio-theme', nextTheme);
          
          window.dispatchEvent(new CustomEvent('portfolio-theme-change', { detail: nextTheme }));
          
          response = [
            'visitor@vansh-dev:~$ ' + trimmed,
            `[SYS] Switching UI matrix theme to: ${nextTheme.toUpperCase()}`,
            'Theme change propagated successfully.'
          ];
        } else if (arg === 'list') {
          response = [
            'visitor@vansh-dev:~$ ' + trimmed,
            'Available Theme Channels:',
            '  - default  (Obsidian Violet & Emerald links)',
            '  - cyber    (Obsidian Cyber Gold & Teal links)',
            '  - matrix   (Hacker Matrix Green & Lime links)',
          ];
        } else {
          response = [
            'visitor@vansh-dev:~$ ' + trimmed,
            'Usage: theme [default | cyber | matrix | list]',
            'Example: theme cyber'
          ];
        }
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        setCmdHistory((prev) => [...prev, trimmed]);
        setCmdIndex(-1);
        return;
      case 'neofetch':
        const activeThemeName = document.documentElement.classList.contains('theme-cyber')
          ? 'Obsidian-Cyber-Teal'
          : document.documentElement.classList.contains('theme-matrix')
          ? 'Hacker-Matrix-Green'
          : 'Obsidian-Violet-Emerald';
        response = [
          'visitor@vansh-dev:~$ ' + trimmed,
          '   /\\_/\\      vansh@portfolio-os',
          '  ( o.o )     ------------------',
          '   > ^ <      OS: PortfolioOS v1.0.2',
          '              Kernel: Next.js 16.2.9 (Turbopack)',
          '              Uptime: 100% (Operational)',
          '              Terminal: Interactive React CLI',
          `              Theme: ${activeThemeName}`,
          '              Shell: Zsh / React UI Hook',
          '              AI Engine: LangGraph + RAG',
        ];
        break;
      case 'skills':
        response = [
          'visitor@vansh-dev:~$ ' + trimmed,
          'Operational Stacks:',
          '  Languages: JavaScript, TypeScript, Python, C/C++',
          '  Frameworks: React.js, Next.js, Node.js, Express, Fastify',
          '  Databases: PostgreSQL, MongoDB, Redis, Pinecone',
          '  AI Architectures: LangChain, LangGraph, RAG pipelines',
          '  DevOps: Docker, Git, CI/CD, AWS',
        ];
        break;
      case 'projects':
        response = [
          'visitor@vansh-dev:~$ ' + trimmed,
          'Featured Missions:',
          '  1. QuickGPT — LLM Client Interface (TypeScript)',
          '  2. LLM RAG Pipeline — High-retrieval Q&A system',
          '  3. DevPortfolio — Obsidian glass tech portfolio',
          'Type "/projects" in your browser path to read complete logs.',
        ];
        break;
      case 'contact':
        response = [
          'visitor@vansh-dev:~$ ' + trimmed,
          'Active Coordinate Transmitters:',
          '  Email:    vy111106@gmail.com',
          '  GitHub:   github.com/Vansh-yadav-hare',
          '  LinkedIn: linkedin.com/in/vanshyadav67',
          'Or use the Contact Signal Console at the bottom of the page!',
        ];
        break;
      default:
        response = [
          'visitor@vansh-dev:~$ ' + trimmed,
          `bash: ${trimmed}: command not found. Type "help" for assistance.`,
        ];
    }

    setHistory((prev) => [...prev, ...response]);
    setCmdHistory((prev) => [...prev, trimmed]);
    setCmdIndex(-1);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = cmdIndex === -1 ? cmdHistory.length - 1 : Math.max(0, cmdIndex - 1);
      setCmdIndex(nextIndex);
      setInputVal(cmdHistory[nextIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      if (cmdIndex === -1) return;
      const nextIndex = cmdIndex + 1;
      if (nextIndex >= cmdHistory.length) {
        setCmdIndex(-1);
        setInputVal('');
      } else {
        setCmdIndex(nextIndex);
        setInputVal(cmdHistory[nextIndex]);
      }
    }
  };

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
      transition: { type: 'spring', stiffness: 100, damping: 10 }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-transparent">
      {/* Background radial gradient overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.08),transparent_50%)]" />

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left"
        >
          <motion.p
            variants={itemVariants}
            className="font-space-mono text-primary text-sm font-semibold uppercase tracking-wider mb-3"
          >
            // Welcome Traveler
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4"
          >
            Hey, I'm <TextScramble text="Vansh Yadav" className="text-primary animate-glow" triggerOn="both" delay={600} />
          </motion.h1>
          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-3xl font-bold text-slate-300 mb-6"
          >
            Full Stack Developer & <TextScramble text="AI Engineer" className="text-accent" triggerOn="both" delay={900} />
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-base md:text-lg leading-relaxed max-w-xl mb-8"
          >
            I build responsive, high-performance web systems using React/Node, architect
            agentic Generative AI engines with LangGraph, and deploy high-retrieval RAG pipelines.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="px-6 py-3 text-xs font-space-mono uppercase tracking-wider font-semibold rounded bg-primary text-white hover:bg-primary/80 transition-all duration-300 shadow-[0_4px_14px_rgba(139,92,246,0.3)]"
            >
              Launch Missions
            </Link>
            <a
              href="#contact"
              className="px-6 py-3 text-xs font-space-mono uppercase tracking-wider font-semibold rounded border border-white/10 text-slate-300 hover:bg-white/5 transition-all duration-300"
            >
              Contact Array
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side Terminal Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 w-full flex items-center justify-center relative min-h-[350px] lg:h-[450px]"
        >
          {/* Visual dynamic server console */}
          <div 
            onClick={focusInput}
            className="w-full max-w-[420px] h-[340px] bg-secondary/80 backdrop-blur-md border border-white/10 rounded-lg p-6 shadow-2xl relative font-space-mono text-[11px] text-slate-300 flex flex-col justify-between overflow-hidden cursor-text hover:border-primary/30 transition-colors duration-300"
          >
            <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            
            <div>
              {/* Header Dots */}
              <div className="flex items-center gap-1.5 mb-4 border-b border-white/5 pb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="text-[10px] text-slate-500 ml-2">visitor@vansh-dev:~</span>
              </div>
              
              {/* Log History */}
              <div className="h-[210px] overflow-y-auto pr-1 flex flex-col gap-1.5 select-text scrollbar-none scroll-smooth">
                {history.map((line, idx) => {
                  if (!line) return null;
                  const isPrompt = line.startsWith('visitor@vansh-dev:~$');
                  return (
                    <p key={idx} className="whitespace-pre-wrap leading-relaxed">
                      {isPrompt ? (
                        <span>
                          <span className="text-accent font-semibold">visitor@vansh-dev:~$</span>{' '}
                          {line.substring(21)}
                        </span>
                      ) : line.includes('Available Commands:') || line.includes('Operational Stacks:') || line.includes('Featured Missions:') || line.includes('Active Coordinate Transmitters:') ? (
                        <span className="text-primary font-bold">{line}</span>
                      ) : (
                        line
                      )}
                    </p>
                  );
                })}
                
                {/* Current Active Input Prompt */}
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-accent font-semibold flex-shrink-0">visitor@vansh-dev:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none outline-none flex-1 font-space-mono text-[11px] text-white caret-primary"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                  />
                </div>
                <div ref={terminalEndRef} />
              </div>
            </div>
            
            {/* Status Footer */}
            <div className="border-t border-white/5 pt-3 text-[9px] text-slate-500 flex justify-between select-none">
              <span>CLI Mode: Interactive</span>
              <span>Uptime: 100%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
