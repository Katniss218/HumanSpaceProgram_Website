import React from 'react';

export const GalleryCard: React.FC<{ 
  img: { url: string; caption: string; id: string | number }; 
  onClick?: () => void;
  className?: string;
}> = ({ img, onClick, className = 'aspect-video' }) => (
  <div 
    onClick={onClick}
    className={`relative group overflow-hidden rounded-2xl bg-space-900 border border-white/5 shadow-[0_4px_32px_rgba(0,0,0,0.2)] cursor-pointer ${className}`}
  >
    <img 
      src={img.url} 
      alt={img.caption}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
      loading="lazy"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <span className="text-space-accent text-[9px] uppercase tracking-[0.3em] font-bold mb-2 block">Community Capture</span>
        <p className="text-white font-display font-bold text-lg tracking-tight">
          {img.caption}
        </p>
      </div>
    </div>
  </div>
);
