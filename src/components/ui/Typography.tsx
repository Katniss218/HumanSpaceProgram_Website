import React from 'react';
import { theme } from '../../theme';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
}

export const Hero: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <h1 className={`${theme.components.typography.hero} ${className}`}>
    {children}
  </h1>
);

export const H1: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <h1 className={`${theme.components.typography.h1} ${className}`}>
    {children}
  </h1>
);

export const H2: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <h2 className={`${theme.components.typography.h2} ${className}`}>
    {children}
  </h2>
);

export const H3: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <h3 className={`${theme.components.typography.h3} ${className}`}>
    {children}
  </h3>
);

export const Body: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <p className={`${theme.components.typography.body} ${className}`}>
    {children}
  </p>
);

export const Caption: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <span className={`${theme.components.typography.caption} ${className}`}>
    {children}
  </span>
);

export const Code: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <code className={`${theme.components.typography.code} ${className}`}>
    {children}
  </code>
);

// Legacy/Compatibility Components (to ease migration if needed, or for specific layouts)
// We can deprecate these later or refactor them to use the new components internally.

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}> = ({ title, subtitle, align = 'center', className = '' }) => {
  return (
    <div className={`mb-8 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      <H1 className="mb-2">{title}</H1>
      {subtitle && (
        <Body className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-500">
          {subtitle}
        </Body>
      )}
    </div>
  );
};

export const PageHeader: React.FC<{
  title: string;
  subtitle?: string;
}> = ({ title, subtitle }) => {
  return (
    <div className="pt-26 pb-6 text-center border-b border-white/5 mb-12 bg-space-950">
      <div className={theme.layout.container}>
        <H1 className="mb-4 text-3xl md:text-3xl">{title}</H1>
        {subtitle && (
          <Body className="max-w-2xl mx-auto text-sm">
            {subtitle}
          </Body>
        )}
      </div>
    </div>
  );
};

export const SubHeader: React.FC<{ 
  children: React.ReactNode; 
  icon?: React.ReactNode;
  className?: string 
}> = ({ children, icon, className = '' }) => (
  <div className={`flex items-center gap-3 mb-6 ${className}`}>
    {icon && (
      <div className="p-2 bg-space-accent/10 rounded-lg text-space-accent">
        {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 16 }) : icon}
      </div>
    )}
    <H2>{children}</H2>
  </div>
);

export const Clarification = Caption;
export const BodyText = Body;
export const NormalText = Body;
export const HeroText = Hero;
