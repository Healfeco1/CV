import type { MouseEvent, ReactNode } from 'react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Monochrome Bento container with hairline border and cursor-tracked spotlight.
 */
export function BentoCard({ children, className = '' }: BentoCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`bento-spotlight rounded-2xl border border-zinc-200/80 bg-white/85 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] backdrop-blur-sm transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700 ${className}`}
    >
      {children}
    </div>
  );
}
