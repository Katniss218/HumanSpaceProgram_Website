import React from 'react';
import { Loader2 } from 'lucide-react';

const Loading: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-space-950 text-space-accent">
      <Loader2 className="w-10 h-10 animate-spin" />
    </div>
  );
};

export default Loading;
