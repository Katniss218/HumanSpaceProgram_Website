import React from 'react';
import { theme } from '../../theme';
import { Clarification, H3 } from './Typography';

export const ActionItem: React.FC<{
  icon: React.ReactNode;
  title: string;
  description?: string;
  rightIcon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}> = ({ icon, title, description, rightIcon, href, onClick, className = '', disabled = false }) => {
  const baseClasses = theme.components.actionItem.base;
  const hoverClasses = disabled ? 'opacity-50 cursor-not-allowed' : theme.components.actionItem.hover;

  const content = (
    <div className={`${baseClasses} ${hoverClasses}`}>
      <div className="flex items-center gap-5">
        <div className={`p-2.5 bg-space-900 rounded-lg text-gray-500 ${!disabled && 'group-hover:text-space-accent'} transition-colors duration-300 [&>svg]:w-5 [&>svg]:h-5`}>
          {icon}
        </div>
        <div>
          <H3 className={`text-lg text-white ${!disabled && 'group-hover:text-space-accent'} transition-colors duration-300 uppercase tracking-tight`}>{title}</H3>
          {description && (
            <Clarification className={`block mt-0.5 opacity-60 ${!disabled && 'group-hover:opacity-100'} transition-opacity text-sm font-light text-gray-400`}>
              {description}
            </Clarification>
          )}
        </div>
      </div>
      {rightIcon && (
        <div className={`text-gray-600 ${!disabled && 'group-hover:text-white'} transition-all transform ${!disabled && 'group-hover:translate-y-0.5'} duration-300 [&>svg]:w-5 [&>svg]:h-5`}>
          {rightIcon}
        </div>
      )}
    </div>
  );

  if (disabled) {
    return (
      <div className={`block ${className}`}>
        {content}
      </div>
    );
  }

  if (href) {
    return (
      <a href={href} className={`block ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <div onClick={onClick} className={`cursor-pointer ${className}`}>
      {content}
    </div>
  );
};
