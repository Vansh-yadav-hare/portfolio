'use client';

import React, { useState, useEffect, useRef } from 'react';
import { EMAIL } from '@/lib/constants';
import SpotlightCard from '../home/SpotlightCard';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [logs, setLogs] = useState<string[]>([
    '[SYS] Port 443 active. Handshake listeners operational.',
    '[SYS] Awaiting input signals...',
  ]);

  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Add interactive log line
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [
      ...prev.slice(-6), // Keep logs buffer small so it fits in the screen
      `[${timestamp}] [INPUT] Param updated: ${name} (size: ${value.length} B)`
    ]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMessage('Please fill in all telemetry inputs.');
      setStatus('error');
      setLogs((prev) => [...prev, '[ERR] Telemetry verification failed: null values.']);
      return;
    }

    setStatus('sending');
    setErrorMessage('');
    const timestamp = new Date().toLocaleTimeString();
    
    setLogs((prev) => [
      ...prev,
      `[${timestamp}] [SYS] Packaging payload coordinates...`,
      `[${timestamp}] [SYS] Resolving endpoint: POST /api/contact`,
    ]);

    // Small delay to let user see logs compiling
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Signal transmission failure.');
      }

      setLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [SYS] Handshake completed successfully.`,
        `[${new Date().toLocaleTimeString()}] [OK] Package delivered (timestamp: ${result.timestamp ? 'valid' : 'cached'}).`,
      ]);
      
      // Briefly show final success log before success state
      await new Promise((resolve) => setTimeout(resolve, 600));

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Subspace network issue.');
      setStatus('error');
      setLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [ERR] Network error: ${err.message || 'Transmission failed'}`,
      ]);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-white/5 bg-slate-950/10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Connection Coordinates */}
        <SpotlightCard className="lg:col-span-5 bg-secondary/30 border border-white/10 hover:border-primary/20 rounded-lg p-8 transition-all duration-300 shadow-lg flex flex-col justify-between min-h-[320px]">
          <div className="absolute -right-12 -bottom-12 w-36 h-36 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
          
          <div>
            <span className="font-space-mono text-[10px] text-primary uppercase tracking-widest block mb-4">
              // Connection Hub
            </span>
            <h3 className="text-3xl font-extrabold text-white tracking-tight mb-6">
              Establish Link
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Have an idea, project, or mission proposal? Send an encrypted transmission, and my systems will process it.
            </p>
          </div>

          <div className="space-y-6 relative z-10">
            <div>
              <p className="font-space-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1">
                Subspace Address
              </p>
              <a href={`mailto:${EMAIL}`} className="text-sm font-semibold text-white hover:text-primary transition-colors">
                {EMAIL}
              </a>
            </div>
            <div>
              <p className="font-space-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1">
                Core Coordinates
              </p>
              <p className="text-sm font-semibold text-white">
                Noida, Uttar Pradesh, India
              </p>
            </div>
          </div>
        </SpotlightCard>

        {/* Form Console */}
        <SpotlightCard className="lg:col-span-7 bg-secondary/10 border border-white/5 hover:border-primary/20 rounded-lg p-8 transition-all duration-300 shadow-md flex flex-col justify-between">
          <div>
            <span className="font-space-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-6">
              Console Console: Message Formulator
            </span>

            {status === 'success' ? (
              <div className="py-16 text-center animate-fade-in">
                <span className="w-12 h-12 rounded-full border border-accent/20 bg-accent/5 flex items-center justify-center text-accent mx-auto text-xl mb-4">
                  ✓
                </span>
                <h4 className="text-xl font-bold text-white mb-2">Transmission Sent</h4>
                <p className="text-slate-400 text-xs max-w-sm mx-auto">
                  Your signal has cleared orbit and reached my array. Preparing return coordinates.
                </p>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setLogs([
                      '[SYS] Port 443 active. Encryption logs cleared.',
                      '[SYS] Awaiting input signals...',
                    ]);
                  }}
                  className="mt-6 font-space-mono text-[10px] uppercase tracking-widest px-4 py-2 border border-white/10 rounded hover:bg-white hover:text-dark transition-all"
                >
                  Send New Signal
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block font-space-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'sending'}
                      placeholder="e.g. Captain Picard"
                      className="w-full bg-slate-950 border border-white/5 focus:border-primary rounded px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-space-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">
                      Subspace Freq (Email)
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'sending'}
                      placeholder="e.g. jean-luc@starfleet.org"
                      className="w-full bg-slate-950 border border-white/5 focus:border-primary rounded px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block font-space-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">
                    Transmission Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    placeholder="e.g. Exploratory Mission Proposal"
                    className="w-full bg-slate-950 border border-white/5 focus:border-primary rounded px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-space-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">
                    Subspace Data Package (Message)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    placeholder="Input payload telemetry parameters..."
                    className="w-full bg-slate-950 border border-white/5 focus:border-primary rounded px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="p-4 rounded border border-red-500/20 bg-red-500/5 text-red-500 text-xs font-space-mono">
                    ⚠ {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-3.5 rounded bg-primary hover:bg-primary/80 font-space-mono text-xs uppercase tracking-widest font-semibold text-white transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(139,92,246,0.2)]"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-3.5 h-3.5 rounded-full border border-t-white border-r-transparent border-b-transparent border-l-transparent animate-spin" />
                      Transmitting Package...
                    </>
                  ) : (
                    'Transmit Message'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Live Terminal Log Console */}
          <div className="mt-8 border border-white/5 bg-slate-950/80 rounded p-4 font-space-mono text-[9px] text-slate-500 flex flex-col gap-1.5 select-none h-[115px] overflow-y-auto scrollbar-none">
            <p className="text-[10px] text-slate-400 border-b border-white/5 pb-1 mb-1 font-bold">
              // System Transmission Log Array
            </p>
            {logs.map((log, i) => (
              <p 
                key={i} 
                className={
                  log.includes('[ERR]') 
                    ? 'text-red-400 font-semibold' 
                    : log.includes('[OK]') 
                    ? 'text-accent font-semibold' 
                    : log.includes('[INPUT]') 
                    ? 'text-primary' 
                    : 'text-slate-500'
                }
              >
                {log}
              </p>
            ))}
            <div ref={logEndRef} />
          </div>
        </SpotlightCard>

      </div>
    </section>
  );
}
