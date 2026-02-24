import React, { useState } from 'react';
import { Maximize2, Minimize2, Radio, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { theme } from '../../theme';

interface MissionControlFrameProps {
  img: {
    url: string;
    caption: string;
  };
  className?: string;
}

export const MissionControlFrame: React.FC<MissionControlFrameProps> = ({ img, className = '' }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFullscreen(!isFullscreen);
  };

  return (
    <>
      <div className={`relative group border border-white/10 bg-space-900/50 rounded-lg overflow-hidden ${className}`}>
        {/* Header Bar */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-black/40 backdrop-blur-sm border-b border-white/5 flex items-center justify-between px-3 z-20">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
              <span className="text-[10px] font-mono font-bold text-red-500 tracking-wider uppercase">LIVE FEED</span>
            </div>
            <div className="h-3 w-px bg-white/10 mx-1"></div>
            <span className="text-[10px] font-mono text-space-accent/80 tracking-widest">CAM-01 [ORBITAL]</span>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-1 text-white/40">
                <Wifi size={12} />
                <span className="text-[9px] font-mono">SIGNAL: 100%</span>
             </div>
             <button 
               onClick={toggleFullscreen}
               className="text-white/60 hover:text-white transition-colors"
               title="Toggle Fullscreen"
             >
               <Maximize2 size={14} />
             </button>
          </div>
        </div>

        {/* Image Container */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <img 
            src={img.url} 
            alt={img.caption}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          
          {/* Scanlines Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-black/40"></div>
          
          {/* Crosshairs */}
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-white/50 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white/50 rounded-full"></div>
            <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-white/50"></div>
            <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-white/50"></div>
            <div className="absolute bottom-8 left-8 w-4 h-4 border-b border-l border-white/50"></div>
            <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-white/50"></div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 flex justify-between items-end bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none">
          <div>
            <div className="text-xs font-mono text-space-accent mb-0.5">TELEM: ACTIVE</div>
            <div className="text-[10px] font-mono text-white/50">T+ 00:00:00.00</div>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="relative w-full h-full"
             >
                <img 
                  src={img.url} 
                  alt={img.caption}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
                
                {/* HUD Overlay in Fullscreen */}
                <div className="absolute inset-0 pointer-events-none">
                   <div className="absolute top-8 left-8 flex items-center gap-3 bg-black/50 backdrop-blur-md px-4 py-2 rounded border border-white/10">
                      <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                      <span className="font-mono text-red-500 font-bold tracking-widest">LIVE FEED // FULLSCREEN</span>
                   </div>
                </div>

                <button 
                  onClick={() => setIsFullscreen(false)}
                  className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-colors z-50"
                >
                  <Minimize2 size={24} />
                </button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
