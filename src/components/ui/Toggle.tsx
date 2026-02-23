import React from 'react';

export const Toggle: React.FC<{
  options: { label: string; value: string; icon?: React.ReactNode }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}> = ({ options, value, onChange, className = '' }) => {
  return (
    <div className={`flex bg-space-800 p-1 rounded-xl border border-white/5 relative ${className}`}>
      {/* Background Slider */}
      <div 
        className="absolute top-1 bottom-1 bg-space-accent rounded-lg transition-all duration-300 ease-out z-0"
        style={{
          width: `calc(${100 / options.length}% - 4px)`,
          left: `calc(${options.findIndex(o => o.value === value) * (100 / options.length)}% + 2px)`
        }}
      />
      
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`
            relative z-10 flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors duration-300
            ${value === option.value ? 'text-space-950' : 'text-gray-500 hover:text-white'}
          `}
        >
          {option.icon && React.cloneElement(option.icon as React.ReactElement<any>, { size: 12 })}
          {option.label}
        </button>
      ))}
    </div>
  );
};
