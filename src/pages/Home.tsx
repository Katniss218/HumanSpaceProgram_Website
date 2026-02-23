import React, { useState, useEffect } from 'react';
import { ArrowRight, Code, Heart, Zap, Rocket } from 'lucide-react';
import { motion, useAnimation } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BodyText, Clarification, SubHeader, NormalText } from '../components/ui/Typography';
import { GalleryCard } from '../components/features/GalleryCard';
import { Modal } from '../components/ui/Modal';
import Terminal from '../components/features/Terminal';
import { terminalStore } from '../store/terminalStore';

const Home: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<{ url: string; caption: string; id: string | number } | null>(null);
  const [isLaunching, setIsLaunching] = useState(terminalStore.activeProgram?.id === 'apollo11');
  const [hasAnimatedIn, setHasAnimatedIn] = useState(terminalStore.hasAnimatedIn);
  const controls = useAnimation();

  const heroGalleryImg = {
    id: 'hero-rocket',
    url: 'https://picsum.photos/seed/rocket/1280/720',
    caption: 'Advanced Rocket Simulation in Unity'
  };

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
      <div className="relative pt-20 min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Content */}
        <Container className="relative z-10 text-center">

          <div className="animate-float mb-4 mt-8">
            <h1 className="text-6xl md:text-8xl font-logo font-black tracking-tighter text-white uppercase drop-shadow-2xl">
              Human Space <br/><span className="text-space-accent">Program</span>
            </h1>
          </div>
         
          <p>
            A realistic, open-source spaceflight simulator. <br/>
            Design, launch, and explore with no limits.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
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

          {/* Mission Control Terminal */}
          <motion.div 
            initial={hasAnimatedIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: hasAnimatedIn ? 0 : 0.6 }}
            onAnimationComplete={() => {
              terminalStore.setHasAnimatedIn(true);
              setHasAnimatedIn(true);
            }}
            className="mt-6 max-w-lg mx-auto h-[40vh] min-h-[300px]"
          >
            <Terminal onProgramStateChange={handleProgramState} />
          </motion.div>
        </Container>
      </div>

      {/* Info Sections */}
      <Container className="relative z-10 py-32 space-y-24">
        
        {/* Goals Section */}
        <div>
          <SubHeader>Our Mission</SubHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="flex flex-col justify-center space-y-12 py-4">
              <div>
                <BodyText className="text-lg opacity-80 text-justify">
                  Human Space Program aims to create a realistic spaceflight game with a relatively low barrier of entry that is easy to mod. 
                  Whether you're a veteran of other space sims or just like watching rockets explode, you'll find a new home here.
                </BodyText>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                {[
                  { icon: <Heart className="w-5 h-5" />, title: "Free of Charge", desc: "HSP will always be free for everyone!" },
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
              <GalleryCard 
                img={heroGalleryImg} 
                onClick={() => setSelectedImg(heroGalleryImg)} 
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* Origins Section */}
        <Card className="text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-space-accent/30 to-transparent"></div>
          <SubHeader className="justify-center">The Origins of HSP</SubHeader>
          <div className="text-sm italic mb-12 opacity-90 leading-relaxed text-gray-400 font-light space-y-6 text-justify">
            <p>
              Human Space Program began in 2022 as a clean-slate project in Unity. Before that, I had spent years building mods for Kerbal Space Program—parts packs, camera tools for better video capture, and various gameplay extensions. That experience made it clear how difficult it was to update, restructure, or deeply extend an existing system without working around its architecture. I wanted something I could control fully, update cleanly, and design without compromise.
            </p>
            <p>
              The first concrete milestone was a gravity simulator combined with a solar-system-scale rendering and math prototype, initially built using floating-point precision. From the beginning, the project required double precision and careful performance considerations, because I did not have high-end hardware available. Accuracy and efficiency were not optional later goals—they were constraints from day one.
            </p>
            <p>
              The original intent was to build a visually impressive, mechanically solid foundation that would be easy to extend and mod. That meant reusable systems, minimal coupling, developer utilities, and treating extensibility as a core design principle. I also wanted freedom to experiment—terrain systems, voxel-based surfaces for asteroid mining concepts, path-driven motion for recording, and other tools for content creation.
            </p>
            <p>
              Visual fidelity—PBR rendering, terrain detail, volumetric atmospheres, particles, clouds, and effects—came later. As the mechanics solidified, the project expanded naturally. What began as a simulator gradually grew into a full game framework.
            </p>
            <p>
              The early estimate assumed a limited visual demo. Scope expansion and unforeseen challenges significantly changed that timeline. Over time, it became clear that the foundations were strong enough to support a complete game. The project evolved from a technical tool into something intended as a long-term flagship effort—while still feeling fundamentally like a simulator and sandbox.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <Badge>Est. 2022</Badge>
            <Badge>Passion Project</Badge>
            <Badge>Community Driven</Badge>
          </div>
        </Card>

      </Container>

      <Modal 
        isOpen={!!selectedImg} 
        onClose={() => setSelectedImg(null)}
        title={selectedImg?.caption}
      >
        {selectedImg && (
          <img 
            src={selectedImg.url} 
            alt={selectedImg.caption} 
            className="w-full rounded-2xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
        )}
      </Modal>
    </motion.div>
  );
};

export default Home;