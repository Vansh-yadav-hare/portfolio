'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Message {
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}

export default function AIAgentChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'agent',
      text: "Hello, traveler! I'm Vansh's neural proxy agent. Ask me anything about his engineering capabilities, projects, or hire coordinates.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  const addAgentResponse = (userQuery: string) => {
    setIsTyping(true);
    const query = userQuery.toLowerCase();
    let text = '';

    if (query.includes('skill') || query.includes('stack') || query.includes('language') || query.includes('framework')) {
      text = "Vansh specializes in Full-Stack Node.js/Next.js/React engineering and Generative AI (LangChain, LangGraph, RAG pipelines). He is highly competent in TypeScript, Python, and SQL.";
    } else if (query.includes('project') || query.includes('mission') || query.includes('work') && !query.includes('hire')) {
      text = "Key featured projects include QuickGPT (a full-featured custom LLM chat console client) and modular RAG indexing systems. Type 'projects' in the main Hero terminal or view the Projects path to read detailed logs.";
    } else if (query.includes('hire') || query.includes('job') || query.includes('opportunity') || query.includes('avail')) {
      text = "Vansh is currently open to full-time roles in Software Development or AI Engineering. He can deploy robust web solutions and configure LLM orchestration graphs.";
    } else if (query.includes('contact') || query.includes('email') || query.includes('social') || query.includes('github') || query.includes('linkedin')) {
      text = "You can establish a link via email at vy111106@gmail.com, or check out his profile nodes at GitHub (Vansh-yadav-hare) and LinkedIn (vanshyadav67).";
    } else if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('welcome')) {
      text = "Greeting protocol active! How can I assist your exploratory mission today? Feel free to ask about Vansh's skills, projects, or contact channels.";
    } else {
      text = `Telemetry matching query: "${userQuery}". Analyzing... Vansh is a Noida-based developer proficient in Next.js, FastAPI, and agentic AI architectures. Try typing "skills" or "projects" to discover more specific logs.`;
    }

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 900);
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      {
        sender: 'user',
        text,
        timestamp
      }
    ]);
    setInputVal('');
    addAgentResponse(text);
  };

  const handlePresetClick = (presetText: string) => {
    handleSend(presetText);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-space-mono">
      {/* Floating Toggle Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-primary hover:bg-primary/80 text-white flex items-center justify-center shadow-[0_4px_20px_rgba(139,92,246,0.4)] transition-transform duration-300 hover:scale-105 relative border border-white/10"
        aria-label="Toggle AI Agent Assist"
      >
        {isOpen ? (
          // Close Icon
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          // Chat Agent Icon
          <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        )}
        
        {/* Unread Alert bubble */}
        {!isOpen && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full text-[9px] font-bold text-dark flex items-center justify-center animate-bounce shadow-md">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Chat Console Panel */}
      {isOpen && (
        <div
          ref={chatPanelRef}
          className="absolute bottom-16 right-0 w-[330px] md:w-[355px] h-[440px] bg-secondary/95 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl flex flex-col justify-between overflow-hidden animate-fade-in"
        >
          {/* Header */}
          <div className="p-4 bg-slate-950/60 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Neural Proxy</h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-500 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Window */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 text-[10px] scrollbar-thin">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded p-2.5 leading-relaxed flex flex-col ${
                  msg.sender === 'user'
                    ? 'bg-primary/20 border border-primary/20 text-white self-end text-right'
                    : 'bg-slate-900 border border-white/5 text-slate-300 self-start'
                }`}
              >
                <span>{msg.text}</span>
                <span className="text-[8px] text-slate-500 mt-1 block select-none">
                  {msg.timestamp}
                </span>
              </div>
            ))}
            
            {/* Typing status bubble */}
            {isTyping && (
              <div className="bg-slate-900 border border-white/5 text-slate-400 self-start max-w-[80%] rounded p-2.5 flex items-center gap-1.5 animate-pulse">
                <span className="text-[10px]">Processing telemetry query...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick presets buttons */}
          <div className="px-4 py-2 border-t border-white/5 flex flex-wrap gap-1.5 select-none bg-slate-950/20">
            <button
              onClick={() => handlePresetClick('Skills stack')}
              className="text-[8px] px-2 py-1 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 rounded transition-colors"
            >
              ⚡ Skills
            </button>
            <button
              onClick={() => handlePresetClick('Featured projects')}
              className="text-[8px] px-2 py-1 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 rounded transition-colors"
            >
              ⚡ Projects
            </button>
            <button
              onClick={() => handlePresetClick('Availability for hire')}
              className="text-[8px] px-2 py-1 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 rounded transition-colors"
            >
              ⚡ Hire Info
            </button>
          </div>

          {/* Text Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputVal);
            }}
            className="p-3 border-t border-white/5 bg-slate-950/40 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask proxy agent..."
              className="bg-slate-900 border border-white/5 focus:border-primary rounded px-3 py-2 text-[10px] text-white outline-none flex-1 font-space-mono"
            />
            <button
              type="submit"
              className="px-3 py-2 bg-primary hover:bg-primary/80 rounded text-[9px] uppercase tracking-wider font-semibold text-white transition-colors"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
