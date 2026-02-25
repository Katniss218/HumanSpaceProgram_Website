import React, { useState } from 'react';
import { PILLARS, PLANNED_FEATURES } from '../constants';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/Typography';
import { SectionDivider } from '../components/ui/SectionDivider';
import { Pillar } from '../types';
import { ComparisonTable } from '../components/features/ComparisonTable';
import { FeatureCard } from '../components/features/FeatureCard';
import { FeatureModal } from '../components/features/FeatureModal';

const Features: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<Pillar | null>(null);
  const [isModalPlanned, setIsModalPlanned] = useState(false);

  const openFeature = (feature: Pillar, isPlanned: boolean) => {
    setSelectedFeature(feature);
    setIsModalPlanned(isPlanned);
  };

  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-space-accent/30 selection:text-white pb-32">
      <PageHeader 
        title="Engine Architecture" 
        subtitle="Built from first principles to simulate a universe, not just a scene."
      />

      <Container className="relative z-10">
        {/* Pillars Section */}
        <section className="mb-32">
          <SectionDivider title="Existing Features" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {PILLARS.map((pillar) => (
              <FeatureCard 
                key={pillar.title} 
                feature={pillar} 
                onClick={() => openFeature(pillar, false)} 
              />
            ))}
          </div>
        </section>

        {/* Planned Features Section */}
        <section className="mb-32">
          <SectionDivider title="Planned Features" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {PLANNED_FEATURES.map((feature) => (
              <FeatureCard 
                key={feature.title} 
                feature={feature} 
                isPlanned 
                onClick={() => openFeature(feature, true)} 
              />
            ))}
          </div>
        </section>

        {/* Comparison Section */}
        <section>
          <SectionDivider title="Comparison" />
          <ComparisonTable />
        </section>
      </Container>

      <FeatureModal 
        feature={selectedFeature} 
        isPlanned={isModalPlanned} 
        onClose={() => setSelectedFeature(null)} 
      />
    </div>
  );
};

export default Features;
