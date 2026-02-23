import React from 'react';
import { theme } from '../../theme';
import { Clarification, H3 } from './Typography';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
} 

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = false,
  onClick
}) => {
  const baseClasses = theme.components.card.base;
  const hoverClasses = hover ? theme.components.card.hoverable : '';
  const cursorClass = onClick ? 'cursor-pointer' : '';

  return (
    <div 
      onClick={onClick}
      className={`${baseClasses} ${hoverClasses} ${cursorClass} ${className}`}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, icon, className = '' }) => (
  <div className={`flex flex-col gap-4 mb-8 ${className}`}>
    <div className="flex items-center gap-4 min-h-[48px]">
      {icon ? (
        <div className="w-12 h-12 flex items-center justify-center bg-space-800 rounded-xl text-space-accent shadow-inner shrink-0 [&>svg]:w-6 [&>svg]:h-6">
          {icon}
        </div>
      ) : (
        <div className="w-0 h-12 shrink-0"></div>
      )}
      <H3 className="text-xl font-display font-bold text-white tracking-tight uppercase">
        {title}
      </H3>
    </div>
    {subtitle && (
      <Clarification className="opacity-60">
        {subtitle}
      </Clarification>
    )}
  </div>
);
