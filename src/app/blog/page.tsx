'use client';

import React, { useState } from 'react';
import { blogPosts } from '@/data/blog';
import Link from 'next/link';

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  // Extract all unique tags
  const allTags = ['All', ...Array.from(new Set(blogPosts.flatMap((post) => post.tags)))];

  const filtered = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description.toLowerCase().includes(search.toLowerCase());

    const matchesTag =
      selectedTag === 'All' || post.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  return (
    <main className="min-h-screen bg-transparent pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Title */}
        <div className="mb-12 border-b border-white/5 pb-8">
          <p className="font-space-mono text-xs text-primary uppercase tracking-widest mb-3">// Research Records</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">Technical Articles</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Notes and logs outlining investigations in Full-Stack structures, stateful AI agents, and RAG optimization systems.
          </p>
        </div>

        {/* Search and Tags */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-10">
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-72 bg-secondary/30 border border-white/5 focus:border-primary rounded px-4 py-2.5 text-xs text-white placeholder-slate-600 outline-none transition-colors font-space-mono"
          />

          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`font-space-mono text-[9px] uppercase tracking-wider px-2.5 py-1.5 border rounded transition-all ${
                  selectedTag === tag
                    ? 'bg-primary border-primary text-white'
                    : 'bg-secondary/15 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Feed List */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-white/5 rounded-lg bg-secondary/5">
            <p className="font-space-mono text-xs text-slate-500 uppercase tracking-widest">
              No articles matching telemetry filter parameters.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filtered.map((post) => (
              <div
                key={post.slug}
                className="bg-secondary/10 border border-white/5 hover:border-white/10 rounded-lg p-6 md:p-8 flex flex-col justify-between transition-colors shadow-md relative group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4 font-space-mono text-[10px] text-slate-500 font-bold uppercase">
                    <span>{post.date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    <span>•</span>
                    <span className="text-primary">{post.readingTime} min read</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-2xl font-bold text-white mb-3 hover:text-primary transition-colors cursor-pointer leading-snug">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {post.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 items-center justify-between mt-4 border-t border-white/5 pt-4">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-space-mono text-[9px] px-2 py-0.5 rounded bg-slate-900 border border-white/5 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-space-mono text-[10px] uppercase tracking-widest font-bold text-primary hover:underline"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
