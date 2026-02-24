import React from 'react';
import { Cpu, Zap } from 'lucide-react';
import { SYSTEM_REQUIREMENTS } from '../../constants';
import { Clarification, BodyText } from '../ui/Typography';
import { SectionDivider } from '../ui/SectionDivider';

const SystemRequirements: React.FC = () => {
  return (
    <div className="space-y-12">
      <SectionDivider title="System Requirements" />
      
      <div className="space-y-8">
        {/* Minimum */}
        <div>
          <Clarification className="block mb-4">Minimum</Clarification>
          <div className="flex flex-wrap lg:flex-nowrap gap-y-8">
            {Object.entries(SYSTEM_REQUIREMENTS.minimum).map(([key, value], idx) => (
              <div key={key} className={`flex-1 min-w-[150px] px-6 ${idx !== 0 ? 'lg:border-l border-white/5' : 'pl-0'}`}>
                <Clarification className="block mb-2">{key}</Clarification>
                <BodyText className="text-gray-300 font-medium">
                  {Array.isArray(value) ? (value as string[]).map((v, i) => <div key={i}>{v}</div>) : (value as string)}
                </BodyText>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

        {/* Recommended */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <Clarification className="text-space-accent block">Recommended</Clarification>
            <Zap className="w-4 h-4 text-space-accent opacity-30" />
          </div>
          <div className="flex flex-wrap lg:flex-nowrap gap-y-8">
            {Object.entries(SYSTEM_REQUIREMENTS.recommended).map(([key, value], idx) => (
              <div key={key} className={`flex-1 min-w-[150px] px-6 ${idx !== 0 ? 'lg:border-l border-white/5' : 'pl-0'}`}>
                <Clarification className="block mb-2">{key}</Clarification>
                <BodyText className="text-white font-medium">
                  {Array.isArray(value) ? (value as string[]).map((v, i) => <div key={i}>{v}</div>) : (value as string)}
                </BodyText>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemRequirements;
