import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/data/projects';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-transparent pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Link */}
        <Link
          href="/projects"
          className="font-space-mono text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-colors mb-8 inline-block"
        >
          &larr; Back to Database
        </Link>

        {/* Header Title */}
        <div className="border-b border-white/5 pb-8 mb-10">
          <span className="font-space-mono text-xs text-primary uppercase tracking-widest block mb-3">
            // Mission Archive Details: {project.id}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Project Layout Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start mb-12">
          
          {/* Tech Spec and Metrics */}
          <div className="md:col-span-1 space-y-8">
            <div className="bg-secondary/20 border border-white/5 rounded-lg p-6">
              <h3 className="font-space-mono text-xs uppercase tracking-widest text-primary font-bold mb-4 border-b border-white/5 pb-2">
                Tech Specs
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-space-mono text-[10px] px-2.5 py-1 rounded bg-slate-900 border border-white/5 text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.metrics && (
              <div className="bg-secondary/20 border border-white/5 rounded-lg p-6">
                <h3 className="font-space-mono text-xs uppercase tracking-widest text-accent font-bold mb-4 border-b border-white/5 pb-2">
                  Telemetry Metrics
                </h3>
                <div className="space-y-4 font-space-mono text-xs">
                  {project.metrics.users && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">USERS ACTIVE</span>
                      <span className="text-white font-bold">{project.metrics.users}</span>
                    </div>
                  )}
                  {project.metrics.stars && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">STARS REPOS</span>
                      <span className="text-white font-bold">{project.metrics.stars}</span>
                    </div>
                  )}
                  {project.metrics.downloads && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">DOWNLOAD LOGS</span>
                      <span className="text-white font-bold">{project.metrics.downloads}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Long Description and Analysis */}
          <div className="md:col-span-2 space-y-8">
            <div className="bg-secondary/10 border border-white/5 rounded-lg p-8">
              <h3 className="font-space-mono text-xs uppercase tracking-widest text-slate-400 font-bold mb-4">
                Operational Overview
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line mb-6">
                {project.longDescription || project.description}
              </p>
              
              <div className="flex gap-4 border-t border-white/5 pt-6 mt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 font-space-mono text-xs font-semibold uppercase tracking-wider bg-white text-dark rounded hover:bg-white/90 transition-colors"
                  >
                    View Source Code
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    className="px-4 py-2 font-space-mono text-xs font-semibold uppercase tracking-wider border border-white/10 rounded hover:bg-white/5 text-slate-300 transition-colors"
                  >
                    Live Mission Telemetry
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
