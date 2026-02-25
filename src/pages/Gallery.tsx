import React, { useState, useMemo } from 'react';
import { GALLERY_IMAGES } from '../constants';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { PageHeader, Clarification, BodyText, NormalText } from '../components/ui/Typography';
import { SectionDivider } from '../components/ui/SectionDivider';
import { GalleryCard } from '../components/features/GalleryCard';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { GalleryImage } from '../types';
import { ChevronLeft, ChevronRight, X, Maximize2, Filter } from 'lucide-react';

const ITEMS_PER_PAGE = 8;

const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<{ image: GalleryImage; layoutIdPrefix?: string } | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    const cats = new Set(GALLERY_IMAGES.map(img => img.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter(img => img.category === activeCategory);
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

          {/* Gallery Main Section */}
          <Card className="p-0 overflow-hidden border-white/5 bg-space-900/50 backdrop-blur-sm">
            {/* Filter Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-space-accent/10 border border-space-accent/20">
                  <Filter className="w-4 h-4 text-space-accent" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Filter Gallery</h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                    Showing {paginatedImages.length} of {filteredImages.length} images
                  </p>
                </div>
              </div>

              <div className="inline-flex p-1 bg-black/40 rounded-xl border border-white/5">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all duration-200 ${
                      activeCategory === cat 
                        ? 'bg-space-accent text-space-950' 
                        : 'text-gray-500 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Grid */}
            <div className="p-6 md:p-8 min-h-[600px] relative">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeCategory + currentPage}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                  {paginatedImages.map((img) => (
                    <motion.div
                      layoutId={`card-${img.id}`}
                      key={img.id}
                      onClick={() => setSelectedImg({ image: img })}
                      className={`cursor-pointer group relative rounded-xl overflow-hidden aspect-square border bg-space-950/50 ${img.featured ? 'border-space-accent/50 ring-1 ring-space-accent/20' : 'border-white/10'}`}
                    >
                      <motion.img 
                        layoutId={`img-${img.id}`}
                        src={img.url} 
                        alt={img.caption}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      
                      {img.featured && (
                        <div className="absolute top-3 left-3 z-10">
                          <div className="px-2 py-0.5 bg-space-accent/20 backdrop-blur-md border border-space-accent/50 rounded text-[8px] font-bold text-space-accent uppercase tracking-tighter">
                            Featured
                          </div>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                        <Maximize2 className="text-white w-6 h-6 mb-2" />
                        <span className="text-white text-[10px] font-bold uppercase tracking-widest">{img.caption}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Footer */}
            {totalPages > 1 && (
              <div className="p-6 flex justify-center items-center gap-6">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-lg text-[10px] font-mono transition-all ${
                        currentPage === page 
                          ? 'bg-white/10 text-white border border-white/20' 
                          : 'text-gray-500 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </Card>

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