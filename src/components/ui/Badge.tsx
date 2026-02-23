import React from 'react';

export const Badge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`flex items-center gap-2 text-gray-500 font-mono text-[10px] uppercase tracking-[0.3em] ${className}`}>
    <span className="w-1 h-1 bg-space-accent rounded-full"></span>
    {children}
  </span>
);
