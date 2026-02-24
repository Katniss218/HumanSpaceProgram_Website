import React, { useState, useMemo } from 'react';
import { GALLERY_IMAGES } from '../constants';
import { Container } from '../components/ui/Container';
import { PageHeader, Clarification, BodyText, NormalText } from '../components/ui/Typography';
import { SectionDivider } from '../components/ui/SectionDivider';
import { GalleryCard } from '../components/features/GalleryCard';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { GalleryImage } from '../types';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

const ITEMS_PER_PAGE = 8;

const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<{ image: GalleryImage; layoutIdPrefix?: string } | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    const cats = new Set(GALLERY_IMAGES.map(img => img.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, []);

  const featuredImages = useMemo(() => GALLERY_IMAGES.filter(img => img.featured), []);
  
  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_IMAGES.filter(img => !img.featured);
    return GALLERY_IMAGES.filter(img => img.category === activeCategory && !img.featured);
  }, [activeCategory]);

  const totalPages = Math.ceil(filteredImages.length / ITEMS_PER_PAGE);
  
  const paginatedImages = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredImages.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredImages, currentPage]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Mission Gallery"
        subtitle="Proof that we actually made it to orbit. Sometimes."
      />

      <Container className="pb-24 relative z-10">
        <LayoutGroup>
          {/* Photo of the Month Spotlight */}
          <section className="mb-24 relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-space-accent/10 blur-3xl rounded-full pointer-events-none" />
            <div className="bg-space-900 border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <div className="px-3 py-1 bg-space-accent/20 border border-space-accent/50 rounded-full text-[10px] font-bold text-space-accent uppercase tracking-tighter animate-pulse">
                  Spotlight
                </div>
              </div>
              
              <div className="w-full md:w-1/2">
                <motion.div 
                  layoutId={`spotlight-card-${GALLERY_IMAGES[8].id}`}
                  className="relative group cursor-pointer" 
                  onClick={() => setSelectedImg({ image: GALLERY_IMAGES[8], layoutIdPrefix: 'spotlight-' })}
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-space-accent to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                  <motion.img 
                    layoutId={`spotlight-img-${GALLERY_IMAGES[8].id}`}
                    src={GALLERY_IMAGES[8].url} 
                    alt="Photo of the Month" 
                    className="relative rounded-xl shadow-2xl w-full aspect-video object-cover"
                  />
                </motion.div>
              </div>
              
              <div className="w-full md:w-1/2 space-y-6">
                <div>
                  <Clarification className="text-space-accent mb-2 uppercase tracking-widest">Photo of the Month</Clarification>
                  <h2 className="text-3xl font-display font-bold text-white leading-tight">
                    The Crimson Descent
                  </h2>
                </div>
                <BodyText className="text-lg opacity-80 italic">
                  "A breathtaking capture of the 'Ares-1' lander touching down on the Martian surface during the peak of a global dust storm. The lighting was just perfect."
                </BodyText>
                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-space-800 border border-white/10 flex items-center justify-center text-space-accent font-bold">
                    K
                  </div>
                  <div>
                    <NormalText className="text-white font-bold">Katniss218</NormalText>
                    <Clarification>Lead Developer & Pilot</Clarification>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`min-w-[100px] px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border text-center ${
                  activeCategory === cat 
                    ? 'bg-space-accent text-space-950 border-space-accent shadow-[0_0_20px_rgba(0,255,255,0.3)]' 
                    : 'bg-space-900 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Section - Only show if All is selected or if we want to keep it separate? 
              User said "main gallery widget feels disconnected from the category toggles above".
              If I put toggles above featured, it implies toggles affect featured.
              But featured is usually a static list.
              I'll hide Featured if a specific category is selected, to make the filter feel more responsive.
          */}
          <AnimatePresence>
            {activeCategory === 'All' && (
              <motion.section 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-20 overflow-hidden"
              >
                <SectionDivider title="Featured Highlights" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredImages.map((img, idx) => (
                    <motion.div
                      layoutId={`card-${img.id}`}
                      key={img.id}
                      className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer shadow-2xl border border-white/10"
                      onClick={() => setSelectedImg({ image: img })}
                    >
                      <motion.img 
                        layoutId={`img-${img.id}`}
                        src={img.url} 
                        alt={img.caption}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                      <div className="absolute bottom-0 left-0 p-8">
                        <Clarification className="text-space-accent mb-2 uppercase tracking-widest">{img.category}</Clarification>
                        <h3 className="text-xl font-display font-bold text-white">{img.caption}</h3>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Dynamic Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12"
          >
            <AnimatePresence mode="popLayout">
              {paginatedImages.map((img) => (
                <motion.div
                  layoutId={`card-${img.id}`}
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedImg({ image: img })}
                  className="cursor-pointer group relative rounded-xl overflow-hidden aspect-square border border-white/10"
                >
                  <motion.img 
                    layoutId={`img-${img.id}`}
                    src={img.url} 
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white w-8 h-8" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-full border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <span className="text-sm font-mono text-gray-400">
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-full border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          )}

          {/* Expanded Image Modal */}
          <AnimatePresence>
            {selectedImg && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedImg(null)}
                  className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                />
                
                <motion.div
                  layoutId={`${selectedImg.layoutIdPrefix || ''}card-${selectedImg.image.id}`}
                  className="relative w-full max-w-6xl aspect-video bg-space-900 rounded-3xl overflow-hidden shadow-2xl z-10"
                >
                  <motion.img 
                    layoutId={`${selectedImg.layoutIdPrefix || ''}img-${selectedImg.image.id}`}
                    src={selectedImg.image.url} 
                    alt={selectedImg.image.caption}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
                    className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white/70 hover:text-white transition-colors z-20 backdrop-blur-md"
                  >
                    <X size={24} />
                  </button>

                  {/* Navigation Buttons */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      const currentIndex = filteredImages.findIndex(img => img.id === selectedImg.image.id);
                      if (currentIndex !== -1) {
                        const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
                        setSelectedImg({ image: filteredImages[prevIndex] });
                      }
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/20 hover:bg-black/50 rounded-full text-white/70 hover:text-white transition-colors z-20 backdrop-blur-md"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      const currentIndex = filteredImages.findIndex(img => img.id === selectedImg.image.id);
                      if (currentIndex !== -1) {
                        const nextIndex = (currentIndex + 1) % filteredImages.length;
                        setSelectedImg({ image: filteredImages[nextIndex] });
                      }
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/20 hover:bg-black/50 rounded-full text-white/70 hover:text-white transition-colors z-20 backdrop-blur-md"
                  >
                    <ChevronRight size={32} />
                  </button>

                  <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Clarification className="text-space-accent mb-2 uppercase tracking-widest">{selectedImg.image.category}</Clarification>
                      <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">{selectedImg.image.caption}</h2>
                      <div className="flex items-center gap-4">
                        <div className="h-px w-12 bg-white/30" />
                        <span className="text-sm font-mono text-gray-400 uppercase tracking-widest">Captured by HSP Mission Control</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </Container>
    </div>
  );
};

export default Gallery;