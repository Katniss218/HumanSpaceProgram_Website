import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { H3, NormalText } from '../ui/Typography';
import { Pillar } from '../../types';

interface FeatureCardProps {
  feature: Pillar;
  isPlanned?: boolean;
  onClick: () => void;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ feature, isPlanned, onClick }) => {
  const accentColor = isPlanned ? 'text-yellow-500' : 'text-space-accent';
  const bgHover = isPlanned ? 'group-hover:bg-yellow-500' : 'group-hover:bg-space-accent';
  const badgeBg = isPlanned ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-white/5 border-white/10';
  const badgeText = isPlanned ? 'text-yellow-500' : 'text-gray-500';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Card 
        className="h-full cursor-pointer hover:border-white/20 transition-colors duration-300 group !p-0 overflow-hidden"
        onClick={onClick}
      >
        <div className="p-6 md:p-8 h-full flex flex-col">
          <div className="flex items-start gap-6 mb-6">
            <div className={`shrink-0 p-4 rounded-2xl border border-white/10 bg-space-950 ${accentColor} ${bgHover} group-hover:text-space-950 transition-colors duration-300`}>
              {React.isValidElement(feature.icon) && React.cloneElement(feature.icon as React.ReactElement<{ className?: string }>, { className: "w-6 h-6" })}
            </div>
            <div className="flex-grow min-w-0 pt-1">
              <H3 className="text-xl mb-2 truncate group-hover:text-white transition-colors">{feature.title}</H3>
              <NormalText className="text-base font-medium text-gray-300 line-clamp-2">{feature.statement}</NormalText>
            </div>
          </div>
          
          <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {isPlanned ? (
                <span className={`shrink-0 px-2 py-0.5 rounded ${badgeBg} border text-[9px] font-bold ${badgeText} uppercase tracking-widest`}>
                  Planned
                </span>
              ) : (
                <>
                  {feature.highlights.slice(0, 2).map((highlight, i) => (
                    <span key={i} className={`px-2 py-1 rounded ${badgeBg} border text-[10px] font-mono ${badgeText} uppercase tracking-wider`}>
                      {highlight}
                    </span>
                  ))}
                  {feature.highlights.length > 2 && (
                    <span className={`px-2 py-1 rounded ${badgeBg} border text-[10px] font-mono ${badgeText} uppercase tracking-wider`}>
                      +{feature.highlights.length - 2}
                    </span>
                  )}
                </>
              )}
            </div>
            <ArrowRight className={`w-5 h-5 text-white/20 group-hover:${accentColor} transition-colors -ml-2 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 duration-300`} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
