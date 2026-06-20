'use client';

import React, { useState, useEffect, useRef } from 'react';

interface TextScrambleProps {
  text: string;
  className?: string;
  triggerOn?: 'hover' | 'mount' | 'both';
  delay?: number;
}

export default function TextScramble({
  text,
  className = '',
  triggerOn = 'hover',
  delay = 0,
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const isAnimatingRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const chars = '!@#$%^&*()_+~`|}{[]:;?><,./-=0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const scramble = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    let frame = 0;
    const totalFrames = 15; // fast, high-performance frame cycle
    const textLength = text.length;

    const tick = () => {
      let currentText = '';
      for (let i = 0; i < textLength; i++) {
        const letterProgress = i / textLength;
        const animationProgress = frame / totalFrames;

        if (letterProgress < animationProgress) {
          currentText += text[i];
        } else if (Math.random() < 0.35) {
          currentText += chars[Math.floor(Math.random() * chars.length)];
        } else {
          currentText += displayText[i] || ' ';
        }
      }

      setDisplayText(currentText);

      if (frame < totalFrames) {
        frame++;
        requestAnimationFrame(tick);
      } else {
        setDisplayText(text);
        isAnimatingRef.current = false;
      }
    };

    tick();
  };

  useEffect(() => {
    setDisplayText(text);

    if (triggerOn === 'mount' || triggerOn === 'both') {
      if (delay > 0) {
        timeoutRef.current = setTimeout(scramble, delay);
      } else {
        scramble();
      }
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={() => {
        if (triggerOn === 'hover' || triggerOn === 'both') {
          scramble();
        }
      }}
    >
      {displayText}
    </span>
  );
}
