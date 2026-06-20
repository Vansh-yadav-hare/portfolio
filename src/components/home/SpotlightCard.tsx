'use client';

import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glowOpacity?: string; // Tailwind opacity, e.g., 'opacity-10' or 'group-hover:opacity-10'
  glowSize?: number; // Size in pixels
}

export default function SpotlightCard({
  children,
  className = '',
  glowOpacity = 'group-hover:opacity-10',
  glowSize = 350
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden group ${className}`}
    >
      {/* Background theme-aware spotlight overlay */}
      <div
        className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-0 ${glowOpacity}`}
        style={{
          background: `radial-gradient(${glowSize}px circle at ${coords.x}px ${coords.y}px, var(--color-primary), transparent 80%)`,
        }}
      />
      {/* Inner Accent Glow for extra crispiness */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-0 group-hover:opacity-5"
        style={{
          background: `radial-gradient(${glowSize / 1.5}px circle at ${coords.x}px ${coords.y}px, var(--color-accent), transparent 70%)`,
        }}
      />
      
      {/* Children container */}
      <div className="relative z-10 h-full w-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
