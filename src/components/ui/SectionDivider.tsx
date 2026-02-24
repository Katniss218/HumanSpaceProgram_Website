import React from 'react';
import { H2 } from './Typography';

interface SectionDividerProps {
  title: string;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}

const VoyagerLine = ({ direction = 'right' }: { direction?: 'left' | 'right' }) => {
  const isLeft = direction === 'left';
  
  return (
    <div className="relative w-full h-4">
      {/* Horizontal Line */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-white/20 -translate-y-1/2" />
      
      {/* Vertical Ticks Pattern */}
      <div 
        className="absolute inset-0 w-full h-full opacity-50"
        style={{
          backgroundImage: isLeft 
            ? `linear-gradient(to right, transparent 39px, rgba(255, 255, 255, 0.5) 39px, rgba(255, 255, 255, 0.5) 40px)`
            : `linear-gradient(to right, rgba(255, 255, 255, 0.5) 0px, rgba(255, 255, 255, 0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 100%',
          backgroundPosition: isLeft ? 'right center' : 'left center',
          backgroundRepeat: 'repeat-x'
        }}
      />
    </div>
  );
};

export const SectionDivider: React.FC<SectionDividerProps> = ({
  title,
  leftContent,
  rightContent,
  className = '',
}) => {
  return (
    <div className={`flex items-center w-full my-12 gap-4 ${className}`}>
      
      {/* Left Side */}
      <div className="flex-1 flex items-center overflow-hidden min-w-[40px]">
        {leftContent && (
          <div className="hidden md:block shrink-0 pr-4">
             <span className="text-xs font-mono text-space-accent uppercase tracking-widest opacity-80">
               {leftContent}
             </span>
          </div>
        )}
        <div className="w-full">
           <VoyagerLine direction="left" />
        </div>
      </div>

      {/* Title */}
      <div className="shrink-0">
        <H2 className="text-xl md:text-2xl font-display font-bold uppercase tracking-widest text-white m-0 text-center">
          {title}
        </H2>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center overflow-hidden min-w-[40px]">
        <div className="w-full">
           <VoyagerLine direction="right" />
        </div>
        {rightContent && (
          <div className="shrink-0 pl-4">
             <span className="text-xs font-mono text-space-accent uppercase tracking-widest opacity-80">
               {rightContent}
             </span>
          </div>
        )}
      </div>

    </div>
  );
};
