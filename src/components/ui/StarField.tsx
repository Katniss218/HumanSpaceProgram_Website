import React, { useEffect, useRef } from 'react';

interface StarFieldProps {
  enabled?: boolean;
  density?: number; // Number of stars
  speed?: number; // Animation speed multiplier
}

const StarField: React.FC<StarFieldProps> = ({ 
  enabled = true, 
  density = 150, 
  speed = 1.2
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: { x: number; y: number; size: number; opacity: number; speed: number }[] = [];
    let scrollY = window.scrollY;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      for (let i = 0; i < density; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.6,
          speed: (Math.random() * 0.5 + 0.1) * speed
        });
      }
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(star => {
        // Parallax calculation:
        // We subtract a portion of scrollY from the Y position.
        // We wrap it around the canvas height so stars don't disappear.
        // The factor (0.2) determines how "deep" the stars feel.
        // Slower stars (background) should move less than faster stars (foreground) if we want true 3D,
        // but here 'speed' is just animation drift. Let's use star.speed as a depth proxy or just a constant.
        // Let's use star.speed * 0.5 for parallax intensity.
        
        let renderY = (star.y - scrollY * star.speed * 0.5) % canvas.height;
        if (renderY < 0) renderY += canvas.height;

        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, renderY, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Twinkle effect
        star.opacity += (Math.random() - 0.5) * 0.05;
        if (star.opacity < 0.1) star.opacity = 0.1;
        if (star.opacity > 1) star.opacity = 1;

        // Movement (optional, slow drift)
        star.y -= star.speed * 0.2;
        // We handle wrapping in the renderY calculation mostly, but we should also wrap the base Y
        // to keep the simulation stable over long times.
        if (star.y < 0) star.y += canvas.height;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', handleScroll);
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [enabled, density, speed]);

  if (!enabled) return null;

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default StarField;
