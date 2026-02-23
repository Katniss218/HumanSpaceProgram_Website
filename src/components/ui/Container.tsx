import React from 'react';
import { theme } from '../../theme';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  clean?: boolean;
}

export const Container: React.FC<ContainerProps> = ({ children, className = '', clean = false }) => {
  return (
    <div className={`${theme.layout.container} ${className}`}>
      {children}
    </div>
  );
};
