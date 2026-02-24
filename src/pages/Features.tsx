import React, { useState } from 'react';
import { PILLARS, COMPARISON_DATA, PLANNED_FEATURES } from '../constants';
import { Container } from '../components/ui/Container';
import { PageHeader, BodyText, Clarification, H3, NormalText } from '../components/ui/Typography';
import { SectionDivider } from '../components/ui/SectionDivider';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, X as XIcon, AlertCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';

const Features: React.FC = () => {
  const [expandedPillar, setExpandedPillar] = useState<string | null>(null);
  const [expandedPlanned, setExpandedPlanned] = useState<string | null>(null);

  const togglePillar = (title: string) => {
    setExpandedPillar(expandedPillar === title ? null : title);
  };

  const togglePlanned = (title: string) => {
    setExpandedPlanned(expandedPlanned === title ? null : title);
  };

  const StatusIcon = ({ status }: { status: 'check' | 'x' | 'neutral' | 'wip' }) => {
    switch (status) {
      case 'check':
        return <Check className="w-4 h-4 text-emerald-400" />;
      case 'x':
        return <XIcon className="w-4 h-4 text-red-400" />;
      case 'wip':
        return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      default:
        return <div className="w-4 h-4 rounded-full border border-gray-500" />;
    }
  };

  const StatusBadge = ({ status, text }: { status: 'check' | 'x' | 'neutral' | 'wip'; text: string }) => {
    if (status === 'wip') {
      return (
        <div className="flex items-center gap-2">
          <span className="text-gray-300">{text.replace('(WIP)', '').trim()}</span>
          <span className="px-1.5 py-0.5 rounded bg-yellow-500/20 border border-yellow-500/30 text-[10px] font-bold text-yellow-500 uppercase tracking-wider">
            WIP
          </span>
        </div>
      );
    }
    return <span>{text}</span>;
  };

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Game Features and Mechanics"
        subtitle="Emergence."
      />

      <Container className="pb-24 relative z-10">
        
        {/* Comparison Section */}
        <section className="mb-32">
          <SectionDivider title="Positioning Strategy" />
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr>
                  <th className="text-left py-6 px-6 text-gray-500 font-mono text-sm uppercase tracking-widest border-b border-white/10 w-1/4">Feature</th>
                  <th className="text-left py-6 px-6 text-gray-500 font-mono text-sm uppercase tracking-widest border-b border-white/10 w-1/3">Genre Standard</th>
                  <th className="text-left py-6 px-6 text-space-accent font-mono text-sm uppercase tracking-widest border-b border-space-accent/30 w-1/3 bg-space-accent/5">Human Space Program</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_DATA.map((item, index) => (
                  <tr key={index} className="group hover:bg-white/5 transition-colors">
                    <td className="py-6 px-6 border-b border-white/5 font-bold text-white group-hover:text-space-accent transition-colors">
                      {item.category}
                    </td>
                    <td className="py-6 px-6 border-b border-white/5 text-gray-400 font-mono text-sm">
                      <div className="flex items-center gap-3">
                        <StatusIcon status={item.typical.status} />
                        <StatusBadge status={item.typical.status} text={item.typical.text} />
                      </div>
                    </td>
                    <td className="py-6 px-6 border-b border-white/5 text-gray-200 font-mono text-sm">
                      <div className="flex items-center gap-3">
                        <StatusIcon status={item.hsp.status} />
                        <StatusBadge status={item.hsp.status} text={item.hsp.text} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 text-center">
            <Clarification className="opacity-50">
              * Comparison based on standard genre conventions.
            </Clarification>
          </div>
        </section>

        {/* Pillars Section */}
        <section className="mb-32">
          <SectionDivider title="Core Systems" />
          <div className="grid grid-cols-1 gap-6">
            {PILLARS.map((pillar, index) => {
              const isExpanded = expandedPillar === pillar.title;
              return (
                <Card 
                  key={index} 
                  className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'border-space-accent/50 bg-space-900/80' : 'hover:border-white/20'}`}
                >
                  <div 
                    className="p-8 cursor-pointer"
                    onClick={() => togglePillar(pillar.title)}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-start gap-6">
                        <div className={`p-4 rounded-2xl border transition-colors duration-300 ${isExpanded ? 'bg-space-accent text-space-950 border-space-accent' : 'bg-space-950 text-space-accent border-white/10'}`}>
                          {pillar.icon}
                        </div>
                        <div>
                          <H3 className="text-2xl mb-2">{pillar.title}</H3>
                          <NormalText className="text-lg font-light text-gray-300">{pillar.statement}</NormalText>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-8">
                        <div className="hidden md:flex gap-4">
                          {pillar.highlights.map((highlight, i) => (
                            <div key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400 uppercase tracking-wider">
                              {highlight}
                            </div>
                          ))}
                        </div>
                        <div className={`p-2 rounded-full border border-white/10 transition-transform duration-300 ${isExpanded ? 'rotate-180 bg-white/10' : 'bg-transparent'}`}>
                          <ChevronDown className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Mobile Highlights */}
                    <div className="flex md:hidden flex-wrap gap-2 mt-6">
                      {pillar.highlights.map((highlight, i) => (
                        <div key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400 uppercase tracking-wider">
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                      >
                        <div className="px-8 pb-8 pt-0 border-t border-white/5 mt-2">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
                            {/* Diagram Placeholder */}
                            <div className="lg:col-span-4">
                              <div className="aspect-square rounded-2xl bg-black/30 border border-white/10 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-space-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="text-center p-6">
                                  <div className="mb-4 text-space-accent opacity-50 mx-auto w-12 h-12">
                                    {React.isValidElement(pillar.icon) && React.cloneElement(pillar.icon as React.ReactElement<{ className?: string }>, { className: "w-full h-full" })}
                                  </div>
                                  <Clarification className="text-gray-500">[System Diagram Placeholder]</Clarification>
                                </div>
                              </div>
                            </div>

                            {/* Technical Details */}
                            <div className="lg:col-span-8 space-y-8">
                              <div className="space-y-4">
                                {pillar.details.text.map((paragraph, i) => (
                                  <BodyText key={i} className="text-gray-300 leading-relaxed">
                                    {paragraph}
                                  </BodyText>
                                ))}
                              </div>
                              
                              <div className="bg-space-accent/5 border border-space-accent/10 rounded-xl p-6">
                                <Clarification className="text-space-accent mb-2 uppercase tracking-widest font-bold">What this enables</Clarification>
                                <NormalText className="text-white font-medium">
                                  {pillar.details.enables}
                                </NormalText>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Planned Features Section */}
        <section>
          <SectionDivider title="Planned Features" />
          <div className="grid grid-cols-1 gap-6">
            {PLANNED_FEATURES.map((feature, index) => {
              const isExpanded = expandedPlanned === feature.title;
              return (
                <Card 
                  key={index} 
                  className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'border-yellow-500/50 bg-space-900/80' : 'hover:border-white/20'}`}
                >
                  <div 
                    className="p-8 cursor-pointer"
                    onClick={() => togglePlanned(feature.title)}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-start gap-6">
                        <div className={`p-4 rounded-2xl border transition-colors duration-300 ${isExpanded ? 'bg-yellow-500 text-space-950 border-yellow-500' : 'bg-space-950 text-yellow-500 border-white/10'}`}>
                          {feature.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <H3 className="text-2xl mb-0">{feature.title}</H3>
                            <span className="px-2 py-0.5 rounded bg-yellow-500/20 border border-yellow-500/30 text-[10px] font-bold text-yellow-500 uppercase tracking-wider">
                              Planned
                            </span>
                          </div>
                          <NormalText className="text-lg font-light text-gray-300">{feature.statement}</NormalText>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-8">
                        <div className="hidden md:flex gap-4">
                          {feature.highlights.map((highlight, i) => (
                            <div key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400 uppercase tracking-wider">
                              {highlight}
                            </div>
                          ))}
                        </div>
                        <div className={`p-2 rounded-full border border-white/10 transition-transform duration-300 ${isExpanded ? 'rotate-180 bg-white/10' : 'bg-transparent'}`}>
                          <ChevronDown className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Mobile Highlights */}
                    <div className="flex md:hidden flex-wrap gap-2 mt-6">
                      {feature.highlights.map((highlight, i) => (
                        <div key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400 uppercase tracking-wider">
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                      >
                        <div className="px-8 pb-8 pt-0 border-t border-white/5 mt-2">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
                            {/* Diagram Placeholder */}
                            <div className="lg:col-span-4">
                              <div className="aspect-square rounded-2xl bg-black/30 border border-white/10 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="text-center p-6">
                                  <div className="mb-4 text-yellow-500 opacity-50 mx-auto w-12 h-12">
                                    {React.isValidElement(feature.icon) && React.cloneElement(feature.icon as React.ReactElement<{ className?: string }>, { className: "w-full h-full" })}
                                  </div>
                                  <Clarification className="text-gray-500">[Concept Diagram Placeholder]</Clarification>
                                </div>
                              </div>
                            </div>

                            {/* Technical Details */}
                            <div className="lg:col-span-8 space-y-8">
                              <div className="space-y-4">
                                {feature.details.text.map((paragraph, i) => (
                                  <BodyText key={i} className="text-gray-300 leading-relaxed">
                                    {paragraph}
                                  </BodyText>
                                ))}
                              </div>
                              
                              <div className="bg-yellow-500/5 border border-yellow-500/10 rounded-xl p-6">
                                <Clarification className="text-yellow-500 mb-2 uppercase tracking-widest font-bold">What this enables</Clarification>
                                <NormalText className="text-white font-medium">
                                  {feature.details.enables}
                                </NormalText>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              );
            })}
          </div>
        </section>

      </Container>
    </div>
  );
};

export default Features;