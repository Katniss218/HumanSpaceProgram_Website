import { TerminalLine } from '../components/features/Terminal';

export interface TerminalProgram {
  id: string;
  onStart: (write: (text: string, type?: TerminalLine['type']) => void) => void;
  onUpdate: (elapsed: number, write: (text: string, type?: TerminalLine['type']) => void) => boolean; // returns true if finished
  onStop: () => void;
}

// Mapped from NASA Apollo 11 Flight Journal
// Keys are seconds relative to Liftoff (T=0). Negative is T-Minus.
const FLIGHT_TRANSCRIPT: Record<number, string> = {
  // --- COUNTDOWN (T-Minus) ---
  [-600]: "PAO: T-minus 10 minutes. Good morning from the Kennedy Space Center.",
  [-540]: "PAO: T-minus 9 minutes. Pre-launch advisories are currently being checked by the Apollo access arm crew.",
  [-480]: "PAO: T-minus 8 minutes. We have passed the 8-minute mark. Everything looking good.",
  [-352]: "PAO: Coming up on the 6-minute mark. The access arm retract sequence has been started.",
  [-330]: "PAO: T-minus 5 minutes, 30 seconds. Access arm is moving back.",
  [-255]: "PAO: T-minus 4 minutes, 15 seconds. The test supervisor has just ordered the final status check.",
  [-210]: "PAO: T-minus 3 minutes, 30 seconds. We're on the automatic sequence.",
  [-190]: "PAO: The firing command is in. We are armed.",
  [-120]: "PAO: T-minus 2 minutes and counting. The LH2 tanks are pressurized.",
  [-90]:  "PAO: T-minus 1 minute, 30 seconds. We are on internal power.",
  [-60]:  "PAO: T-minus 60 seconds and counting. We have passed T-minus 60. All systems GO.",
  [-50]:  "PAO: 50 seconds. Power transfer is complete. We are on internal.",
  [-40]:  "PAO: 40 seconds. Second stage tanks now pressurized.",
  [-30]:  "PAO: 30 seconds. We are GO for Apollo 11.",
  [-20]:  "PAO: T-minus 20 seconds.",
  [-15]:  "PAO: T-minus 15 seconds, guidance is internal.",
  [-12]:  "PAO: 12, 11, 10, 9...",
  [-8]:   "PAO: Ignition sequence start.",
  [-6]:   "PAO: 6, 5...",
  [-4]:   "PAO: 4, 3, 2, 1, 0...",
  [0]:    "PAO: All engines running. LIFTOFF! We have a liftoff, 32 minutes past the hour. Liftoff on Apollo 11.",

  // --- FLIGHT (T-Plus) ---
  [10]:   "PAO: Good clearing of the tower.",
  [13]:   "CDR (Armstrong): Tower is clear.",
  [22]:   "PAO: Neil Armstrong reporting roll and pitch program which puts Apollo 11 on a proper heading.",
  [26]:   "CDR (Armstrong): Roll program.",
  [30]:   "CAPCOM: Roger, Roll.",
  [40]:   "PAO: Roll program complete. Apollo 11 is now on a proper heading.",
  [52]:   "PAO: Velocity 1,293 feet per second.",
  [60]:   "PAO: Altitude 3.7 nautical miles, downrange distance 3.5 nautical miles.",
  [68]:   "CDR (Armstrong): Bravo 1, Bravo.",
  [70]:   "PAO: 1 minute, 10 seconds. You are hearing the voice of Commander Neil Armstrong.",
  [80]:   "PAO: Velocity 3,205 feet per second.",
  [120]:  "PAO: Altitude 21 nautical miles. Velocity 7,200 feet per second.",
  [135]:  "CAPCOM: Apollo 11, Houston. You are GO at 2 minutes.",
  [150]:  "PAO: We are now through the region of maximum dynamic pressure.",
  [161]:  "CDR (Armstrong): Inboard cutoff.",
  [164]:  "PAO: Inboard cutoff. We have separation.",
  [166]:  "CDR (Armstrong): Staging.",
  [168]:  "CDR (Armstrong): Ignition.",
  [172]:  "PAO: We have S-II ignition.",
  [195]:  "PAO: Thrust is GO, all engines. We are looking good.",
  [210]:  "CDR (Armstrong): Skirt sep.",
  [212]:  "CAPCOM: Roger. We confirm skirt sep.",
  [240]:  "PAO: Altitude 55 nautical miles. Downrange 200 nautical miles.",
  [300]:  "PAO: Apollo 11 is 100 miles downrange. Altitude is 68 nautical miles.",
  [420]:  "PAO: 7 minutes, 0 seconds. Everything looking great.",
  [545]:  "CAPCOM: Apollo 11, Houston. You are GO at 9 minutes.",
  [555]:  "CDR (Armstrong): S-II shutdown.",
  [558]:  "PAO: S-II cutoff.",
  [560]:  "CDR (Armstrong): And ignition.",
  [565]:  "PAO: Third stage ignition. We have a good third stage.",
  [600]:  "PAO: Velocity 23,600 feet per second.",
  [705]:  "CDR (Armstrong): Shutdown.",
  [710]:  "PAO: SECO (Sustainer Engine Cutoff). Velocity 25,561 feet per second.",
  [720]:  "PAO: Orbital insertion confirmed. Apollo 11 is in orbit.",
};

