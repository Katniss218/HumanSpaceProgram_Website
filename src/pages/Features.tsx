import React, { useState } from 'react';
import { FEATURES } from '../constants';
import { Container } from '../components/ui/Container';
import { PageHeader, SubHeader, BodyText, Clarification } from '../components/ui/Typography';
import { GameFeature } from '../types';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { X, ArrowRight, Ban } from 'lucide-react';
import { CodeVisual, OrbitVisual, RocketVisual } from '../components/features/FeatureVisuals';
import ComparisonTable from '../components/features/ComparisonTable';
import { Card, CardHeader } from '../components/ui/Card';
import { ActionItem } from '../components/ui/ActionItem';

const Features: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<GameFeature | null>(null);

  const getVisual = (title: string) => {
    switch (title) {
      case "Highly Flexible": return <CodeVisual />;
      case "Realistic Physics": return <OrbitVisual />;
      case "Modular Rockets": return <RocketVisual />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Game Features"
        subtitle="Designed for scientific accuracy without sacrificing the joy of discovery."
      />

      <Container className="pb-24 relative z-10">
        <LayoutGroup>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24 items-start">
            {/* Core Features */}
            <Card>
              <CardHeader title="Core Features" subtitle="Click to explore details" />
              <div className="space-y-3">
                {FEATURES.map((feature, index) => (
                  <ActionItem
                    key={index}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    onClick={() => setSelectedFeature(feature)}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  />
                ))}
              </div>
            </Card>

            {/* Anti-Features */}
            <Card>
              <CardHeader title="What We Don't Have" subtitle="Transparency is key. No false promises." />
              <div className="space-y-3">
                <ActionItem 
                  icon={<Ban />} 
                  title="No Wobbly Rockets" 
                  description="Rigid body physics means your rocket stays rigid. No more noodle rockets." 
                />
                <ActionItem 
                  icon={<Ban />} 
                  title="No Explosions or Stresses (Yet)" 
                  description="Structural integrity is infinite for now. Rapid Unscheduled Disassembly is on the roadmap." 
                />
                <ActionItem 
                  icon={<Ban />} 
                  title="No Interior Views" 
                  description="We focus on the orbital mechanics and exterior visuals. No cockpit views." 
                />
                <ActionItem 
                  icon={<Ban />} 
                  title="No Career Mode" 
                  description="Sandbox only. Make your own fun, set your own goals." 
                />
              </div>
            </Card>
          </div>

          <AnimatePresence>
            {selectedFeature && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedFeature(null)}
                  className="absolute inset-0 bg-black/60 backdrop-blur-md"
                />
                
                <motion.div
                  layoutId={`card-${selectedFeature.title}`}
                  className="w-full max-w-4xl bg-space-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[90vh]"
                >
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedFeature(null); }}
                    className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white/70 hover:text-white transition-colors z-20"
                  >
                    <X size={24} />
                  </button>

                  <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
                    <div className="flex items-start gap-6 mb-8">
                      <div className="p-4 bg-space-950 rounded-2xl text-space-accent border border-white/10">
                        {selectedFeature.icon}
                      </div>
                      <div>
                        <motion.h3 
                          layoutId={`title-${selectedFeature.title}`}
                          className="text-3xl md:text-4xl font-display font-bold text-white mb-2"
                        >
                          {selectedFeature.title}
                        </motion.h3>
                        <Clarification className="text-space-accent uppercase tracking-widest">Core System</Clarification>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                      <div className="space-y-6">
                        <motion.p 
                          layoutId={`desc-${selectedFeature.title}`}
                          className="text-sm text-gray-400 leading-relaxed font-light"
                        >
                          {selectedFeature.longDescription || selectedFeature.description}
                        </motion.p>
                        
                        <BodyText>
                          Our systems are designed to be intuitive yet deep. Whether you are a casual explorer or a hardcore orbital mechanic, there is something here for you.
                        </BodyText>
                      </div>

                      <div className="space-y-6">
                        {getVisual(selectedFeature.title) ? (
                          <div className="bg-black/20 rounded-2xl p-2 border border-white/5">
                            {getVisual(selectedFeature.title)}
                          </div>
                        ) : (
                          <div className="aspect-video bg-space-950 rounded-2xl border border-white/5 flex items-center justify-center text-gray-700 font-mono text-sm">
                            [Visual Simulation Not Available]
                          </div>
                        )}
                        <Clarification className="text-center opacity-50">
                          * Interactive simulation preview
                        </Clarification>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </LayoutGroup>

        {/* Comparison Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <SubHeader>Why We Are Different</SubHeader>
            <BodyText className="max-w-2xl mx-auto mt-4 text-gray-400">
              Look, we aren't saying the other space games are bad. We're just saying ours has more explosions per line of code.
            </BodyText>
          </div>
          
          <ComparisonTable />
        </div>
      </Container>
    </div>
  );
};

export default Features;