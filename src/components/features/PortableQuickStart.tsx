import React from 'react';
import { Download, FolderOpen, Play, AlertTriangle } from 'lucide-react';
import { Card } from '../ui/Card';
import { H3, BodyText, Clarification } from '../ui/Typography';
import { SectionDivider } from '../ui/SectionDivider';

export const PortableQuickStart: React.FC = () => {
  const steps = [
    {
      icon: <Download className="w-6 h-6 text-space-accent" />,
      title: "1. Download",
      desc: "Grab the latest .zip file for your platform from the list above."
    },
    {
      icon: <FolderOpen className="w-6 h-6 text-space-accent" />,
      title: "2. Extract",
      desc: "Right-click the zip file and select 'Extract All'. Do not run directly from the zip!"
    },
    {
      icon: <Play className="w-6 h-6 text-space-accent" />,
      title: "3. Launch",
      desc: "Open the extracted folder and double-click 'HumanSpaceProgram.exe'."
    }
  ];

  return (
    <div className="mb-24">
      <SectionDivider title="Quick Start Guide" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {steps.map((step, idx) => (
          <Card key={idx} className="relative overflow-hidden group hover:bg-space-800 transition-colors duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-6xl font-black font-display text-white">{idx + 1}</span>
            </div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-12 h-12 bg-space-800 rounded-xl flex items-center justify-center mb-4 border border-white/5 group-hover:border-space-accent/30 transition-colors">
                {step.icon}
              </div>
              
              <H3 className="mb-2">{step.title}</H3>
              <BodyText className="text-sm">{step.desc}</BodyText>
            </div>
          </Card>
        ))}
      </div>

      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-4">
        <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-red-400 font-bold text-sm uppercase tracking-wider mb-1">Important Note</h4>
          <BodyText className="text-red-200/70 text-sm">
            HSP is a portable application. This means it doesn't install itself into your system registry. 
            However, this also means that if you try to run it from inside the zip file without extracting it first, 
            it will fail to load assets and crash. Always extract first!
          </BodyText>
        </div>
      </div>
    </div>
  );
};
