import React from 'react';
import { Check, X as XIcon, AlertCircle, Minus } from 'lucide-react';
import { COMPARISON_DATA } from '../../constants';

export const ComparisonTable: React.FC = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            <th className="text-left py-4 px-6 text-xs font-mono text-gray-500 uppercase tracking-wider border-b border-white/10 w-[20%]">Feature</th>
            <th className="text-left py-4 px-6 text-xs font-mono text-gray-500 uppercase tracking-wider border-b border-white/10 w-[40%]">Typical Space Sim</th>
            <th className="text-left py-4 px-6 text-xs font-mono text-gray-300 uppercase tracking-wider border-b border-white/10 w-[40%] bg-white/[0.02]">Human Space Program</th>
          </tr>
        </thead>
        <tbody>
          {COMPARISON_DATA.map((item, index) => (
            <tr key={index} className="border-b border-white/5 transition-colors">
              <td className="py-4 px-6 text-gray-400 font-medium">{item.category}</td>
              <td className="py-4 px-6 text-gray-500">
                <div className="flex items-center gap-3">
                  {item.typical.status === 'check' && <Check className="w-3.5 h-3.5 text-space-accent" />}
                  {item.typical.status === 'x' && <XIcon className="w-3.5 h-3.5 text-red-500" />}
                  {item.typical.status === 'neutral' && <Minus className="w-3.5 h-3.5 text-gray-500" />}
                  {item.typical.status === 'wip' && <AlertCircle className="w-3.5 h-3.5 text-yellow-500" />}
                  <span>{item.typical.text}</span>
                </div>
              </td>
              <td className="py-4 px-6 text-white bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  {item.hsp.status === 'check' && <Check className="w-3.5 h-3.5 text-space-accent" />}
                  {item.hsp.status === 'x' && <XIcon className="w-3.5 h-3.5 text-red-500" />}
                  {item.hsp.status === 'neutral' && <Minus className="w-3.5 h-3.5 text-gray-500" />}
                  {item.hsp.status === 'wip' && <AlertCircle className="w-3.5 h-3.5 text-yellow-500" />}
                  <span className="font-medium">{item.hsp.text}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