const COUNTDOWN_START_SECONDS = 600; // 10 minutes
// Set this to 600 to start at T-10m, or lower (e.g., 60) to start at T-1m for testing
const START_OFFSET = 600; 

export const createLaunchProgram = (writeFunc: (text: string, type?: TerminalLine['type']) => void): TerminalProgram => {
  let lastSecond = -1;

  return {
    id: 'apollo11',
    onStart: () => {
      writeFunc('>>> INITIALIZING APOLLO 11 FLIGHT PLAN (NASA AS-506)', 'system');
      writeFunc(`>>> T-MINUS ${Math.floor(START_OFFSET / 60)} MINUTES AND COUNTING`, 'pao');
    },
    onUpdate: (elapsed, w) => {
      const secondsElapsed = Math.floor(elapsed / 1000);
      
      // Calculate where we are in the mission timeline (T-Time)
      // If START_OFFSET is 600, tTime starts at -600.
      const tTime = secondsElapsed - START_OFFSET;

      // Prevent processing the same second twice
      if (tTime === lastSecond) return false;
      lastSecond = tTime;

      // Check if we have a transcript line for this specific second
      if (FLIGHT_TRANSCRIPT[tTime]) {
        // Determine type based on speaker prefix
        const text = FLIGHT_TRANSCRIPT[tTime];
        let type: TerminalLine['type'] = 'pao';
        
        // You can customize colors here if your Terminal component supports other types
        if (text.startsWith('CDR') || text.startsWith('CAPCOM')) {
             // If your terminal supports a 'success' or 'info' type for contrast, use it here
             // type = 'info'; 
        }

        w(text, type);
      }

      // Finish condition: 5 seconds after the last log entry
      if (tTime > 725) {
        return true;
      }

      return false;
    },
    onStop: () => {
      writeFunc('>>> SIMULATION TERMINATED', 'system');
    }
  };
};

export const createSecretProgram = (writeFunc: (text: string, type?: TerminalLine['type']) => void): TerminalProgram => {
  return {
    id: 'secret',
    onStart: () => {
      writeFunc('>>> ACCESSING RESTRICTED ARCHIVES...', 'system');
    },
    onUpdate: (elapsed, w) => {
      if (elapsed > 1000 && elapsed < 1100) w('DECRYPTING...', 'system');
      if (elapsed > 2000 && elapsed < 2100) w('FOUND: "Project Katniss" - Initial commit 2022.', 'output');
      if (elapsed > 3000 && elapsed < 3100) w('MESSAGE: "The stars are just the beginning. Keep looking up."', 'pao');
      if (elapsed > 4000) return true;
      return false;
    },
    onStop: () => {
      writeFunc('>>> ARCHIVE CONNECTION CLOSED', 'system');
    }
  };
};