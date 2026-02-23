import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TerminalProgram, createLaunchProgram, createSecretProgram } from '../../utils/terminalPrograms';
import { terminalStore } from '../../store/terminalStore';

export interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'system' | 'pao';
  timestamp: string;
}

interface TerminalProps {
  onProgramStateChange?: (isRunning: boolean, programId: string | null) => void;
}

const Terminal: React.FC<TerminalProps> = ({ onProgramStateChange }) => {
  const [history, setHistory] = useState<TerminalLine[]>(terminalStore.history);
  const [input, setInput] = useState(terminalStore.input);
  const [activeProgram, setActiveProgram] = useState<TerminalProgram | null>(terminalStore.activeProgram);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Sync external callback
    terminalStore.onProgramStateChange = onProgramStateChange;
    
    // Subscribe to store changes
    const unsubscribe = terminalStore.subscribe(() => {
      setHistory(terminalStore.history);
      setInput(terminalStore.input);
      setActiveProgram(terminalStore.activeProgram);
    });
    
    return () => {
      unsubscribe();
      terminalStore.onProgramStateChange = undefined;
    };
  }, [onProgramStateChange]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    terminalStore.write(`> ${cmd}`, 'input');

    if (activeProgram) {
      if (trimmed === 'abort' || trimmed === 'stop') {
        activeProgram.onStop();
        terminalStore.setActiveProgram(null);
      } else {
        terminalStore.write('Program in progress. Type "abort" to stop.', 'error');
      }
      return;
    }

    switch (trimmed) {
      case 'help':
        terminalStore.write('Available commands:');
        terminalStore.write('  launch - Start Apollo 11 launch sequence (T-10m)');
        terminalStore.write('  status - Run system diagnostics');
        terminalStore.write('  clear  - Clear terminal history');
        terminalStore.write('  about  - About HSP Mission Control');
        break;
      case 'launch':
        const prog = createLaunchProgram(terminalStore.write);
        terminalStore.setActiveProgram(prog);
        prog.onStart(terminalStore.write);
        break;
      case 'secret':
        const secretProg = createSecretProgram(terminalStore.write);
        terminalStore.setActiveProgram(secretProg);
        secretProg.onStart(terminalStore.write);
        break;
      case 'status':
        terminalStore.write('Checking systems...');
        setTimeout(() => terminalStore.write('Physics: NOMINAL', 'output'), 200);
        setTimeout(() => terminalStore.write('Graphics: NOMINAL', 'output'), 400);
        setTimeout(() => terminalStore.write('ModAPI: NOMINAL', 'output'), 600);
        setTimeout(() => terminalStore.write('Network: NOMINAL', 'output'), 800);
        break;
      case 'clear':
        terminalStore.clearHistory();
        break;
      case 'about':
        terminalStore.write('Human Space Program Mission Control Terminal');
        terminalStore.write('A passion project by Katniss218.');
        break;
      case 'rat':
        terminalStore.write('Squeak! Toggling Dev Rat...');
        window.dispatchEvent(new Event('toggle-rat'));
        break;
      default:
        if (trimmed) terminalStore.write(`Unknown command: ${trimmed}`, 'error');
    }
  };

  return (
    <div 
      className="bg-space-950/90 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden shadow-2xl flex flex-col h-[300px] group"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="bg-white/5 px-4 py-2 flex items-center justify-between border-b border-white/5">
        <div className="flex gap-1.5">
          <div className={`w-2 h-2 rounded-full ${activeProgram ? 'bg-red-500 animate-pulse' : 'bg-red-500/50'}`}></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
          <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
        </div>
        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
          {activeProgram ? `RUNNING: ${activeProgram.id}` : 'Mission Control Log'}
        </span>
      </div>
      
      <div 
        ref={scrollRef}
        className="p-4 font-mono text-[10px] overflow-y-auto flex-grow space-y-1 scrollbar-thin scrollbar-thumb-white/10"
      >
        <AnimatePresence initial={false}>
          {history.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-2 ${
                line.type === 'error' ? 'text-red-400' :
                line.type === 'system' ? 'text-blue-400' :
                line.type === 'pao' ? 'text-yellow-400 font-bold' :
                line.type === 'input' ? 'text-white' : 'text-space-accent/70'
              }`}
            >
              <span className="text-gray-600 shrink-0">[{line.timestamp}]</span>
              <span className="break-all">{line.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-4 pt-0 flex items-center gap-2 font-mono text-[10px]">
        <span className="text-space-accent">{'>'}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => terminalStore.setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleCommand(input);
              terminalStore.setInput('');
            }
          }}
          className="bg-transparent border-none outline-none text-white flex-grow"
          placeholder={activeProgram ? "Type 'abort' to stop..." : "Type a command..."}
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
