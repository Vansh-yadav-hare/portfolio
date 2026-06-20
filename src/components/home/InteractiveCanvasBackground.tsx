'use client';

import React, { useEffect, useRef } from 'react';

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  originalRadius: number;
}

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export default function InteractiveCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    let orbs: Orb[] = [];
    const particleCount = 75; // Balanced for good looks and performance
    const connectionDistance = 120; // Distance to draw lines
    const mouseRadius = 150; // Mouse effect bubble

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
      initOrbs();
    };

    const initOrbs = () => {
      const w = canvas.width;
      const h = canvas.height;
      orbs = [
        {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          radius: Math.min(w, h) * 0.35 + 100,
        },
        {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          radius: Math.min(w, h) * 0.4 + 150,
        },
      ];
    };

    const initParticles = () => {
      particles = [];
      const w = canvas.width;
      const h = canvas.height;

      for (let i = 0; i < particleCount; i++) {
        const radius = Math.random() * 1.5 + 0.8;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius,
          originalRadius: radius,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = {
        x: null,
        y: null,
      };
    };

    // Initialize
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    let primaryRgb = { r: 139, g: 92, b: 246 };
    let accentRgb = { r: 16, g: 185, b: 129 };
    let frameCount = 0;

    const updateThemeColors = () => {
      if (typeof window === 'undefined') return;
      const rootStyles = getComputedStyle(document.documentElement);
      const primaryHex = rootStyles.getPropertyValue('--color-primary').trim();
      const accentHex = rootStyles.getPropertyValue('--color-accent').trim();
      
      const pRgb = hexToRgb(primaryHex);
      const aRgb = hexToRgb(accentHex);
      
      if (pRgb) primaryRgb = pRgb;
      if (aRgb) accentRgb = aRgb;
    };

    // Initialize colors
    updateThemeColors();

    // Trigger initial sizing
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
    initOrbs();

    const drawGrid = (mousePos: { x: number | null; y: number | null }, primaryColorRgb: { r: number; g: number; b: number }) => {
      const w = canvas.width;
      const h = canvas.height;
      const gridSize = 60;

      ctx.strokeStyle = `rgba(${primaryColorRgb.r}, ${primaryColorRgb.g}, ${primaryColorRgb.b}, 0.012)`;
      ctx.lineWidth = 0.5;

      // Draw vertical lines
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Draw horizontal lines
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw tiny '+' ticks at intersections
      ctx.fillStyle = `rgba(${primaryColorRgb.r}, ${primaryColorRgb.g}, ${primaryColorRgb.b}, 0.03)`;
      ctx.font = '9px monospace';
      for (let x = gridSize; x < w; x += gridSize * 3) {
        for (let y = gridSize; y < h; y += gridSize * 3) {
          ctx.fillText('+', x - 3, y + 3);
        }
      }

      // Grid cursor glow spotlight
      if (mousePos.x !== null && mousePos.y !== null) {
        const glowRadius = 220;
        const radialGlow = ctx.createRadialGradient(
          mousePos.x, mousePos.y, 0,
          mousePos.x, mousePos.y, glowRadius
        );
        radialGlow.addColorStop(0, `rgba(${primaryColorRgb.r}, ${primaryColorRgb.g}, ${primaryColorRgb.b}, 0.045)`);
        radialGlow.addColorStop(0.5, `rgba(${primaryColorRgb.r}, ${primaryColorRgb.g}, ${primaryColorRgb.b}, 0.01)`);
        radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = radialGlow;
        ctx.beginPath();
        ctx.arc(mousePos.x, mousePos.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Technical cursor dot
        ctx.fillStyle = `rgba(${primaryColorRgb.r}, ${primaryColorRgb.g}, ${primaryColorRgb.b}, 0.22)`;
        ctx.beginPath();
        ctx.arc(mousePos.x, mousePos.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mouse = mouseRef.current;

      frameCount++;
      if (frameCount % 20 === 0) {
        updateThemeColors();
      }

      // Update and paint ambient background orbs
      orbs.forEach((orb, idx) => {
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce from boundaries
        if (orb.x < 0 || orb.x > canvas.width) orb.vx *= -1;
        if (orb.y < 0 || orb.y > canvas.height) orb.vy *= -1;

        orb.x = Math.max(0, Math.min(canvas.width, orb.x));
        orb.y = Math.max(0, Math.min(canvas.height, orb.y));

        const color = idx === 0 ? primaryRgb : accentRgb;
        const gradient = ctx.createRadialGradient(
          orb.x, orb.y, 0,
          orb.x, orb.y, orb.radius
        );
        gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0.035)`);
        gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, 0.01)`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render coordinates grid
      drawGrid(mouse, primaryRgb);

      // Draw and update particles
      particles.forEach((p) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off walls
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Keep inside bounds
        p.x = Math.max(0, Math.min(canvas.width, p.x));
        p.y = Math.max(0, Math.min(canvas.height, p.y));

        // Interaction with mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouseRadius) {
            // Push particles slightly away from mouse
            const force = (mouseRadius - dist) / mouseRadius;
            const angle = Math.atan2(dy, dx);
            // Move opposite to mouse direction
            p.x -= Math.cos(angle) * force * 1.2;
            p.y -= Math.sin(angle) * force * 1.2;
            
            // Pulsate size slightly near cursor
            p.radius = p.originalRadius * (1 + force * 1.2);
          } else {
            // Smoothly return to original size
            if (p.radius > p.originalRadius) {
              p.radius -= 0.05;
            }
          }
        } else {
          // Smoothly return to original size
          if (p.radius > p.originalRadius) {
            p.radius -= 0.05;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, ${p.radius > 1.5 ? '0.45' : '0.25'})`;
        ctx.fill();
      });

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Lines to other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Lines to mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dist = Math.hypot(mouse.x - p1.x, mouse.y - p1.y);
          if (dist < mouseRadius) {
            const alpha = (1 - dist / mouseRadius) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-transparent"
    />
  );
}
