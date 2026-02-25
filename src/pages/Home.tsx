import React, { useState, useEffect } from 'react';
import { ArrowRight, Code, Heart, Zap, Rocket, Terminal as TerminalIcon, ChevronLeft, ChevronRight, Maximize2, X, GitCommit, Users, Calendar, Scale } from 'lucide-react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BodyText, Clarification, NormalText } from '../components/ui/Typography';
import { SectionDivider } from '../components/ui/SectionDivider';
import { GalleryCard } from '../components/features/GalleryCard';
import { Modal } from '../components/ui/Modal';
import Terminal from '../components/features/Terminal';
import { terminalStore } from '../store/terminalStore';
import { GALLERY_IMAGES } from '../constants';
import { fetchRepoStats, RepoStats } from '../services/githubService';
import { formatDate } from '../utils/dateUtils';
import { MissionControlFrame } from '../components/features/MissionControlFrame';

const Home: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<{ url: string; caption: string; id: string | number } | null>(null);
  const [isLaunching, setIsLaunching] = useState(terminalStore.activeProgram?.id === 'apollo11');
  const [hasAnimatedIn, setHasAnimatedIn] = useState(terminalStore.hasAnimatedIn);
  const [repoStats, setRepoStats] = useState<RepoStats | null>(null);
  const controls = useAnimation();

  const heroGalleryImg = {
    id: 'hero-rocket',
    url: 'https://picsum.photos/seed/rocket/1280/720',
    caption: 'Advanced Rocket Simulation in Unity'
  };

  useEffect(() => {
    const loadStats = async () => {
      const stats = await fetchRepoStats('Katniss218', 'HumanSpaceProgram');
      setRepoStats(stats);
    };
    loadStats();
  }, []);

  const handleProgramState = (isRunning: boolean, programId: string | null) => {
    setIsLaunching(isRunning && programId === 'apollo11');
  };

  useEffect(() => {
    if (isLaunching) {
      // Simple shake animation loop
      const shake = async () => {
        await controls.start({
          x: [0, -2, 2, -2, 2, 0],
          y: [0, 1, -1, 1, -1, 0],
          transition: { duration: 0.1, repeat: Infinity }
        });
      };
      shake();
    } else {
      controls.stop();
      controls.set({ x: 0, y: 0 });
    }
  }, [isLaunching, controls]);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedImg) return;
    // Check if it's the hero image
    if (selectedImg.id === 'hero-rocket') return;
    
    const currentIndex = GALLERY_IMAGES.findIndex(img => img.id === selectedImg.id);
    if (currentIndex !== -1) {
      const nextIndex = (currentIndex + 1) % GALLERY_IMAGES.length;
      setSelectedImg(GALLERY_IMAGES[nextIndex]);
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedImg) return;
    // Check if it's the hero image
    if (selectedImg.id === 'hero-rocket') return;

    const currentIndex = GALLERY_IMAGES.findIndex(img => img.id === selectedImg.id);
    if (currentIndex !== -1) {
      const prevIndex = (currentIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
      setSelectedImg(GALLERY_IMAGES[prevIndex]);
    }
  };

  return (
    <motion.div className="relative" animate={controls}>
      {/* Shared Background for Hero and Top of Next Section */}
      <div className="absolute top-0 left-0 w-full h-[120vh] z-0 overflow-hidden pointer-events-none">
        <img 
          src="https://i.imgur.com/y5dWba2.png"
          alt="Space Background"
          className="w-full h-full object-cover opacity-10 
                    [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]
                    [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Hero Section */}
      <div className="relative pt-20 min-h-[70vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Content */}
        <Container className="relative z-10 text-center">

          <div className="animate-float mt-24 mb-14">
            <h1 className="text-5xl md:text-7xl font-logo font-black tracking-tighter text-white uppercase drop-shadow-2xl relative inline-block">
              Human Space <br/><span className="text-space-accent">Program</span>
              
              {/* Integrated Alpha Badge */}
              <div className="absolute -bottom-2 -right-4 md:-right-8 rotate-[-6deg]">
                <div className="bg-yellow-500 text-space-950 text-xs md:text-sm font-bold px-3 py-1 rounded-full shadow-lg smallcaps tracking-widest transform hover:scale-110 transition-transform cursor-default">
                  Alpha v0.1.0
                </div>
              </div>
            </h1>
          </div>
         
          <p className="font-display text-base md:text-lg font-light text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Hi, I'm Katniss, I hope you like my little open-source spaceflight simulator. <br/>
            Design, launch, and explore with no limits.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link to="/download">
              <Button className="w-full sm:w-auto">
                Download Now
              </Button>
            </Link>
            <Link to="/features">
              <Button variant="secondary" className="w-full sm:w-auto flex items-center gap-2">
                Explore Features <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Social Proof */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-70">
            <div className="flex items-center gap-2 text-sm font-mono text-gray-400" title={`Created: ${repoStats ? formatDate(repoStats.createdAt) : '...'}`}>
              <Calendar className="w-4 h-4" />
              <span>{repoStats ? new Date(repoStats.createdAt).getFullYear() : '2022'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-mono text-gray-400">
              <Users className="w-4 h-4" />
              <span>{repoStats?.contributors ? `${repoStats.contributors} Contributors` : 'Contributors'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-mono text-gray-400" title={`Last Commit: ${repoStats ? formatDate(repoStats.lastCommitDate) : '...'}`}>
              <GitCommit className="w-4 h-4" />
              <span>{repoStats ? `Updated ${formatDate(repoStats.lastCommitDate)}` : 'Active Development'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-mono text-gray-400">
              <Scale className="w-4 h-4" />
              <span>AGPLv3 Licensed</span>
            </div>
          </div>

        </Container>
      </div>

      {/* Info Sections */}
      <Container className="relative z-10 py-24 space-y-32">
        
        {/* Goals Section */}
        <div>
          <SectionDivider title="The Vision" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col justify-center space-y-12">
              <div>
                <BodyText className="text-lg opacity-80 text-justify mb-4">
                  Human Space Program aims to create a realistic spaceflight game, with a relatively low barrier of entry, that is easy to mod. 
                  Whether you're a veteran of other space sims or like real rockets, you might find your new home here.
                </BodyText>
                <BodyText className="text-lg opacity-80 text-justify">
                  The end goal is to have a game that combines base building (factorio-esque), vehicle and ground support equipment design, and piloting the previously designed vehicles, in a way that is easy to mod, facilitating a healthy community. <br/>
                  I hope that by building on the shoulders of people who came before us - we can help inspire the future generations, build understanding of real life systems and processes, and have fun while doing so.
                </BodyText>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                {[
                  { icon: <Heart className="w-5 h-5" />, title: "Free Forever", desc: "No DLCs, no microtransactions. Just space." },
                  { icon: <Code className="w-5 h-5" />, title: "Open Source", desc: "Contribute! Licensed under AGPLv3." },
                  { icon: <Zap className="w-5 h-5" />, title: "Highly Flexible", desc: "Replace any system using our modding API." },
                  { icon: <Rocket className="w-5 h-5" />, title: "Physics Driven", desc: "Built on a custom N-body physics engine." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <div className="mt-1 p-2 bg-space-accent/10 rounded-lg text-space-accent">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="mb-2 uppercase tracking-tight">
                        <NormalText className="text-white font-bold">{item.title}</NormalText>
                      </h4>
                      <Clarification className="leading-relaxed">{item.desc}</Clarification>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group h-full min-h-[400px]">
              <MissionControlFrame 
                img={heroGalleryImg} 
                className="h-full w-full shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Mini Gallery */}
        <div>
          <SectionDivider 
            title="Latest Captures" 
            rightContent={
              <Link to="/gallery" className="text-space-accent hover:text-white transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                View Full Gallery <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY_IMAGES.slice(0, 4).map((img) => (
              <motion.div
                key={img.id}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer border border-white/10 relative group"
                onClick={() => setSelectedImg(img)}
              >
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Maximize2 className="text-white w-6 h-6" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Origins Section */}
        <Card className="text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-space-accent/30 to-transparent"></div>
          <CardHeader 
            title="The Origins of HSP" 
          />
          <div className="text-sm italic mb-12 opacity-90 leading-relaxed text-gray-400 font-light space-y-6 text-justify">
            <p>
              The story of Human Space Program can be traced back to the year 2020, when, after many years of watching other people's cinematic videos, I decided to try and make one myself. The Saturn mission was relatively well received, and I followed it up with my Uranus video 5 months later, and the Neptune video, 2.5 years later. <br/>
              During that time, I spent countless hours playing and making mods for the game Kerbal Space Program - parts packs, planet textures, camera tools, Cape Canaveral, Baikonur, and more.
            </p>
            <p>
              And one thing that always annoyed me was how difficult it was to do all of that. I encountered issues with like every system I tried to mod: animations with multiple MODEL{}s, exporters, terrain colliders, shader transparency and weird PBR, normalmaps, custom particles, and so so many more... <br/>
              During that time, I repeatedly thought to myself "What if I made my own simulator... Could that work?" And the more I thought about it, the more possible it felt.
            </p>
            <p>
              One day, in April 2023, I opened up Unity to play around with the idea, to see if it would even be feasible. And to see if any of the weird choices I encountered as a modder were substantiated [spoiler: some were, and some were not]. <br/>
              Having already had around 3 years of experience with Unity, and something like 6 years of experience with programming in general, it felt like it was definitely possible in theory, although certainly a monumental task for a team of... one. <br/>
              The original intent was to build a visually impressive, mechanically solid foundation that would be easy to extend and mod, and that I would use to record further cinematic videos. That meant encapsulated, self-contained systems, minimal coupling, developer utilities, and treating extensibility as a core design principle. I also wanted freedom to experiment - terrain systems, voxel-based surfaces for asteroid mining concepts, path-driven motion for recording, and other tools for content creation.
            </p>
            <p>
              The first concrete milestone I had was a working gravity simulator combined with a 64-bit solar-system-scale rendering and math prototype. Visuals - like PBR rendering, terrain detail, volumetric atmospheres, particles, clouds, and other - would come later, the core was more important to get right. And as the mechanics solidified, the project expanded naturally. <br/>
              I've gathered a lot of hands-on experience with the same kinds of limitations that people before me also had to deal with. But now, having insight and lessons from the past, and not having to worry about deadlines or any other corporate shtuff, I felt like I could do better. Of course, it wasn't always smooth sailing - for example, I reworked how vehicles (rockets/etc) are structured internally 3 times, and I'm pretty sure I have a few gray hairs due to how Unity handles its serialization systems... <br/>
              But ultimately, what began as a simple video-making tool, gradually grew into a full modular game framework.
            </p>
            <p>
              And this, having spent god only knows how many hours on it, is where we stand now. <br/>
              The demo here is fully playable, (hopefully) working, and has most of the core systems implemented. It's just... a little shallow, and lacks polish.
            </p>
          </div>
        </Card>
      </Container>

      {/* Custom Modal for Image Preview */}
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
              layoutId={`card-${selectedImg.id}`}
              className="relative w-full max-w-6xl aspect-video bg-space-900 rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              <motion.img 
                layoutId={`img-${selectedImg.id}`}
                src={selectedImg.url} 
                alt={selectedImg.caption}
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
              {selectedImg.id !== 'hero-rocket' && (
                <>
                  <button 
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/20 hover:bg-black/50 rounded-full text-white/70 hover:text-white transition-colors z-20 backdrop-blur-md"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button 
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/20 hover:bg-black/50 rounded-full text-white/70 hover:text-white transition-colors z-20 backdrop-blur-md"
                  >
                    <ChevronRight size={32} />
                  </button>
                </>
              )}

              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">{selectedImg.caption}</h2>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Home;