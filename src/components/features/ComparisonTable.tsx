import React from 'react';
import { Check, X, HelpCircle, Rocket, Skull } from 'lucide-react';

const ComparisonTable: React.FC = () => {
  const rows = [
    {
      feature: "Solar System Scale",
      hsp: "1:1 Real Scale (It's big)",
      others: "1/10th Toy Scale (Cute)",
      icon: <Rocket className="w-4 h-4 text-space-accent" />
    },
    {
      feature: "Physics Engine",
      hsp: "N-Body Gravitation (Chaos)",
      others: "Patched Conics (Safe)",
      icon: <Skull className="w-4 h-4 text-red-400" />
    },
    {
      feature: "Modding API",
      hsp: "Full C# Access (Break everything)",
      others: "XML Configs (Boring)",
      icon: <Check className="w-4 h-4 text-green-400" />
    },
    {
      feature: "Price",
      hsp: "Free & Open Source",
      others: "$50 + $30 DLC",
      icon: <Check className="w-4 h-4 text-green-400" />
    },
    {
      feature: "Explosions",
      hsp: "Procedural & Terrifying",
      others: "Canned Animations",
      icon: <Skull className="w-4 h-4 text-red-400" />
    }
  ];

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/20">
              <th className="p-6 text-sm font-mono text-gray-400 uppercase tracking-widest w-1/3">Feature</th>
              <th className="p-6 text-sm font-mono text-space-accent uppercase tracking-widest w-1/3 bg-space-accent/5 backdrop-blur-sm rounded-t-xl">Human Space Program</th>
              <th className="p-6 text-sm font-mono text-gray-500 uppercase tracking-widest w-1/3">The Other Guys</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                <td className="p-6 flex items-center gap-4 font-medium text-white">
                  <div className="p-2 bg-space-900 rounded-lg border border-white/10 group-hover:border-space-accent/50 transition-colors">
                    {row.icon}
                  </div>
                  {row.feature}
                </td>
                <td className="p-6 text-gray-200 font-mono text-sm bg-space-accent/5 backdrop-blur-sm border-x border-space-accent/10">
                  {row.hsp}
                </td>
                <td className="p-6 text-gray-500 font-mono text-sm italic">
                  {row.others}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-6 text-center">
        <p className="text-xs text-gray-500 font-mono">
          * No kerbals were harmed in the making of this comparison table. Wait, wrong game.
        </p>
      </div>
    </div>
  );
};

export default ComparisonTable;
