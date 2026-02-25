import React from 'react';
import { Modal } from '../ui/Modal';
import { Pillar } from '../../types';

interface FeatureModalProps {
  feature: Pillar | null;
  isPlanned?: boolean;
  onClose: () => void;
}

export const FeatureModal: React.FC<FeatureModalProps> = ({ feature, isPlanned, onClose }) => {
  return (
    <Modal
      isOpen={!!feature}
      onClose={onClose}
      title={feature?.title}
    >
      {feature && (
        <div className="space-y-8">
          {/* Flexible Content Area */}
          <div>
            {feature.content}
          </div>

          {/* Highlights Footer */}
          <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
            {feature.highlights.map((highlight, i) => (
              <div key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-400 uppercase tracking-wider">
                {highlight}
              </div>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
};
