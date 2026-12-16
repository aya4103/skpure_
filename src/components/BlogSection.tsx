import React from 'react';
import { INTERACTIVE_VIDEOS } from '../data/products';
import { InteractiveVideoPlayer } from './InteractiveVideoPlayer';

export const BlogSection: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#074F57] mb-2">
            Blog Audiovisual · SKpure
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-['Outfit'] text-balance">
            De l'origen botànic a la compatibilitat d'actius a la teva pell
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Descobreix en dos vídeos interactius amb subtítols en català com formulem les nostres línies al laboratori i com combinar correctament els actius d'Hidratació i Acne.
          </p>
        </div>

        {/* 2 Interactive Video Players Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {INTERACTIVE_VIDEOS.map((video) => (
            <InteractiveVideoPlayer key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
};
