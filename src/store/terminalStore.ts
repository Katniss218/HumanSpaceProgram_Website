import { TerminalLine } from '../components/features/Terminal';
import { TerminalProgram } from '../utils/terminalPrograms';

class TerminalStore {
  history: TerminalLine[] = [
    { text: 'HSP Mission Control Terminal v2.1.0', type: 'system', timestamp: new Date().toLocaleTimeString() },
    { text: 'Type "help" for a list of available commands.', type: 'system', timestamp: new Date().toLocaleTimeString() },
  ];
  input: string = '';
  activeProgram: TerminalProgram | null = null;
  startTime: number | null = null;
  hasAnimatedIn: boolean = false;
  
  private interval: NodeJS.Timeout | null = null;
  private listeners: Set<() => void> = new Set();
  
  // Expose a callback for external components to know when a program starts/stops
  public onProgramStateChange?: (isRunning: boolean, programId: string | null) => void;

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(l => l());
  }

  write = (text: string, type: TerminalLine['type'] = 'output') => {
    this.history = [...this.history, { text, type, timestamp: new Date().toLocaleTimeString() }];
    this.notify();
  };

  setInput = (input: string) => {
    this.input = input;
    this.notify();
  };

  setActiveProgram = (program: TerminalProgram | null) => {
    this.activeProgram = program;
    if (program) {
      this.startTime = Date.now();
      this.startInterval();
      this.onProgramStateChange?.(true, program.id);
    } else {
      this.startTime = null;
      this.stopInterval();
      this.onProgramStateChange?.(false, null);
    }
    this.notify();
  };

  private startInterval() {
    if (this.interval) clearInterval(this.interval);
    this.interval = setInterval(() => {
      if (this.activeProgram && this.startTime) {
        const elapsed = Date.now() - this.startTime;
        const isFinished = this.activeProgram.onUpdate(elapsed, this.write);
        if (isFinished) {
          this.activeProgram.onStop();
          this.setActiveProgram(null);
        }
      }
    }, 100);
  }

  private stopInterval() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  setHasAnimatedIn = (val: boolean) => {
    this.hasAnimatedIn = val;
    this.notify();
  };

  clearHistory = () => {
    this.history = [];
    this.notify();
  };
}

export const terminalStore = new TerminalStore();
