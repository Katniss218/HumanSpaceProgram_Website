import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export const CodeVisual: React.FC = () => {
  return (
    <div className="bg-space-950 p-4 rounded-lg font-mono text-xs md:text-sm text-gray-300 overflow-x-auto border border-white/10 shadow-inner">
      <div className="flex gap-2 mb-2">
        <div className="w-3 h-3 rounded-full bg-red-500/50" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
        <div className="w-3 h-3 rounded-full bg-green-500/50" />
      </div>
      <pre>
        <code>
          <span className="text-purple-400">public class</span> <span className="text-yellow-400">MyCustomModule</span> : <span className="text-blue-400">PartModule</span> {'{\n'}
          {'  '}<span className="text-purple-400">public override void</span> <span className="text-blue-300">OnStart</span>() {'{\n'}
          {'    '}<span className="text-green-400">// Hook into the physics engine</span>{' \n'}
          {'    '}Log(<span className="text-orange-300">"Hello Space!"</span>);{' \n'}
          {'    '}Events[<span className="text-orange-300">"OnStage"</span>].Add(MyCustomStaging);{' \n'}
          {'  }\n'}
          {'\n'}
          {'  '}<span className="text-purple-400">private void</span> <span className="text-blue-300">MyCustomStaging</span>() {'{\n'}
          {'    '}Explode(<span className="text-blue-400">ExplosionType</span>.Massive);{' \n'}
          {'  }\n'}
          {'}'}
        </code>
      </pre>
    </div>
  );
};

export const OrbitVisual: React.FC = () => {
  return (
    <div className="relative w-full h-64 bg-space-950 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center">
      {/* Sun */}
      <div className="absolute w-8 h-8 bg-yellow-400 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.5)] z-20" />
      
      {/* Orbit Paths */}
      {[60, 100, 140].map((radius, i) => (
        <div 
          key={i}
          className="absolute rounded-full border border-white/5"
          style={{
            width: radius * 2,
            height: radius * 2,
          }}
        />
      ))}

      {/* Planets */}
      {/* Mercury-ish */}
      <motion.div 
        className="absolute w-full h-full flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-3 h-3 bg-gray-400 rounded-full translate-x-[60px]" />
      </motion.div>

      {/* Earth-ish */}
      <motion.div 
        className="absolute w-full h-full flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-4 h-4 bg-blue-500 rounded-full translate-x-[100px] shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
      </motion.div>

      {/* Mars-ish */}
      <motion.div 
        className="absolute w-full h-full flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-3.5 h-3.5 bg-red-500 rounded-full translate-x-[140px]" />
      </motion.div>
    </div>
  );
};

export const RocketVisual: React.FC = () => {
  return (
    <div className="relative w-full h-64 bg-space-950 rounded-lg overflow-hidden border border-white/10 flex flex-col items-center justify-center gap-1">
      {/* Capsule */}
      <motion.div 
        className="w-8 h-10 bg-gray-200 rounded-t-full border-b-2 border-gray-400 relative z-10"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-900 rounded-full border border-gray-400" />
      </motion.div>

      {/* Fuel Tank */}
      <motion.div 
        className="w-10 h-24 bg-white border-x border-gray-300 flex items-center justify-center"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        <div className="w-0.5 h-full bg-gray-100" />
        <div className="absolute text-[8px] text-gray-400 -rotate-90">HSP-FUEL</div>
      </motion.div>

      {/* Engine */}
      <motion.div 
        className="w-8 h-8 bg-gray-700 rounded-b-lg relative"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring" }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-orange-500/20 blur-md animate-pulse" />
      </motion.div>
    </div>
  );
};
