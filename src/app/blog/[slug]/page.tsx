import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts } from '@/data/blog';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-transparent pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        {/* Back navigation */}
        <Link
          href="/blog"
          className="font-space-mono text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-colors mb-8 inline-block"
        >
          &larr; Back to Research Archive
        </Link>

        {/* Article header */}
        <article className="bg-secondary/10 border border-white/5 rounded-lg p-8 md:p-12 shadow-lg">
          <header className="border-b border-white/5 pb-6 mb-8">
            <div className="flex items-center gap-3 font-space-mono text-[10px] text-slate-500 font-bold uppercase mb-4">
              <span>{post.date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
              <span>•</span>
              <span className="text-primary">{post.readingTime} min read</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              {post.title}
            </h1>
            
            <p className="text-slate-400 text-xs font-space-mono uppercase tracking-widest">
              Author: {post.author}
            </p>
          </header>

          {/* Render MDX/Markdown Content */}
          <div className="prose prose-invert max-w-none prose-sm md:prose-base leading-relaxed text-slate-300 space-y-6">
            {post.content.split('\n\n').map((para, idx) => {
              if (para.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-xl font-bold text-white pt-4 font-space-mono">
                    {para.replace('### ', '')}
                  </h3>
                );
              }
              if (para.startsWith('1. ') || para.startsWith('2. ') || para.startsWith('3. ')) {
                return (
                  <ul key={idx} className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
                    {para.split('\n').map((li, lIdx) => (
                      <li key={lIdx}>
                        <strong>{li.split('**')[1]}</strong>{li.split('**')[2]}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (para.startsWith('```')) {
                const lines = para.split('\n');
                const codeLines = lines.slice(1, lines.length - 1).join('\n');
                return (
                  <pre key={idx} className="p-4 bg-slate-950/90 border border-white/5 rounded overflow-x-auto text-[11px] font-space-mono text-slate-400">
                    <code>{codeLines}</code>
                  </pre>
                );
              }
              return (
                <p key={idx} className="leading-relaxed">
                  {para}
                </p>
              );
            })}
          </div>

          {/* Footer tags */}
          <footer className="border-t border-white/5 pt-6 mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-space-mono text-[9px] px-2.5 py-1 rounded bg-slate-900 border border-white/5 text-slate-400"
              >
                #{tag}
              </span>
            ))}
          </footer>
        </article>

      </div>
    </main>
  );
}
