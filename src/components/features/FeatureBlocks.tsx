import React from 'react';
import { Clarification, NormalText, BodyText } from '../ui/Typography';
import { motion } from 'framer-motion';

export const FeatureText: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <BodyText className="text-base text-gray-300 leading-relaxed mb-4 block">
    {children}
  </BodyText>
);

export const FeatureEnables: React.FC<{ children: React.ReactNode, isPlanned?: boolean }> = ({ children, isPlanned }) => (
  <div className={`border rounded-xl p-6 my-6 ${isPlanned ? 'bg-yellow-500/5 border-yellow-500/10' : 'bg-space-accent/5 border-space-accent/10'}`}>
    <Clarification className={`mb-2 uppercase tracking-widest font-bold text-xs ${isPlanned ? 'text-yellow-500' : 'text-space-accent'}`}>What this enables</Clarification>
    <NormalText className="text-white font-medium text-base">
      {children}
    </NormalText>
  </div>
);

export const FeatureCode: React.FC<{ code: string, label?: string }> = ({ code, label }) => (
  <div className="space-y-2 my-6">
    {label && <Clarification className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">{label}</Clarification>}
    <div className="rounded-2xl bg-black/40 border border-white/10 overflow-hidden shadow-2xl">
      <div className="p-6 text-[11px] font-mono text-gray-400 overflow-auto whitespace-pre leading-relaxed scrollbar-thin scrollbar-thumb-white/10">
        <div className="flex items-center gap-2 mb-4 opacity-30">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <code>{code}</code>
      </div>
    </div>
  </div>
);

export const FeatureImage: React.FC<{ src: string, alt: string, label?: string }> = ({ src, alt, label }) => (
  <div className="space-y-2 my-6">
    {label && <Clarification className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">{label}</Clarification>}
    <div className="rounded-2xl bg-black/40 border border-white/10 overflow-hidden shadow-2xl">
      <img src={src} alt={alt} className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
    </div>
  </div>
);

export const FeatureNodes: React.FC<{ nodes: any[], label?: string }> = ({ nodes, label }) => (
  <div className="space-y-2 my-6">
    {label && <Clarification className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">{label}</Clarification>}
    <div className="rounded-2xl bg-black/40 border border-white/10 overflow-hidden shadow-2xl min-h-[300px] flex flex-col">
      <div className="p-8 flex flex-col items-center justify-center h-full flex-grow bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]">
        <div className="flex flex-col items-center gap-8 relative w-full">
          {nodes.map((node: any, idx: number) => (
            <div key={node.id} className="relative z-10 w-full flex justify-center">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`px-4 py-2 rounded-lg border text-[10px] font-mono uppercase tracking-widest shadow-xl text-center w-48 ${
                  node.type === 'input' ? 'border-blue-500/30 bg-blue-500/10 text-blue-400' :
                  node.type === 'logic' ? 'border-purple-500/30 bg-purple-500/10 text-purple-400' :
                  'border-space-accent/30 bg-space-accent/10 text-space-accent'
                }`}
              >
                {node.label}
              </motion.div>
              {idx < nodes.length - 1 && (
                <div className="absolute top-full left-1/2 w-px h-8 bg-gradient-to-b from-white/20 to-transparent -translate-x-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const FeatureTwoColumn: React.FC<{ left: React.ReactNode, right: React.ReactNode }> = ({ left, right }) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
    <div className="lg:col-span-5">{left}</div>
    <div className="lg:col-span-7">{right}</div>
  </div>
);
